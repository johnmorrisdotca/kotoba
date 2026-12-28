// The family check reads this file to verify that the published pages use familyFooter.
import { readFileSync } from "node:fs";
import { familyFooter } from "@johnmorrisdotca/kazoku-ui/family-template";

export const id = "kotoba";
const { credits } = JSON.parse(readFileSync("docs/site.json", "utf8"));
export const footer = familyFooter({ id, credits: credits.en, creditsJa: credits.ja, creditsHref: credits.href });
