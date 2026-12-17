# Pitaya Smoothie for Zed

[Pitaya Smoothie](https://github.com/trallard/pitaya_smoothie) themes for [Zed](https://zed.dev).

| Theme              | Type                                 |
|--------------------|--------------------------------------|
| Pitaya smoothie    | Dark: neon on deep ultraviolet       |
| Pitaya sorbet      | Soft dark                            |
| Pitaya milkshake   | Light                                |
| Pitaya neon        | High contrast                        |
| Pitaya neon spring | High contrast, green accent, no pink |

Each theme also comes without italics.

## 📦 Install

The extension is not in the Zed registry yet. To install it from a local copy:

1. Open the command palette and run `zed: install dev extension`.
2. Select this folder.
3. Run `theme selector: toggle` and pick a theme.

## 🛠️ Development

You need Node.js. There are no dependencies to install.

- `src/palette.generated.json`: the colours, copied from the main repository. Do not edit it here.
- `src/theme.mjs`: which colour goes where, following the
  [style guide](https://github.com/trallard/pitaya_smoothie/blob/main/docs/style-guide.md).
- `themes/pitaya-smoothie.json`: generated. Do not edit it.

Run `node scripts/build.mjs` after a change. It writes the themes and checks their contrast.
`node scripts/build.mjs --check` does not write; it fails if the themes are out of date.

To update the colours, copy `palette.generated.json` from the root of the main repository into `src/` and build again.

## 🔍 Differences from the VS Code themes

Zed has fewer settings than VS Code, so some parts of the style guide do not carry over.

- **Search matches, matching brackets, repeated words and changed words** have a fill, not an outline.
  Code on them reaches 4.5:1 and comments at least 3:1.
- **High contrast** uses syntax colours on selected text, at 4.5:1 or more.
  Zed cannot give selected text its own colour.
  Changed lines keep a faint tint, and comments on them drop below 7:1.
- **Declarations in Rust, Go, C and Bash** (`fn`, `func`, `struct`) are Hot Pink, not Medium Purple.
  Zed gives them the same name as Python's `if` and `return`.
- **Rust attributes** (`#[derive]`) are Lilac Lavender, not Orchid.
  Zed gives them the same name as HTML attributes.
- **Function definitions** are only italic where Zed tells them apart from calls,
  such as in Python, Rust and Ruby.

## 🌍 Pitaya Smoothie in other places

- **VS Code:** [pitaya_smoothie](https://github.com/trallard/pitaya_smoothie).
- **Terminals** (iTerm2, Ghostty, Warp, Windows Terminal and Alacritty):
  [pitaya-smoothie-terminals](https://github.com/trallard/pitaya-smoothie-terminals).

## 📄 Licence

[BSD 3-Clause](./LICENSE)
