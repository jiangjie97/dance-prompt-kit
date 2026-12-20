/**
 * Prompt builder: turns a move + outfit + scene into a structured
 * video-generation prompt, in English and in Chinese.
 *
 * The generated prompt always enforces the house rules:
 * - the dance starts within the first 2 seconds (no still or slow opening)
 * - about 10 seconds long
 * - vertical 9:16
 * - the same fixed character and face in every shot
 * - warm living-room setting
 */

import { CHARACTER, getOutfit, getScene, OUTFITS, SCENES, type Outfit, type Scene } from "./character.js";
import { getMove, MOVES, type DanceMove } from "./moves.js";

export interface BuildDancePromptOptions {
  /** Move id, e.g. "hip-sway-finger-snap". Random pick when omitted. */
  moveId?: string;
  /** Outfit id, e.g. "coral-knit". Random pick when omitted. */
  outfitId?: string;
  /** Scene id, e.g. "night-warm". Random pick when omitted. */
  sceneId?: string;
  /** Seed for deterministic random picks. Same seed -> same picks. */
  seed?: number;
  /** Mood of the video, e.g. "healing" or "cheerful". Default: "healing". */
  mood?: string;
}

export interface BuiltPrompt {
  promptEn: string;
  promptZh: string;
  move: DanceMove;
  outfit: Outfit;
  scene: Scene;
}

export const MOODS: Record<string, { en: string; zh: string }> = {
  healing: { en: "healing and cozy", zh: "治愈温馨" },
  cheerful: { en: "cheerful and energetic", zh: "欢快有活力" },
  romantic: { en: "romantic and soft", zh: "浪漫柔和" },
  playful: { en: "playful and cute", zh: "俏皮可爱" },
};

/** Small seeded PRNG (mulberry32) so a seed gives repeatable picks. */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(items: readonly T[], seed: number | undefined): T {
  if (seed === undefined) {
    return items[Math.floor(Math.random() * items.length)];
  }
  const rand = seededRandom(seed);
  return items[Math.floor(rand() * items.length)];
}

function moodText(mood: string | undefined): { en: string; zh: string } {
  if (!mood) return MOODS.healing;
  const key = mood.toLowerCase();
  return MOODS[key] ?? { en: mood, zh: mood };
}

export function buildDancePrompt(options: BuildDancePromptOptions = {}): BuiltPrompt {
  const move = options.moveId !== undefined ? getMove(options.moveId) : pick(MOVES, options.seed);
  const outfit = options.outfitId !== undefined ? getOutfit(options.outfitId) : pick(OUTFITS, options.seed === undefined ? undefined : options.seed + 1);
  const scene = options.sceneId !== undefined ? getScene(options.sceneId) : pick(SCENES, options.seed === undefined ? undefined : options.seed + 2);
  const mood = moodText(options.mood);

  const promptEn =
    `A 10-second vertical 9:16 dance video. ${CHARACTER.descriptionEn}. ` +
    `She is wearing ${outfit.descriptionEn}. Setting: ${scene.descriptionEn}. ` +
    `Dance: ${move.nameEn} — ${move.descriptionEn}. ` +
    `The dance starts within the first 2 seconds, with no still or slow opening; the movement begins immediately. ` +
    `Same character and same face in every shot, no face change. ` +
    `Mood: ${mood.en}, ${move.beat} music. Warm living-room atmosphere, natural light, cozy and healing.`;

  const promptZh =
    `一段 10 秒竖屏 9:16 跳舞视频。${CHARACTER.descriptionZh}。` +
    `穿着${outfit.descriptionZh}。场景：${scene.descriptionZh}。` +
    `舞蹈：${move.nameZh}——${move.descriptionZh}` +
    `舞蹈必须在视频前 2 秒内就开始，不要有静止或缓慢的开场，动作立即开始。` +
    `每一个镜头都是同一个人、同一张脸，不要换脸。` +
    `氛围：${mood.zh}，${move.beat}风格音乐，暖色客厅，自然光，温馨治愈。`;

  return { promptEn, promptZh, move, outfit, scene };
}

export function listMoves(): DanceMove[] {
  return [...MOVES];
}

export function listOutfits(): Outfit[] {
  return [...OUTFITS];
}

export function listScenes(): Scene[] {
  return [...SCENES];
}
