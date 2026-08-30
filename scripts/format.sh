#!/bin/bash
# Confluence PRD文書のフォーマット

set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
TARGET_FILE="${1:-.}"

# 環境チェック
check_command() {
    if ! command -v "$1" &> /dev/null; then
        echo "Error: $1 が見つかりません"
        echo "$2"
        exit 1
    fi
}

check_command "node" "Node.jsをインストールしてください: https://nodejs.org/"
check_command "npm" "npmをインストールしてください（通常Node.jsに含まれます）"

# 依存関係チェック
if [ ! -d "$SCRIPT_DIR/node_modules" ]; then
    echo "依存関係をインストール中..."
    (cd "$SCRIPT_DIR" && npm install)
fi

# HTMLファイルの前処理（Confluence XHTML対応）
# <span>タグを削除（属性含む）- textlintの文末コロン検出の一貫性を保つため
if [[ "$TARGET_FILE" == *.html ]]; then
    echo "HTML前処理中（span削除）..."
    sed -i '' 's/<span[^>]*>//g; s/<\/span>//g' "$TARGET_FILE"
fi

# htmlファイルにフォーマット実行
echo "biome実行中..."
npx biome format --write "$TARGET_FILE" || echo "biomeで処理できませんでした"

# Markdownファイルにフォーマット実行
if [[ "$TARGET_FILE" == *.md ]]; then
    echo "markdownlint実行中..."
    npx markdownlint-cli2 --fix "$TARGET_FILE" || echo "markdownlintで処理できませんでした"
fi

# テキストに対するフォーマット実行
echo "textlint実行中..."
cd "$SCRIPT_DIR"
npx textlint --fix "$TARGET_FILE" || echo "textlintで修正できないエラーがあります"

echo "フォーマット完了: $TARGET_FILE"
