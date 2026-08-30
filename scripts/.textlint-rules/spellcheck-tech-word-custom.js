/**
 * textlintカスタムルール: spellcheck-tech-wordのカスタム版
 *
 * spellcheck-tech-wordをベースに、箇条書きと表セル内では
 * 「）。」にさせるチェックをスキップする
 */

const RuleHelper = require("textlint-rule-helper").RuleHelper;
const spellCheck = require("spellcheck-technical-word").spellCheckText;

module.exports = {
  linter: function (context) {
    const helper = new RuleHelper(context);
    const { Syntax, RuleError, report, getSource, fixer } = context;

    return {
      [Syntax.Str](node) {
        // Link, Image, BlockQuote, Emphasis内はスキップ（元のルールと同じ）
        if (helper.isChildNode(node, [Syntax.Link, Syntax.Image, Syntax.BlockQuote, Syntax.Emphasis])) {
          return;
        }

        // テキストを取得
        const text = getSource(node);

        // 親ノードを確認して、HTMLの li または td 内かチェック
        let currentNode = node;
        let inTableOrList = false;

        while (currentNode) {
          const parent = currentNode.parent;
          if (!parent) break;

          // HTMLプラグインの場合、typeが直接タグ名になる（"li", "td", "th"など）
          // Markdownの場合は Syntax.ListItem, Syntax.TableCell
          if (parent.type === "li" || parent.type === "td" || parent.type === "th" ||
              parent.type === Syntax.ListItem || parent.type === Syntax.TableCell) {
            inTableOrList = true;
            break;
          }

          // mermaidやコードブロックなど、class="mermaid"を持つdiv要素内もスキップ
          if (parent.type === "div" && parent.raw && parent.raw.includes('class="mermaid"')) {
            inTableOrList = true;
            break;
          }

          currentNode = parent;
        }

        if (inTableOrList) {
          return;
        }

        // spellcheck-tech-wordの処理を実行
        const results = spellCheck(text);

        results.forEach(function (result) {
          // line, column
          const fixCommand = fixer.replaceTextRange([
            result.paddingIndex, result.paddingIndex + result.actual.length
          ], result.expected);

          report(node, new RuleError(result.actual + " => " + result.expected, {
            index: result.paddingIndex,
            fix: fixCommand
          }));
        });
      }
    };
  },
  fixer: function (context) {
    // linterと同じ処理
    return module.exports.linter(context);
  }
};
