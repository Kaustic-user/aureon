import type { Category } from "./api";

const KEYWORD_RULES: [RegExp, string][] = [
  [/\b(swiggy|zomato|hungerbox|eatsure|dominos|pizza|burger|mcdonald|kfc|subway|biryani|cafe|coffee|chai|tea|starbucks|bakery|ice ?cream)\b/i, "Food"],
  [/\b(blinkit|zepto|instamart|bigbasket|dmart|grocery|groceries|milk|vegetables|fruits|supermarket)\b/i, "Groceries"],
  [/\b(rapido|uber|ola|auto|cab|taxi|metro|bus|rickshaw|commute)\b/i, "Transport"],
  [/\b(petrol|diesel|fuel|hpcl|bpcl|iocl|shell)\b/i, "Fuel"],
  [/\b(flight|indigo|air ?india|vistara|akasa|irctc|train|railway|hotel|makemytrip|goibibo|airbnb)\b/i, "Travel"],
  [/\b(amazon|flipkart|myntra|ajio|snitch|nykaa|meesho|zara|h&m|uniqlo|decathlon|shopping|tshirt|shirt|pant|jeans|shoes)\b/i, "Shopping"],
  [/\b(netflix|spotify|youtube|prime|hotstar|jiohotstar|icloud|apple|chatgpt|subscription)\b/i, "Subscriptions"],
  [/\b(airtel|jio|vi|vodafone|bsnl|recharge|broadband|fiber|wifi|internet)\b/i, "Phone & internet"],
  [/\b(bescom|electricity|power|water|gas|cylinder|utility|utilities)\b/i, "Utilities"],
  [/\b(rent|lease|maintenance|nobroker|society)\b/i, "Housing"],
  [/\b(pharmacy|medicine|medplus|apollo|1mg|pharmeasy|doctor|clinic|hospital|dermat|dental|health)\b/i, "Health"],
  [/\b(movie|pvr|inox|bookmyshow|concert|game|steam|playstation)\b/i, "Entertainment"],
  [/\b(cashback|cb)\b/i, "Cashback"],
  [/\b(salary|payroll|stipend)\b/i, "Salary"],
  [/\b(dividend|div)\b/i, "Dividends"],
  [/\b(interest)\b/i, "Interest"],
];

/** Fall back to keyword matching when no past transaction matches the typed text. */
export function suggestCategoryFromKeywords(
  text: string,
  cats: Category[],
  kind: "expense" | "income",
): string | null {
  const trimmed = text.trim();
  if (trimmed.length < 2) return null;
  for (const [re, catName] of KEYWORD_RULES) {
    if (!re.test(trimmed)) continue;
    const match = cats.find(
      (c) => !c.archived && c.kind === kind && c.name.toLowerCase() === catName.toLowerCase(),
    );
    if (match) return String(match.id);
  }
  return null;
}

