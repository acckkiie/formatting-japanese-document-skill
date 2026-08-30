/**
 * textlintカスタムルール: 見出しナンバリング禁止
 *
 * 検出対象:
 * - HTML見出し（h1～h6）またはMarkdown見出し（# ～ ######）の
 *   テキスト内に先頭の番号が含まれている場合
 *
 * 除外対象:
 * - コードブロック内
 *
 * 自動修正:
 * - 提供しない（文脈理解が必要なため、AI側で修正する）
 */

module.exports = {
  linter: function (context) {
    const { Syntax, RuleError, report, getSource } = context;

    return {
      [Syntax.Header](node) {
        // 見出しノード全体のテキストを取得
        const text = getSource(node);

        // Markdownの場合: "# テキスト" の形式なので、# を除去
        // HTMLの場合: "<h1>テキスト</h1>" の形式なので、タグを除去
        let headingText = text;

        // Markdown形式の見出しマーカーを除去
        headingText = headingText.replace(/^#+\s*/, "");

        // HTML形式のタグを除去
        headingText = headingText.replace(/<\/?h[1-6][^>]*>/gi, "");

        headingText = headingText.trim();

        // 先頭の数字パターンを検出
        // 1. / 1) / 1- / １. / 1章 / (1) など
        const numberPattern = /^([0-9０-９]+[\.\))\-−章節]|\([0-9０-９]+\))/;

        if (numberPattern.test(headingText)) {
          report(
            node,
            new RuleError(
              `見出し内に番号が含まれている。削除する必要がある。例: "1. はじめに" → "はじめに"`
            )
          );
        }
      }
    };
  }
};
