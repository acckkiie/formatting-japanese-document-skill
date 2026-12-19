<!-- markdownlint-disable MD013 -->
# Formatting Japanese Document Skill

[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D18.0.0-success.svg)](https://nodejs.org/) [![textlint](https://img.shields.io/badge/textlint-15.8.0-blue.svg)](https://textlint.github.io/) [![Biome](https://img.shields.io/badge/Biome-2.5.11-blue.svg)](https://biomejs.dev/) [![markdownlint](https://img.shields.io/badge/markdownlint--cli2-0.23.2-blue.svg)](https://github.com/DavidAnson/markdownlint-cli2)

日本語で記述された HTML / JSON / Markdown ドキュメントのフォーマットと品質チェックを行う AI エージェントスキル。
ルールベースのリンティングと自動修正により、AI が生成した文章の特有パターンを検出し、自然な日本語の技術文書への変換を支援する。

## 特徴

### マルチフォーマット対応

HTML、JSON、Markdown に対し、形式ごとに最適なツールチェインでフォーマットとバリデーションを実行する。

| 形式 | textlint | htmlhint | markdownlint-cli2 | Biome |
|------|---------|---------|-------------------|-------|
| HTML | ✅ 日本語の文法・用語チェック | ✅ HTML 構文チェック | - | ✅ インデント・改行の整形 |
| JSON | - | - | - | ✅ インデント・構造の整形 |
| Markdown | ✅ 日本語の文法・用語チェック | - | ✅ 構文チェック・自動修正 | - |

### AI 文体パターンの検出

[`@textlint-ja/textlint-rule-preset-ai-writing`](https://github.com/textlint-ja/textlint-rule-preset-ai-writing) を使用し、AI 特有の文体パターンを検出・排除する。

- 機械的なリスト表現（太字+区切り文字パターン、装飾的な絵文字の使用）
- 誇大表現（過度な断定や誇張を含む形容詞・副詞）
- 強調パターン（見出し内の太字、絵文字+太字の組み合わせ）
- コロン継続パターン（英語構文の直訳パターン。形態素解析による精度判定）
- テクニカルライティングガイドライン（冗長表現、受動態、曖昧表現、用語の不統一）

### カスタムルール

日本語の技術文書に特化したカスタム textlint ルールおよび HTMLHint ルールを同梱する。

#### textlint カスタムルール

- `no-numbered-headings` は見出し内の番号プレフィックスを禁止する（例: 「1. はじめに」）
- `no-list-item-ending-punctuation` は箇条書き末尾の句点を禁止する
- `spellcheck-tech-word-custom` は箇条書き・表セル内でのチェックをスキップする改良版である

#### HTMLHint カスタムルール

- `no-bare-ampersand` はエスケープされていない `&` 文字を検出する
- `no-markdown-bold-syntax` は HTML 内に残った Markdown の `**` 記法を検出する

## ライセンス

MIT
