const HTMLHint = require("htmlhint").HTMLHint;

HTMLHint.addRule({
  id: "no-bare-ampersand",
  description: "HTMLで単体のアンパサンド（&）を検出する",
  init: function (parser, reporter) {
    parser.addListener("text", function (event) {
      const text = event.raw;

      // 単体の「&」を検出（エンティティ参照を除外）
      // パターン: & の後に「英字+;」「#数字+;」「#x16進数+;」が続かない
      const bareAmpersandPattern = /&(?![a-zA-Z0-9]+;|#[0-9]+;|#x[0-9a-fA-F]+;)/g;

      // URL内の&を除外するため、まずURL範囲を特定
      const urlPattern = /https?:\/\/[^\s]+/g;
      const urlRanges = [];
      let urlMatch;
      while ((urlMatch = urlPattern.exec(text)) !== null) {
        urlRanges.push({
          start: urlMatch.index,
          end: urlMatch.index + urlMatch[0].length
        });
      }

      let match;
      while ((match = bareAmpersandPattern.exec(text)) !== null) {
        const index = match.index;

        // URL内の&は除外
        const isInUrl = urlRanges.some(range => index >= range.start && index < range.end);
        if (isInUrl) {
          continue;
        }

        reporter.error(
          'HTMLでは単体の「&」は使用できない。「&amp;」に置き換える必要がある。例: "Q&A" → "Q&amp;A"',
          event.line,
          event.col + index,
          this,
          event.raw
        );
      }
    });
  },
});
