# dance-prompt-kit

> A toolkit that builds structured video-generation prompts for AI dance videos — one fixed character, a dance-move library, a CLI, and an MCP server.

> 一个给 AI 跳舞视频用的结构化提示词工具：固定人物 + 舞蹈动作库 + 命令行 + MCP 服务器。

每天发 AI 跳舞视频时，最烦的是每次都要重新组织提示词，而且换一个模型、人物就变了。这个工具解决两个问题：

1. **人物固定**：每条视频都是同一位年轻女子（黑色长卷发）、同一张脸、同一个暖色客厅，只换舞蹈动作、服装和时间段。
2. **提示词结构化**：舞蹈、服装、场景都是可选的 id，拼出来的提示词每次都带齐关键约束（前 2 秒开跳、约 10 秒、竖屏 9:16、不换脸）。

## 安装

需要 Node.js 20+。

```bash
npm install
npm run build
```

全局使用：

```bash
npm link
dance-prompt --help
```

## 命令行用法

```bash
# 随机生成一条（默认中文在前、英文在后）
dance-prompt

# 指定舞蹈、服装、场景
dance-prompt --move hip-sway-finger-snap --outfit coral-knit --scene night-warm

# 用种子固定随机结果（同样种子 → 同样组合）
dance-prompt --seed 42

# 英文在前
dance-prompt --lang en

# 查看全部舞蹈动作
dance-prompt --list-moves

# 让 Gemini 发明一个新动作（需要 GEMINI_API_KEY）
GEMINI_API_KEY=your-key dance-prompt --invent --theme "summer night"
```

### 示例输出

```bash
$ dance-prompt --move hip-sway-finger-snap --outfit coral-knit --scene night-warm

Move:  扭胯打响指舞 / hip-sway finger-snap dance (hip-sway-finger-snap)
Outfit: 珊瑚粉短袖针织上衣 + 黑色高腰阔腿裤 / coral pink short-sleeve knit top + black high-waist wide-leg pants
Scene: 夜晚暖光客厅 / night warm-light living room

中文提示词：
一段 10 秒竖屏 9:16 跳舞视频。同一位年轻女子，黑色长卷发，面容固定不变，每一个镜头都是同一个人、同一张脸。穿着珊瑚粉色短袖针织上衣，黑色高腰阔腿裤。场景：夜晚的暖色客厅，灯光柔和温暖。舞蹈：扭胯打响指舞——开场 2 秒内快速左右扭胯加手指打响指，随后肩膀滚动、手臂波浪、原地小转身，结尾单手叉腰、另一只手比耶贴脸颊甜笑看镜头。舞蹈必须在视频前 2 秒内就开始，不要有静止或缓慢的开场，动作立即开始。每一个镜头都是同一个人、同一张脸，不要换脸。氛围：治愈温馨，funky pop风格音乐，暖色客厅，自然光，温馨治愈。

English prompt:
A 10-second vertical 9:16 dance video. The same young woman with black long curly hair, the same face in every shot — one consistent character throughout the video. She is wearing coral pink short-sleeve knit top and black high-waist wide-leg pants. Setting: a night living room lit by soft warm lights. Dance: hip-sway finger-snap dance — fast left-right hip sway with finger snaps in the first 2 seconds, then shoulder rolls, arm waves and a small in-place spin, ending with one hand on the hip and the other hand making a peace sign against the cheek, smiling sweetly at the camera. The dance starts within the first 2 seconds, with no still or slow opening; the movement begins immediately. Same character and same face in every shot, no face change. Mood: healing and cozy, funky pop music. Warm living-room atmosphere, natural light, cozy and healing.
```

写错 id 会报错并列出所有合法 id：

```bash
$ dance-prompt --move nope
Error: Unknown move id: "nope". Valid move ids: clap-bounce, hip-sway-finger-snap, spin-wave, clap-slide, shoulder-shimmy, body-wave-bounce, toe-tap-twirl, heart-hands, disco-point, ribbon-flow, snap-clap-step, sunrise-stretch
```

## MCP 服务器

本项目带一个 MCP 服务器（stdio），提供两个工具：

- `build_dance_prompt`：生成一条跳舞视频提示词，参数 `moveId?`、`outfitId?`、`sceneId?`、`seed?`、`lang?`
- `list_moves`：列出舞蹈动作库

```bash
npm run start:mcp
```

Claude Desktop 配置（`claude_desktop_config.json`）：

```json
{
  "mcpServers": {
    "dance-prompt-kit": {
      "command": "node",
      "args": ["/absolute/path/to/dance-prompt-kit/dist/mcp.js"]
    }
  }
}
```

Muse 里也可以用同样的方式把 `dist/mcp.js` 配成 MCP 服务器。

## 固定人物规则

`src/character.ts` 里写死了人物：年轻女子、黑色长卷发、暖色客厅。`buildDancePrompt` 生成的每条提示词都会写明“每一个镜头都是同一个人、同一张脸”，并且强制：

- 舞蹈在视频前 2 秒内开始，没有静止或缓慢的开场
- 约 10 秒，竖屏 9:16
- 暖色客厅场景

换舞蹈、换服装、换时间段可以，换脸不行。

## 添加新动作

在 `src/moves.ts` 的 `MOVES` 数组里加一项：

```ts
{
  id: "moonlight-spin",
  nameZh: "月光旋转舞",
  nameEn: "moonlight-spin dance",
  descriptionZh: "……",
  descriptionEn: "……",
  beat: "dreamy pop",
},
```

`id` 用 kebab-case。加完后跑 `npm run build && npm test`，再用 `dance-prompt --move moonlight-spin` 验证。

也可以让 Gemini 帮你想一个：

```bash
GEMINI_API_KEY=your-key dance-prompt --invent --theme "rainy day"
```

它会打印一个新动作的草稿，确认后手动加进 `src/moves.ts`。

## 开发

```bash
npm run build   # 编译到 dist/
npm test        # node:test，测试在 test/，跑的是编译后的 dist
```

## License

MIT
