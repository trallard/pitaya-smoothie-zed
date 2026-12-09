// Builds themes/pitaya-smoothie.json from src/palette.generated.json (colours) and src/theme.mjs (where they go).
//
//   node scripts/build.mjs          write the theme file
//   node scripts/build.mjs --check  fail if the theme file is out of date
//
// Both fail if a contrast target is missed.

import { readFileSync, writeFileSync } from "node:fs";
import * as theme from "../src/theme.mjs";

const OUTPUT = new URL("../themes/pitaya-smoothie.json", import.meta.url);
const ANSI = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"];

const { variants } = JSON.parse(readFileSync(new URL("../src/palette.generated.json", import.meta.url), "utf8"));

// "surface1 80%" -> "#392B70CC"
function colourIn({ neutrals, accents, semantic, editor }) {
  const names = { ...neutrals, ...accents, ...semantic, ...editor };
  return (value) => {
    const [name, opacity = "100%"] = value.split(" ");
    if (!names[name]) throw new Error(`Unknown colour "${name}"`);
    const alpha = Math.round((parseFloat(opacity) / 100) * 255);
    return names[name] + alpha.toString(16).padStart(2, "0").toUpperCase();
  };
}

function terminal({ ansi }) {
  const bright = (name) => ansi[`bright${name[0].toUpperCase()}${name.slice(1)}`];
  return {
    "terminal.background": ansi.background,
    "terminal.ansi.background": ansi.background,
    "terminal.foreground": ansi.foreground,
    "terminal.bright_foreground": ansi.foreground,
    "terminal.dim_foreground": ansi.brightBlack,
    ...Object.fromEntries(ANSI.flatMap((name) => [
      [`terminal.ansi.${name}`, ansi[name]],
      [`terminal.ansi.bright_${name}`, bright(name)],
      [`terminal.ansi.dim_${name}`, ansi[name]],
    ])),
  };
}

// "Pitaya neon (High contrast)" -> "Pitaya neon (High contrast, no italics)"
const noItalics = (label) =>
  label.endsWith(")") ? label.replace(/\)$/, ", no italics)") : `${label} (No italics)`;

function buildTheme(id, variant, italics) {
  const colour = colourIn(variant);
  const own = theme.exceptions[id] ?? {};
  const player = (name, selection) => ({
    cursor: colour(name),
    background: colour(name),
    selection: colour(selection),
  });
  const ui = Object.entries({ ...theme.ui, ...own.ui });
  return {
    name: italics ? variant.label : noItalics(variant.label),
    appearance: variant.uiTheme === "vs" ? "light" : "dark",
    style: {
      "background.appearance": "opaque",
      accents: theme.accents.map(colour),
      ...Object.fromEntries(ui.map(([key, value]) => [key, colour(value)])),
      ...terminal(variant),
      players: [
        player("hotPink", own.selection ?? theme.selection),
        ...theme.accents.map((name) => player(name, `${name} 18%`)),
      ],
      syntax: Object.fromEntries(theme.syntax.flatMap(([value, style, captures]) =>
        captures.map((capture) => [capture, {
          color: colour(value),
          font_style: italics && style === "italic" ? "italic" : null,
          font_weight: style === "bold" ? 700 : null,
        }]))),
    },
  };
}

// Contrast (WCAG 2.x)
const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const opacityOf = (hex) => (hex.length > 7 ? parseInt(hex.slice(7), 16) / 255 : 1);

// Flattens colours listed from top to bottom; the last one must be solid.
function flatten([top, ...below]) {
  if (!below.length) return channels(top);
  const under = flatten(below);
  return channels(top).map((c, i) => c * opacityOf(top) + under[i] * (1 - opacityOf(top)));
}

function luminance(rgb) {
  const [r, g, b] = rgb.map((c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(foreground, layers) {
  const [hi, lo] = [flatten([foreground, ...layers]), flatten(layers)].map(luminance).sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05);
}

function contrastProblems(variant, { name, style }) {
  const target = variant.uiTheme === "hc-black" ? 7 : 4.5;
  const base = style["editor.background"];
  const problems = [];
  const expect = (what, foreground, layers, min) => {
    const ratio = contrast(foreground, [...layers, base]);
    if (ratio < min) problems.push(`${name}: ${what} is ${ratio.toFixed(2)}:1, needs ${min}:1`);
  };
  const expectCode = (backgrounds, codeMin, commentMin) => {
    for (const keys of backgrounds) {
      for (const [capture, { color }] of Object.entries(style.syntax)) {
        const quiet = ["comment", "hint", "predictive"].includes(capture);
        expect(`${capture} on ${keys[0]}`, color, keys.map((k) => style[k]), quiet ? commentMin : codeMin);
      }
    }
  };
  expectCode(theme.codeBackgrounds.slice(0, 1), target, target);
  expectCode(theme.codeBackgrounds.slice(1), target, 4.5);
  expectCode(theme.highlights, 4.5, 3);
  for (const [fg, bg] of theme.readable) expect(`${fg} on ${bg}`, style[fg], [style[bg]], target);
  for (const key of theme.visible) expect(key, style[key], [], 3);
  return problems;
}

const themes = [];
const problems = [];
for (const [id, variant] of Object.entries(variants)) {
  const built = buildTheme(id, variant, true);
  themes.push(built, buildTheme(id, variant, false));
  problems.push(...contrastProblems(variant, built));
}

const content = JSON.stringify({
  $schema: "https://zed.dev/schema/themes/v0.2.0.json",
  name: "Pitaya Smoothie",
  author: "Tania Allard",
  themes,
}, null, 2) + "\n";

if (!process.argv.includes("--check")) {
  writeFileSync(OUTPUT, content);
  console.log("Wrote themes/pitaya-smoothie.json");
} else if (readFileSync(OUTPUT, "utf8") !== content) {
  problems.push('themes/pitaya-smoothie.json is out of date: run "node scripts/build.mjs"');
}

for (const problem of problems) console.error(`✕ ${problem}`);
if (problems.length) process.exitCode = 1;
else console.log("All contrast targets met.");
