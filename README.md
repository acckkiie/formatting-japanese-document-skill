<!-- markdownlint-disable MD013 -->
# Formatting Japanese Document Skill

[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D18.0.0-success.svg)](https://nodejs.org/) [![textlint](https://img.shields.io/badge/textlint-15.8.0-blue.svg)](https://textlint.github.io/) [![Biome](https://img.shields.io/badge/Biome-2.5.11-blue.svg)](https://biomejs.dev/) [![markdownlint](https://img.shields.io/badge/markdownlint--cli2-0.23.2-blue.svg)](https://github.com/DavidAnson/markdownlint-cli2)

An AI agent skill for formatting and quality-checking Japanese HTML, JSON, and Markdown documents.
Detects AI-generated writing patterns and enforces natural Japanese technical writing.

## Features

### Multi-format Support

Formats and validates HTML, JSON, and Markdown with format-specific toolchains.

| Format | textlint | htmlhint | markdownlint-cli2 | Biome |
|--------|---------|---------|-------------------|-------|
| HTML | ✅ Grammar & terms | ✅ Syntax check | - | ✅ Indent & line breaks |
| JSON | - | - | - | ✅ Structure formatting |
| Markdown | ✅ Grammar & terms | - | ✅ Syntax & auto-fix | - |

### AI Writing Pattern Detection

Detects and eliminates AI-characteristic writing patterns.
Uses [`@textlint-ja/textlint-rule-preset-ai-writing`](https://github.com/textlint-ja/textlint-rule-preset-ai-writing).

- Mechanical list formatting (bold + separator patterns, decorative emoji usage)
- Hype expressions ("Revolutionary", "game-changer", "paradigm shift", etc.)
- Emphasis patterns (heading-level bold, emoji + bold combinations)
- Colon continuation (English-style colon-to-block patterns with morphological analysis)
- Tech writing guidelines (redundancy, passive voice, vagueness, inconsistency)

### Custom Rules

Includes custom textlint and HTMLHint rules tailored for Japanese technical documents.

#### textlint custom rules

- `no-numbered-headings` prohibits numbered prefixes in headings (e.g., "1. Introduction")
- `no-list-item-ending-punctuation` prohibits trailing periods in list items
- `spellcheck-tech-word-custom` is an enhanced spellcheck that skips list/table contexts

#### HTMLHint custom rules

- `no-bare-ampersand` detects unescaped `&` characters
- `no-markdown-bold-syntax` detects leftover Markdown `**` syntax in HTML

## License

MIT
