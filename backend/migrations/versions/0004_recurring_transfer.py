"""to_account_id on recurring_rules for recurring transfers

Revision ID: 0004
Revises: 0003
Create Date: 2026-12-03

Allows recurring rules of kind="transfer" (e.g. monthly SIP / loan EMI /
credit card auto-pay) by storing the destination account.
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = "0004"
down_revision: Union[str, None] = "0003"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    with op.batch_alter_table("recurring_rules", schema=None) as batch_op:
        batch_op.add_column(sa.Column("to_account_id", sa.Integer(), nullable=True))
        batch_op.create_foreign_key("fk_recurring_rules_to_account_id", "accounts", ["to_account_id"], ["id"])


def downgrade() -> None:
    with op.batch_alter_table("recurring_rules", schema=None) as batch_op:
        batch_op.drop_constraint("fk_recurring_rules_to_account_id", type_="foreignkey")
        batch_op.drop_column("to_account_id")

