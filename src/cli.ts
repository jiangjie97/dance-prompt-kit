#!/usr/bin/env node
/**
 * dance-prompt CLI: build a structured dance-video prompt.
 *
 * Usage:
 *   dance-prompt [--move <id>] [--outfit <id>] [--scene <id>]
 *                [--seed <n>] [--lang zh|en] [--random]
 *                [--list-moves] [--invent [--theme <theme>]]
 */

import { buildDancePrompt, listMoves } from "./builder.js";
import { inventMove } from "./gemini.js";

function printUsage(): void {
  console.log(`dance-prompt — build a structured AI dance-video prompt

Usage:
  dance-prompt [--move <id>] [--outfit <id>] [--scene <id>]
               [--seed <n>] [--lang zh|en] [--random]
               [--list-moves] [--invent [--theme <theme>]]

Options:
  --move <id>     Dance move id (see --list-moves)
  --outfit <id>   Outfit id (base, blue-knit, lavender-knit, coral-knit, pink-white)
  --scene <id>    Scene id (morning-bright, night-warm, afternoon-golden, morning-soft)
  --seed <n>      Seed for repeatable random picks
  --lang zh|en    Prompt language first (default: zh). Both languages are printed.
  --random        Pick move, outfit and scene at random
  --list-moves    Print the dance-move library and exit
  --invent        Ask Gemini to invent one new move (needs GEMINI_API_KEY)
  --theme <text>  Theme for --invent (default: "summer night")
  --help          Show this help
`);
}

function printMoves(): void {
  console.log("Dance moves:");
  for (const m of listMoves()) {
    console.log(`  ${m.id} — ${m.nameZh} / ${m.nameEn}`);
    console.log(`    ${m.descriptionZh}`);
  }
}

function fail(message: string): never {
  console.error(`Error: ${message}`);
  process.exit(1);
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  let moveId: string | undefined;
  let outfitId: string | undefined;
  let sceneId: string | undefined;
  let seed: number | undefined;
  let lang: "zh" | "en" = "zh";
  let random = false;
  let invent = false;
  let theme = "summer night";

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    const next = (): string => {
      const value = args[i + 1];
      if (value === undefined || value.startsWith("--")) {
        fail(`${arg} needs a value.`);
      }
      i++;
      return value;
    };
    switch (arg) {
      case "--move":
        moveId = next();
        break;
      case "--outfit":
        outfitId = next();
        break;
      case "--scene":
        sceneId = next();
        break;
      case "--seed": {
        const raw = next();
        const n = Number(raw);
        if (!Number.isInteger(n)) fail(`--seed needs an integer, got "${raw}".`);
        seed = n;
        break;
      }
      case "--lang": {
        const value = next();
        if (value !== "zh" && value !== "en") {
          fail(`--lang must be "zh" or "en", got "${value}".`);
        }
        lang = value;
        break;
      }
      case "--random":
        random = true;
        break;
      case "--list-moves":
        printMoves();
        return;
      case "--invent":
        invent = true;
        break;
      case "--theme":
        theme = next();
        break;
      case "--help":
      case "-h":
        printUsage();
        return;
      default:
        fail(`Unknown flag "${arg}". Run with --help to see usage.`);
    }
  }

  if (invent) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      fail(
        "GEMINI_API_KEY is not set. Get a key from Google AI Studio (https://aistudio.google.com/apikey), " +
          "then run: GEMINI_API_KEY=your-key dance-prompt --invent --theme <theme>",
      );
    }
    console.log(`Inventing a new move for theme: ${theme} ...`);
    try {
      const move = await inventMove(apiKey, theme);
      console.log(`\n${move.id} — ${move.nameZh} / ${move.nameEn}`);
      console.log(`  ${move.descriptionZh}`);
      console.log(`  ${move.descriptionEn}`);
      console.log(`  beat: ${move.beat}`);
      console.log("\nTo add it permanently, copy it into src/moves.ts.");
    } catch (err) {
      fail(err instanceof Error ? err.message : String(err));
    }
    return;
  }

  if (random) {
    seed = Math.floor(Math.random() * 1_000_000);
  }

  let built;
  try {
    built = buildDancePrompt({ moveId, outfitId, sceneId, seed });
  } catch (err) {
    fail(err instanceof Error ? err.message : String(err));
  }

  const { move, outfit, scene, promptZh, promptEn } = built;
  console.log(`Move:  ${move.nameZh} / ${move.nameEn} (${move.id})`);
  console.log(`Outfit: ${outfit.nameZh} / ${outfit.nameEn}`);
  console.log(`Scene: ${scene.nameZh} / ${scene.nameEn}`);
  console.log("");
  if (lang === "zh") {
    console.log("中文提示词：");
    console.log(promptZh);
    console.log("");
    console.log("English prompt:");
    console.log(promptEn);
  } else {
    console.log("English prompt:");
    console.log(promptEn);
    console.log("");
    console.log("中文提示词：");
    console.log(promptZh);
  }
}

main().catch((err: unknown) => {
  fail(err instanceof Error ? err.message : String(err));
});
