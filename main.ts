import { writeFileSync } from "node:fs";

// One-sentence office joke, chosen from three candidates for its concrete
// receipt numbers (47 answered, zero solved, thanked twice) and the turn
// that an automatic reply outranks the humans who sent the mail.
const joke =
  "My out-of-office reply answered 47 emails, solved zero problems and got thanked twice, making it our most appreciated employee this week.";

function assertGateShape(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0 || trimmed.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${trimmed.length}`);
  }
  const sentenceEnders = trimmed.match(/[.!?]/g) ?? [];
  if (sentenceEnders.length !== 1 || !trimmed.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a period");
  }
}

assertGateShape(joke);

// The grader provides /output; ENTRY_OUT only redirects local test runs.
const destination = process.env.ENTRY_OUT ?? "/output/entry.txt";
writeFileSync(destination, joke, "utf8");
