// Which colour goes where in Zed. No hex values here: they live in palette.generated.json.
//
// A value is a palette colour ("base") or a colour with opacity ("surface1 80%").
// The choices follow the Pitaya Smoothie style guide:
// https://github.com/trallard/pitaya_smoothie/blob/main/docs/style-guide.md

const NONE = "base 0%"; // Fully transparent. A missing key would get Zed's own default.

// "error" -> error, error.background and error.border
const status = (key, colour) => ({
  [key]: colour,
  [`${key}.background`]: `${colour} 10%`,
  [`${key}.border`]: colour,
});

const vimMode = (mode, colour) => ({
  [`vim.${mode}.background`]: colour,
  [`vim.${mode}.foreground`]: "base",
});

export const ui = {
  // Surfaces
  background: "crust",
  "surface.background": "mantle",
  "elevated_surface.background": "mantle",
  "title_bar.background": "crust",
  "title_bar.inactive_background": "crust",
  "status_bar.background": "crust",
  "toolbar.background": "base",
  "tab_bar.background": "crust",
  "tab.active_background": "base",
  "tab.inactive_background": "mantle",
  "panel.background": "mantle",
  "panel.overlay_background": "mantle",
  "panel.overlay_hover": "surface0",

  // Borders
  border: "surface1",
  "border.variant": "surface0",
  "border.focused": "accent",
  "border.selected": "success",
  "border.disabled": "surface0",
  "border.transparent": NONE,
  "pane.focused_border": "accent",
  "pane_group.border": "surface0",
  "panel.focused_border": "accent",

  // Buttons, inputs and lists. "Ghost" elements have no background until you use them.
  "element.background": "surface0",
  "element.hover": "surface1",
  "element.active": "surface2",
  "element.selected": "surface1",
  "element.disabled": "surface0 50%",
  "element.selection_background": "surface1 80%",
  "ghost_element.background": NONE,
  "ghost_element.hover": "surface0",
  "ghost_element.active": "surface1",
  "ghost_element.selected": "surface0",
  "ghost_element.disabled": NONE,
  "drop_target.background": "surface0 60%",
  "drop_target.border": "accent",

  // Text and icons
  text: "text",
  "text.muted": "subtext1",
  "text.placeholder": "subtext0",
  "text.disabled": "overlay2",
  "text.accent": "mediumPurple",
  "link_text.hover": "mediumPurple",
  icon: "text",
  "icon.muted": "subtext0",
  "icon.placeholder": "subtext0",
  "icon.disabled": "overlay2",
  "icon.accent": "success",

  // Editor
  "editor.background": "base",
  "editor.foreground": "text",
  "editor.gutter.background": "base",
  "editor.subheader.background": "mantle",
  "editor.active_line.background": "surface0 50%",
  "editor.highlighted_line.background": "surface0 50%",
  "editor.line_number": "lineNumbers",
  "editor.active_line_number": "success",
  "editor.hover_line_number": "text",
  "editor.code_lens.foreground": "comments",
  "editor.invisible": "surface1",
  "editor.wrap_guide": "surface0",
  "editor.active_wrap_guide": "surface1",
  "editor.indent_guide": "surface1",
  "editor.indent_guide_active": "success",
  "panel.indent_guide": "surface0",
  "panel.indent_guide_hover": "overlay1",
  "panel.indent_guide_active": "success",

  // VS Code outlines these. Zed only has fills, so they are stronger than in the style guide.
  "search.match_background": "mediumPurple 16%",
  "search.active_match_background": "accent 16%",
  "editor.document_highlight.read_background": "overlay1 20%",
  "editor.document_highlight.write_background": "overlay1 28%",
  "editor.document_highlight.bracket_background": "accent 16%",

  // Scrollbar and minimap
  "scrollbar.thumb.background": "overlay2 80%",
  "scrollbar.thumb.hover_background": "overlay2",
  "scrollbar.thumb.active_background": "accent",
  "scrollbar.thumb.border": NONE,
  "scrollbar.track.background": NONE,
  "scrollbar.track.border": "surface0",
  "minimap.thumb.background": "overlay2 25%",
  "minimap.thumb.hover_background": "overlay2 35%",
  "minimap.thumb.active_background": "overlay2 45%",
  "minimap.thumb.border": NONE,

  // Problems and states
  ...status("error", "error"),
  ...status("warning", "warning"),
  ...status("info", "info"),
  ...status("success", "success"),
  ...status("hint", "comments"), // Also inlay hints and inline git blame
  ...status("predictive", "comments"),
  ...status("unreachable", "comments"),

  // Git and diffs
  ...status("created", "success"),
  ...status("modified", "warning"),
  ...status("deleted", "error"),
  ...status("renamed", "periwinkle"),
  ...status("conflict", "orchid"),
  ...status("ignored", "overlay2"),
  ...status("hidden", "overlay2"),
  "version_control.added": "success",
  "version_control.modified": "warning",
  "version_control.deleted": "error",
  "version_control.renamed": "periwinkle",
  "version_control.conflict": "orchid",
  "version_control.ignored": "overlay2",
  "version_control.word_added": "success 11%",
  "version_control.word_deleted": "error 11%",
  "version_control.conflict_marker.ours": "success 7%",
  "version_control.conflict_marker.theirs": "periwinkle 7%",
  "editor.diff_hunk.added.background": "success 7%",
  "editor.diff_hunk.added.hollow_background": "success 3%",
  "editor.diff_hunk.added.hollow_border": "success 65%",
  "editor.diff_hunk.deleted.background": "error 7%",
  "editor.diff_hunk.deleted.hollow_background": "error 3%",
  "editor.diff_hunk.deleted.hollow_border": "error 65%",

  // Debugger
  "debugger.accent": "error",
  "editor.debugger_active_line.background": "warning 7%",

  // Vim and Helix modes
  ...vimMode("normal", "mediumPurple"),
  ...vimMode("insert", "success"),
  ...vimMode("replace", "salmon"),
  ...vimMode("visual", "yellow"),
  ...vimMode("visual_line", "yellow"),
  ...vimMode("visual_block", "yellow"),
  ...vimMode("helix_normal", "mediumPurple"),
  ...vimMode("helix_select", "yellow"),
  "vim.yank.background": "accent 16%",
  "vim.helix_jump_label.foreground": "accent",
};

export const selection = "surface1 80%";

// Where a variant differs from the values above
export const exceptions = {
  light: {
    selection: "surface0 85%",
    ui: {
      "element.selection_background": "surface0 85%",
      "editor.document_highlight.read_background": "overlay1 14%",
      "editor.document_highlight.write_background": "overlay1 20%",
      "version_control.word_added": "success 9%",
      "version_control.word_deleted": "error 9%",
      ignored: "subtext0",
      "version_control.ignored": "subtext0",
    },
  },
  // Borders separate regions. Fills stay only where Zed has no other way to show something.
  hc: {
    selection: "surface1",
    ui: {
      border: "contrastBorder",
      "border.variant": "contrastBorder",
      "border.selected": "contrastActiveBorder",
      "pane_group.border": "contrastBorder",
      "scrollbar.track.border": "contrastBorder",
      "icon.accent": "accent",
      "element.selection_background": "surface1",
      "editor.active_line.background": NONE,
      "editor.debugger_active_line.background": "warning 6%",
      "version_control.conflict_marker.ours": "success 6%",
      "version_control.conflict_marker.theirs": "periwinkle 6%",
      "editor.diff_hunk.added.background": "success 6%",
      "editor.diff_hunk.deleted.background": "error 6%",
    },
  },
};

// High contrast with a green accent: the same borders as "hc".
exceptions.hcSpring = exceptions.hc;

// Rainbow brackets and indent guides, then the other people in a shared project
export const accents = ["mediumPurple", "yellow", "orchid", "spring", "periwinkle", "salmon"];

// Syntax: [colour, font style, captures]. A capture also covers anything more specific:
// "type" colours "type.class" unless "type.class" has a rule of its own.
// To see the captures under the cursor, run "dev: open highlights tree view" in Zed.
export const syntax = [
  ["text", "", ["variable", "embedded", "primary", "label"]],
  ["text", "", ["constant"]], // Constants you define. Built-in ones are below.
  ["subtext1", "", ["punctuation"]],
  ["comments", "italic", ["comment"]],
  ["success", "", ["string"]],
  ["salmon", "", [
    "number", "float", "boolean", "constant.builtin", "constant.numeric", "constant.character",
    "string.escape", "escape", "string.special", "type.unit", "variant",
  ]],
  ["success", "", ["string.special.path", "string.special.url"]],

  // Keywords. Words such as "and" and "typeof" count as control keywords.
  ["keywords", "italic", ["keyword", "preproc"]],
  ["mediumPurple", "", [
    "keyword.definition", "keyword.declaration", "keyword.function", "keyword.type",
  ]],
  ["mediumPurple", "", ["operator", "keyword.operator.regex"]],

  ["periwinkle", "", ["function", "constructor"]],
  ["periwinkle", "italic", [
    "function.definition", "function.method.definition", "function.method.constructor",
    "function.special.definition",
  ]],
  ["yellow", "", ["type", "enum", "concept", "namespace", "module", "lifetime"]],
  ["lilacLavender", "", ["property", "field", "attribute", "variable.member", "variable.other.member"]],
  ["parameters", "italic", [
    "variable.parameter", "parameter", "variable.special", "variable.builtin", "function.kwargs",
  ]],
  ["orchid", "", ["function.decorator", "attribute.builtin", "selector.pseudo"]],
  ["yellow", "", ["selector"]],
  ["mediumPurple", "", ["tag"]],

  // Markup and diffs
  ["periwinkle", "bold", ["title"]],
  ["yellow", "bold", ["emphasis.strong"]],
  ["mediumPurple", "italic", ["emphasis"]],
  ["accent", "", ["punctuation.list_marker"]],
  ["subtext0", "", ["punctuation.markup", "punctuation.embedded", "text.literal", "link_uri"]],
  ["mediumPurple", "", ["link_text"]],
  ["success", "", ["diff.plus"]],
  ["error", "", ["diff.minus"]],
  ["warning", "", ["diff.delta"]],

  // Text that Zed adds
  ["comments", "", ["hint"]],
  ["comments", "italic", ["predictive"]],
];

// Contrast checks. Layers are listed from top to bottom.
// Code on these reaches the full target: 4.5:1, or 7:1 in high contrast.
export const codeBackgrounds = [
  ["editor.background"],
  ["editor.active_line.background"],
  ["editor.debugger_active_line.background"],
  ["editor.diff_hunk.added.background"],
  ["editor.diff_hunk.added.hollow_background"],
  ["editor.diff_hunk.deleted.background"],
  ["editor.diff_hunk.deleted.hollow_background"],
  ["version_control.conflict_marker.ours"],
  ["version_control.conflict_marker.theirs"],
];

// Code on these reaches 4.5:1 in every variant, and comments 3:1.
export const highlights = [
  ["element.selection_background"], // The same colour as the editor selection
  ["search.match_background"],
  ["search.active_match_background"],
  ["editor.document_highlight.read_background"],
  ["editor.document_highlight.write_background"],
  ["editor.document_highlight.bracket_background"],
  ["version_control.word_added", "editor.diff_hunk.added.background"],
  ["version_control.word_deleted", "editor.diff_hunk.deleted.background"],
];

// Interface text: [foreground, background]
export const readable = [
  ...["title_bar.background", "status_bar.background", "tab.active_background",
    "tab.inactive_background", "panel.background", "elevated_surface.background",
    "element.background", "ghost_element.hover", "ghost_element.selected",
  ].flatMap((background) => [["text", background], ["text.muted", background]]),
  ["text", "element.hover"],
  ["text.placeholder", "elevated_surface.background"],
  ["text.accent", "elevated_surface.background"],
  ["editor.line_number", "editor.background"],
  ["editor.active_line_number", "editor.background"],
  ["hint", "editor.background"],
  ...["created", "modified", "deleted", "renamed", "conflict", "ignored"]
    .map((state) => [state, "panel.background"]),
  ...["normal", "insert", "replace", "visual"]
    .map((mode) => [`vim.${mode}.foreground`, `vim.${mode}.background`]),
];

// Parts that carry meaning without text: 3:1 against the editor
export const visible = [
  "border.focused", "border.selected", "panel.focused_border", "scrollbar.thumb.background",
  "editor.indent_guide_active", "version_control.added", "version_control.modified",
  "version_control.deleted",
];
