#!/usr/bin/env node
/**
 * MCP server (stdio) for dance-prompt-kit.
 *
 * Tools:
 * - build_dance_prompt: build a structured AI dance-video prompt
 *   (args: moveId?, outfitId?, sceneId?, seed?, lang?)
 * - list_moves: list the dance-move library
 *
 * Run with: npm run start:mcp
 * Config snippet for Claude Desktop / Muse is in the README.
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { buildDancePrompt, listMoves } from "./builder.js";

const server = new McpServer({
  name: "dance-prompt-kit",
  version: "0.1.0",
});

server.tool(
  "build_dance_prompt",
  "Build a structured video-generation prompt for an AI dance video. The prompt always uses the same fixed character (young woman, black long curly hair), starts the dance within the first 2 seconds, is about 10 seconds long and vertical 9:16.",
  {
    moveId: z.string().optional().describe("Dance move id, e.g. hip-sway-finger-snap. Random pick when omitted."),
    outfitId: z.string().optional().describe("Outfit id, e.g. coral-knit. Random pick when omitted."),
    sceneId: z.string().optional().describe("Scene id, e.g. night-warm. Random pick when omitted."),
    seed: z.number().int().optional().describe("Seed for deterministic random picks."),
    lang: z.enum(["zh", "en"]).optional().describe("Prompt language. Default: zh."),
  },
  async ({ moveId, outfitId, sceneId, seed, lang }) => {
    try {
      const built = buildDancePrompt({ moveId, outfitId, sceneId, seed });
      const main = lang === "en" ? built.promptEn : built.promptZh;
      const other = lang === "en" ? built.promptZh : built.promptEn;
      const text =
        `Move: ${built.move.nameZh} / ${built.move.nameEn} (${built.move.id})\n` +
        `Outfit: ${built.outfit.nameZh}\nScene: ${built.scene.nameZh}\n\n${main}\n\n${lang === "en" ? "中文提示词" : "English prompt"}:\n${other}`;
      return { content: [{ type: "text" as const, text }] };
    } catch (err) {
      return {
        content: [{ type: "text" as const, text: `Error: ${err instanceof Error ? err.message : String(err)}` }],
        isError: true,
      };
    }
  },
);

server.tool("list_moves", "List the dance-move library: ids, Chinese and English names, and descriptions.", {}, async () => {
  const text = listMoves()
    .map((m) => `${m.id} — ${m.nameZh} / ${m.nameEn}: ${m.descriptionEn}`)
    .join("\n");
  return { content: [{ type: "text" as const, text }] };
});

const transport = new StdioServerTransport();
await server.connect(transport);
