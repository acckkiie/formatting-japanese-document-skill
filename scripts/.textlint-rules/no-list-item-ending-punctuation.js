/**
 * textlintカスタムルール: 箇条書き末尾の句点禁止
 *
 * 検出対象:
 * - 箇条書き（Markdown: `-`, `*`, `+` / HTML: `<li>`）の末尾が句点（`。` `.`）で終わっている場合
 *
 * 除外対象:
 * - コードブロック内
 * - インラインコード内
 *
 * 自動修正:
 * - 提供しない（文脈理解が必要なため、AI側で修正する）
 */

const RuleHelper = require("textlint-rule-helper").RuleHelper;

module.exports = {
  linter: function (context) {
    const helper = new RuleHelper(context);
    const { Syntax, RuleError, report, getSource } = context;

    return {
      [Syntax.Str](node) {
        // Link, Image, BlockQuote, Emphasis, Code, CodeBlock内はスキップ
        if (helper.isChildNode(node, [Syntax.Link, Syntax.Image, Syntax.BlockQuote, Syntax.Emphasis, Syntax.Code, Syntax.CodeBlock])) {
          return;
        }

        // テキストを取得
        const text = getSource(node);
        const trimmedText = text.trim();

        // 末尾が句点（。 または .）で終わっているかチェック
        if (!/[。.]$/.test(trimmedText)) {
          return;
        }

        // 親ノードを確認して、箇条書き内かチェック
        let currentNode = node;
        let inListItem = false;

        while (currentNode) {
          const parent = currentNode.parent;
          if (!parent) break;

          // HTMLプラグインの場合、typeが直接タグ名になる（"li"）
          // Markdownの場合は Syntax.ListItem
          if (parent.type === "li" || parent.type === Syntax.ListItem) {
            inListItem = true;
            break;
          }

          currentNode = parent;
        }

        // 箇条書き内でない場合はスキップ
        if (!inListItem) {
          return;
        }

        // エラーを報告（自動修正なし）
        const match = trimmedText.match(/[。.]$/);
        if (match) {
          const index = text.lastIndexOf(match[0]);
          report(
            node,
            new RuleError('箇条書きの末尾に句点（。 または .）を使用してはいけない', {
              index: index
            })
          );
        }
      }
    };
  }
};