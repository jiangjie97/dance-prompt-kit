import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildDancePrompt, listMoves, listOutfits, listScenes } from "../dist/builder.js";

describe("buildDancePrompt", () => {
  it("default prompt enforces the house rules", () => {
    const { promptEn, promptZh } = buildDancePrompt({ seed: 1 });
    for (const prompt of [promptEn, promptZh]) {
      assert.match(prompt, /2 seconds|2 秒/);
      assert.match(prompt, /9:16/);
      assert.match(prompt, /10-?second|10 秒/);
      assert.match(prompt, /black long curly hair|黑色长卷发/);
      assert.match(prompt, /living room|客厅/);
    }
  });

  it("a named move appears in the prompt", () => {
    const { promptEn, promptZh, move } = buildDancePrompt({ moveId: "hip-sway-finger-snap" });
    assert.equal(move.id, "hip-sway-finger-snap");
    assert.equal(move.nameZh, "扭胯打响指舞");
    assert.match(promptEn, /hip-sway finger-snap dance/);
    assert.match(promptZh, /扭胯打响指舞/);
    assert.match(promptEn, /finger snaps in the first 2 seconds/);
  });

  it("unknown move id throws a helpful error", () => {
    assert.throws(
      () => buildDancePrompt({ moveId: "not-a-move" }),
      /Unknown move id: "not-a-move"\. Valid move ids:/,
    );
  });

  it("unknown outfit and scene ids throw", () => {
    assert.throws(() => buildDancePrompt({ outfitId: "nope" }), /Unknown outfit id/);
    assert.throws(() => buildDancePrompt({ sceneId: "nope" }), /Unknown scene id/);
  });

  it("seeded picks are deterministic", () => {
    const a = buildDancePrompt({ seed: 42 });
    const b = buildDancePrompt({ seed: 42 });
    assert.equal(a.move.id, b.move.id);
    assert.equal(a.outfit.id, b.outfit.id);
    assert.equal(a.scene.id, b.scene.id);
    assert.equal(a.promptEn, b.promptEn);
  });

  it("explicit ids beat the seed", () => {
    const { move, outfit, scene } = buildDancePrompt({
      moveId: "clap-bounce",
      outfitId: "blue-knit",
      sceneId: "night-warm",
      seed: 7,
    });
    assert.equal(move.id, "clap-bounce");
    assert.equal(outfit.id, "blue-knit");
    assert.equal(scene.id, "night-warm");
  });
});

describe("libraries", () => {
  it("listMoves returns at least 10 moves including the four real ones", () => {
    const moves = listMoves();
    assert.ok(moves.length >= 10, `expected >= 10 moves, got ${moves.length}`);
    const ids = moves.map((m) => m.id);
    for (const required of ["clap-bounce", "hip-sway-finger-snap", "spin-wave", "clap-slide"]) {
      assert.ok(ids.includes(required), `missing move ${required}`);
    }
    const snap = moves.find((m) => m.id === "hip-sway-finger-snap");
    assert.match(snap?.descriptionEn ?? "", /hip sway/);
  });

  it("outfits include the four knit variants plus the base outfit", () => {
    const outfits = listOutfits();
    const ids = outfits.map((o) => o.id);
    for (const required of ["base", "blue-knit", "lavender-knit", "coral-knit", "pink-white"]) {
      assert.ok(ids.includes(required), `missing outfit ${required}`);
    }
  });

  it("scenes include morning, night and golden afternoon", () => {
    const scenes = listScenes();
    const ids = scenes.map((s) => s.id);
    for (const required of ["morning-bright", "night-warm", "afternoon-golden"]) {
      assert.ok(ids.includes(required), `missing scene ${required}`);
    }
  });
});
