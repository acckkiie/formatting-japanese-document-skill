const HTMLHint = require("htmlhint").HTMLHint;

HTMLHint.addRule({
  id: "no-markdown-bold-syntax",
  description: "Markdown太字記法「**」の残骸を検出する",
  init: function (parser, reporter) {
    parser.addListener("text", function (event) {
      const text = event.raw;
      const pattern = /\*\*/g;
      let match;

      while ((match = pattern.exec(text)) !== null) {
        reporter.error("Markdown記法「**」の残骸が含まれています。HTMLでは<strong>タグを使用してください。", event.line, event.col + match.index, this, event.raw);
      }
    });
  },
});
