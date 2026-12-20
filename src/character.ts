/**
 * The fixed character profile.
 *
 * Every video generated with this kit uses the SAME character: the same
 * young woman, the same face, the same warm living room. Only the dance
 * move, the outfit and the time of day change. This is what keeps a daily
 * video series looking like one creator instead of a new stranger
 * every morning.
 */

export interface Outfit {
  id: string;
  nameZh: string;
  nameEn: string;
  descriptionZh: string;
  descriptionEn: string;
}

export interface Scene {
  id: string;
  nameZh: string;
  nameEn: string;
  descriptionZh: string;
  descriptionEn: string;
}

/** The one fixed character. Never varies between videos. */
export const CHARACTER = {
  descriptionZh:
    "同一位年轻女子，黑色长卷发，面容固定不变，每一个镜头都是同一个人、同一张脸",
  descriptionEn:
    "The same young woman with black long curly hair, the same face in every shot — one consistent character throughout the video",
} as const;

/** Base outfit, used when no outfit is chosen. */
export const BASE_OUTFIT: Outfit = {
  id: "base",
  nameZh: "灰色无袖短上衣 + 黑色长裤",
  nameEn: "grey sleeveless short top + black long pants",
  descriptionZh: "灰色无袖短上衣，黑色长裤",
  descriptionEn: "grey sleeveless short top and black long pants",
};

export const OUTFITS: Outfit[] = [
  BASE_OUTFIT,
  {
    id: "blue-knit",
    nameZh: "浅蓝短袖针织上衣 + 深蓝高腰阔腿裤",
    nameEn: "light blue short-sleeve knit top + dark blue high-waist wide-leg pants",
    descriptionZh: "浅蓝色短袖针织上衣，深蓝色高腰阔腿裤",
    descriptionEn: "light blue short-sleeve knit top and dark blue high-waist wide-leg pants",
  },
  {
    id: "lavender-knit",
    nameZh: "淡紫短袖针织上衣 + 黑色高腰阔腿裤",
    nameEn: "lavender short-sleeve knit top + black high-waist wide-leg pants",
    descriptionZh: "淡紫色短袖针织上衣，黑色高腰阔腿裤",
    descriptionEn: "lavender short-sleeve knit top and black high-waist wide-leg pants",
  },
  {
    id: "coral-knit",
    nameZh: "珊瑚粉短袖针织上衣 + 黑色高腰阔腿裤",
    nameEn: "coral pink short-sleeve knit top + black high-waist wide-leg pants",
    descriptionZh: "珊瑚粉色短袖针织上衣，黑色高腰阔腿裤",
    descriptionEn: "coral pink short-sleeve knit top and black high-waist wide-leg pants",
  },
  {
    id: "pink-white",
    nameZh: "浅粉短袖针织上衣 + 白色高腰阔腿裤",
    nameEn: "pale pink short-sleeve knit top + white high-waist wide-leg pants",
    descriptionZh: "浅粉色短袖针织上衣，白色高腰阔腿裤",
    descriptionEn: "pale pink short-sleeve knit top and white high-waist wide-leg pants",
  },
];

export const SCENES: Scene[] = [
  {
    id: "morning-bright",
    nameZh: "周六早上明亮的暖色客厅",
    nameEn: "bright Saturday-morning living room",
    descriptionZh: "周六早上明亮的暖色客厅，阳光透过窗帘洒进来",
    descriptionEn: "a bright Saturday-morning living room in warm tones, sunlight coming through the curtains",
  },
  {
    id: "night-warm",
    nameZh: "夜晚暖光客厅",
    nameEn: "night warm-light living room",
    descriptionZh: "夜晚的暖色客厅，灯光柔和温暖",
    descriptionEn: "a night living room lit by soft warm lights",
  },
  {
    id: "afternoon-golden",
    nameZh: "金色午后客厅",
    nameEn: "golden-afternoon living room",
    descriptionZh: "金色午后的客厅，夕阳余晖洒在地板上",
    descriptionEn: "a golden-afternoon living room, late sun spilling across the floor",
  },
  {
    id: "morning-soft",
    nameZh: "清晨柔光客厅",
    nameEn: "soft morning-light living room",
    descriptionZh: "清晨的客厅，光线柔和干净",
    descriptionEn: "a morning living room in soft, clean light",
  },
];

export function getOutfit(id: string): Outfit {
  const outfit = OUTFITS.find((o) => o.id === id);
  if (!outfit) {
    throw new Error(
      `Unknown outfit id: "${id}". Valid outfit ids: ${OUTFITS.map((o) => o.id).join(", ")}`,
    );
  }
  return outfit;
}

export function getScene(id: string): Scene {
  const scene = SCENES.find((s) => s.id === id);
  if (!scene) {
    throw new Error(
      `Unknown scene id: "${id}". Valid scene ids: ${SCENES.map((s) => s.id).join(", ")}`,
    );
  }
  return scene;
}
