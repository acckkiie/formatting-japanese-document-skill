#!/bin/bash
# エラーチェック専用スクリプト

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
TARGET_FILE="${1:-.}"

cd "$SCRIPT_DIR"

HAS_ERRORS=0

# HTMLファイルのみhtmlhint実行
if [[ "$TARGET_FILE" == *.html ]]; then
    echo "htmlhintチェック中..."
    npx htmlhint --config "$SCRIPT_DIR/.htmlhintrc.jsonc" --rulesdir "$SCRIPT_DIR/.htmlhint-rules" "$TARGET_FILE" || HAS_ERRORS=1
fi

# Markdownファイルのみmarkdownlint実行
if [[ "$TARGET_FILE" == *.md ]]; then
    echo "markdownlintチェック中..."
    npx markdownlint-cli2 "$TARGET_FILE" || HAS_ERRORS=1
fi

# textlint実行
echo "textlintチェック中..."
npx textlint "$TARGET_FILE" || HAS_ERRORS=1


if [ $HAS_ERRORS -eq 0 ]; then
    echo "All checks passed"
else
    echo "Errors found"
fi

exit $HAS_ERRORS
