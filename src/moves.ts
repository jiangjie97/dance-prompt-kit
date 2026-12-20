/**
 * Dance-move library for AI dance videos.
 *
 * Each move is a short, repeatable choreography idea: a Chinese name, an
 * English name, and a description of what the dancer actually does.
 * The four moves the author already uses in production are marked below;
 * the rest are original moves written for this kit.
 */

export interface DanceMove {
  /** kebab-case id, used on the CLI and in the MCP tool. */
  id: string;
  /** Chinese name, e.g. 拍手弹跳舞. */
  nameZh: string;
  /** English name, e.g. clap-bounce dance. */
  nameEn: string;
  /** What the dancer does, in Chinese. */
  descriptionZh: string;
  /** What the dancer does, in English. Used verbatim in the prompt. */
  descriptionEn: string;
  /** Music feel, e.g. "upbeat pop". */
  beat: string;
}

export const MOVES: DanceMove[] = [
  {
    id: "clap-bounce",
    nameZh: "拍手弹跳舞",
    nameEn: "clap-bounce dance",
    descriptionZh:
      "开场双手击掌，随后轻盈弹跳步，配合手臂波浪、耸肩和脚尖转身，结尾双手合十放在胸前甜笑。",
    descriptionEn:
      "opening double-hand clap, then light bounce steps with arm waves, shoulder shrugs and a toe-tap turn, ending with both hands together at the chest and a sweet smile",
    beat: "upbeat pop",
  },
  {
    id: "hip-sway-finger-snap",
    nameZh: "扭胯打响指舞",
    nameEn: "hip-sway finger-snap dance",
    descriptionZh:
      "开场 2 秒内快速左右扭胯加手指打响指，随后肩膀滚动、手臂波浪、原地小转身，结尾单手叉腰、另一只手比耶贴脸颊甜笑看镜头。",
    descriptionEn:
      "fast left-right hip sway with finger snaps in the first 2 seconds, then shoulder rolls, arm waves and a small in-place spin, ending with one hand on the hip and the other hand making a peace sign against the cheek, smiling sweetly at the camera",
    beat: "funky pop",
  },
  {
    id: "spin-wave",
    nameZh: "转圈波浪舞",
    nameEn: "spin-wave dance",
    descriptionZh:
      "连续小转圈配合手臂波浪，裙摆般的阔腿裤随转动摆动，节奏轻快，结尾定格侧身回头笑。",
    descriptionEn:
      "continuous small spins with flowing arm waves, wide-leg pants swaying with each turn, ending in a side-profile freeze looking back at the camera with a smile",
    beat: "dreamy pop",
  },
  {
    id: "clap-slide",
    nameZh: "拍手滑步舞",
    nameEn: "clap-slide dance",
    descriptionZh:
      "击掌接滑步，左右交替滑步配合拍手节奏，手臂随滑步自然摆动，结尾双手上举定格。",
    descriptionEn:
      "claps alternating with sliding steps, arms swinging naturally with the slides, ending with both hands raised in a freeze",
    beat: "cheerful dance-pop",
  },
  {
    id: "shoulder-shimmy",
    nameZh: "肩膀抖动舞",
    nameEn: "shoulder-shimmy dance",
    descriptionZh:
      "快速交替抖肩，配合胸部小幅度律动和手指轻点节拍，表情俏皮，结尾歪头眨眼。",
    descriptionEn:
      "quick alternating shoulder shimmies with small chest pops and finger taps on the beat, playful expression, ending with a tilted head and a wink",
    beat: "playful funk",
  },
  {
    id: "body-wave-bounce",
    nameZh: "海浪弹跳舞",
    nameEn: "body-wave bounce dance",
    descriptionZh:
      "身体像海浪一样由上至下起伏，配合轻弹跳和手臂画圈，动作连绵流畅，结尾双臂张开拥抱镜头。",
    descriptionEn:
      "a body wave rolling from head to toe with light bounces and circling arms, smooth and continuous, ending with arms opened wide toward the camera",
    beat: "smooth pop",
  },
  {
    id: "toe-tap-twirl",
    nameZh: "脚尖旋转舞",
    nameEn: "toe-tap twirl dance",
    descriptionZh:
      "脚尖轻点地面打出节奏，随后原地旋转两圈，长发随之飘起，结尾脚尖点地、双手叉腰定格。",
    descriptionEn:
      "toe taps marking the beat, then two in-place twirls with long hair flowing, ending on a toe tap with hands on the hips",
    beat: "light waltz-pop",
  },
  {
    id: "heart-hands",
    nameZh: "爱心手势舞",
    nameEn: "heart-hands dance",
    descriptionZh:
      "双手比出爱心手势，配合身体左右轻摆和甜笑，爱心从胸前推向镜头，结尾双手捧脸。",
    descriptionEn:
      "hands forming a heart shape, swaying gently side to side with a sweet smile, pushing the heart toward the camera, ending with both hands cupping the face",
    beat: "sweet pop",
  },
  {
    id: "disco-point",
    nameZh: "迪斯科指尖舞",
    nameEn: "disco-point dance",
    descriptionZh:
      "迪斯科式指天、指地，配合胯部律动和转身，复古又俏皮，结尾单手指天定格。",
    descriptionEn:
      "disco-style pointing up and down with hip grooves and turns, retro and playful, ending with one finger pointed to the sky",
    beat: "retro disco",
  },
  {
    id: "ribbon-flow",
    nameZh: "彩带飘舞",
    nameEn: "ribbon-flow dance",
    descriptionZh:
      "手臂如彩带般流畅挥动，配合缓慢转身和轻盈小碎步，动作优雅连贯，结尾手臂高举、回眸一笑。",
    descriptionEn:
      "arms flowing like ribbons with slow turns and light small steps, graceful and continuous, ending with arms raised high and a look back with a smile",
    beat: "elegant pop",
  },
  {
    id: "snap-clap-step",
    nameZh: "打响指拍手步舞",
    nameEn: "snap-clap-step dance",
    descriptionZh:
      "打响指、拍手、侧步三拍循环，节奏感强，手臂随节拍上下摆动，结尾双手击掌定格。",
    descriptionEn:
      "a three-beat loop of finger snap, clap and side step, strong rhythm with arms swinging on the beat, ending with a double-hand clap freeze",
    beat: "groovy pop",
  },
  {
    id: "sunrise-stretch",
    nameZh: "晨光伸展舞",
    nameEn: "sunrise-stretch dance",
    descriptionZh:
      "双臂如晨光般向上伸展，配合轻盈踮脚和缓慢转身，动作舒展治愈，结尾双手合十、闭眼微笑。",
    descriptionEn:
      "arms stretching upward like morning sunlight with light rises onto the toes and slow turns, stretching and healing, ending with palms together and eyes closed in a smile",
    beat: "gentle morning pop",
  },
];

export function getMove(id: string): DanceMove {
  const move = MOVES.find((m) => m.id === id);
  if (!move) {
    throw new Error(
      `Unknown move id: "${id}". Valid move ids: ${MOVES.map((m) => m.id).join(", ")}`,
    );
  }
  return move;
}
