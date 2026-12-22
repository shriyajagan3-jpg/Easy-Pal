// Offline tests for the prompt builder. Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { simplifyPrompt, defaultProfile } from "../src/prompts.js";

const SAMPLE = "Photosynthesis is how plants turn sunlight into food.";

test("the page text is included in the prompt", () => {
  assert.ok(simplifyPrompt(SAMPLE).includes(SAMPLE));
});

test("default profile uses its favorite topic", () => {
  const prompt = simplifyPrompt(SAMPLE, defaultProfile);
  assert.ok(prompt.includes(defaultProfile.favoriteTopic));
});

test("reading level changes the target age", () => {
  assert.ok(simplifyPrompt(SAMPLE, { ...defaultProfile, readingLevel: "easy" }).includes("7-year-old"));
  assert.ok(simplifyPrompt(SAMPLE, { ...defaultProfile, readingLevel: "medium" }).includes("10-year-old"));
  assert.ok(simplifyPrompt(SAMPLE, { ...defaultProfile, readingLevel: "harder" }).includes("13-year-old"));
});

test("unknown reading level falls back to the easiest level", () => {
  const prompt = simplifyPrompt(SAMPLE, { ...defaultProfile, readingLevel: "nonsense" });
  assert.ok(prompt.includes("7-year-old"));
});

test("turning off a profile option removes its rule", () => {
  const prompt = simplifyPrompt(SAMPLE, {
    ...defaultProfile,
    shortSentences: false,
    literalLanguage: false,
    oneIdeaAtATime: false,
    favoriteTopic: "",
  });
  assert.ok(!prompt.includes("short sentences"));
  assert.ok(!prompt.includes("idioms"));
  assert.ok(!prompt.includes("one idea in each paragraph"));
  assert.ok(!prompt.includes("comparison to"));
});

test("accuracy and output-format rules are always present", () => {
  const prompt = simplifyPrompt(SAMPLE, { ...defaultProfile, favoriteTopic: "" });
  assert.ok(prompt.includes("Keep every fact correct"));
  assert.ok(prompt.includes("Reply with only the rewritten text"));
});
