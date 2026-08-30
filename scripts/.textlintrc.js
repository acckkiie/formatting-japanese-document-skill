const path = require("path");

module.exports = {
  // HTMLファイルをtextlintで処理するためのプラグイン設定
  plugins: {
    html: {
      extensions: [".html"],
    },
  },
  filters: {},
  rules: {
    // 日本語技術文書向けプリセット
    "preset-ja-technical-writing": {
      // 1文の最大文字数チェックを無効化（preset-japanese の 100文字制限を使用）
      "sentence-length": false,
      // 感嘆符・疑問符の使用ルール（半角!のみ許可、全角！は禁止）
      "no-exclamation-question-mark": {
        allowHalfWidthExclamation: true,
        allowFullWidthExclamation: false,
      },
      // 算用数字と漢数字の使い分けチェック
      "arabic-kanji-numbers": true,
      // 「である」調と「ですます」調の混在を禁止
      "no-mix-dearu-desumasu": {
        preferInHeader: "",        // 見出しは指定なし
        preferInBody: "",          // 本文はドキュメント内容に応じて自動判定
        preferInList: "",          // 箇条書きもドキュメント内容に応じて自動判定
        strict: true,              // 厳格モード
      },
      // 句点の統一チェックを無効化（HTMLでは不要）
      "ja-no-mixed-period": false,
    },

    // 日本語基本ルールプリセット（助詞の連続、冗長表現などをチェック）
    // 注: sentence-lengthは preset-ja-technical-writing で設定済みのため、重複を避けて個別設定は削除
    "preset-japanese": true,

    // 日本語スペーシングルールを無効化（HTMLでは不要）
    "preset-ja-spacing": false,

    // カスタムルール: 見出しナンバリング禁止（HTML/Markdown両対応）
    [path.resolve(__dirname, ".textlint-rules/no-numbered-headings.js")]: true,

    // カスタムルール: 箇条書き末尾の句点禁止
    // 箇条書き（Markdown/HTML）の末尾に句点（。 .）がある場合にエラー
    [path.resolve(__dirname, ".textlint-rules/no-list-item-ending-punctuation.js")]: true,

    // カスタムルール: spellcheck-tech-wordのカスタム版
    // 箇条書き（Markdown/HTML）での「）。」チェックをスキップする改良版
    "spellcheck-tech-word": false,
    [path.resolve(__dirname, ".textlint-rules/spellcheck-tech-word-custom.js")]: true,

    // AI特有の文体計測的偏りを排除するルール群（既存）
    // 同じ助詞の連続使用を検出・制限（例: 「AのBの」→ エラー）
    // AIは特定の助詞（の、など）を機械的に連続配置する傾向がある
    "no-doubled-joshi": {
      min_interval: 1,  // 同じ助詞は最低1語空ける
    },

    // 1文あたりの読点数を制限（最大3個まで）
    // 読点の過剰配置はAI特有のパターン。適度な制限で人間の分布に回帰
    "max-comma": {
      max: 3,
    },

    // ========================================
    // AI Writing プリセット（新規追加）
    // ========================================
    "@textlint-ja/textlint-rule-preset-ai-writing": {
      // 機械的なリスト表現検出（太字・絵文字使用）
      "no-ai-list-formatting": true,

      // 誇大表現検出（「革命的な」「ゲームチェンジャー」など）
      "no-ai-hype-expressions": true,

      // 強調パターン検出（見出し内強調、絵文字強調）
      "no-ai-emphasis-patterns": true,

      // コロン継続パターン検出（形態素解析による精度向上版）
      // 注: no-sentence-ending-colon.js の代替
      "no-ai-colon-continuation": true,

      // テクニカルライティングガイドライン（簡潔性・明確性・具体性・一貫性・構造化）
      // 注: ja-no-redundant-expression の代替＋追加機能
      "ai-tech-writing-guideline": {
        severity: "info",  // サジェストレベル（警告ではなく情報）
        // 必要に応じて個別のチェックを無効化可能
        // disableRedundancyGuidance: false,
        // disableVoiceGuidance: false,
        // disableClarityGuidance: false,
        // disableConsistencyGuidance: false,
        // disableStructureGuidance: false,
        enableDocumentAnalysis: true,  // 文書全体分析を有効化
      },
    },
  },
};
