import { guides } from "@/lib/guides/registry";
import { assertValidGuides } from "@/lib/guides/validate";

assertValidGuides(guides);
console.log(`Guide validation passed: ${guides.length} bài.`);
