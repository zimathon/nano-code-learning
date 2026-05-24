# nano-code-learning

書籍『**作って学ぶ AIエージェント ── TypeScriptとLLMで切り拓くAI時代のエンジニアリング**』(技術評論社, laiso 著) を読みながら、coding agent **Nano Code** を TypeScript + Bun でゼロから実装していく学習用リポジトリ。

## 書籍情報

- タイトル: 作って学ぶ AIエージェント ── TypeScriptとLLMで切り拓くAI時代のエンジニアリング
- 著者: laiso
- 出版社: 技術評論社 (エンジニア選書)
- 公式リポジトリ: https://github.com/laiso/nano-code
- サポートサイト: https://laiso.github.io/nano-code/

> 本書は「使う」のではなく「作る」ための AI エージェント実装書。最終的に GitHub Issue を起点にコード修正から PR 作成までを自動化する coding agent (Nano Code) を、LLM API・ツール実行・思考ループ・Git 操作・実用統合まで章ごとに積み上げて作る。

## 学習方針

- 公式リポは参考程度に留め、章ごとに自分で実装して理解を深める
- 本書に合わせて **Bun (TypeScript ランタイム)** で構築
- LLM は Anthropic / OpenAI 両方の SDK を導入済み
- 開発環境は **devcontainer** で隔離 (本書 pp.80-81 のセキュアな構成を踏襲)
- 読み進めながら `src/` 配下を章ごとのモジュールに育てていく

## セットアップ

### A. devcontainer で動かす (本書推奨)

VSCode / Cursor で開いて **Reopen in Container**。ホスト側に Bun を入れる必要なし。

```bash
# ホスト側で API キーを export しておくと container にも引き継がれる
export ANTHROPIC_API_KEY=...
export OPENAI_API_KEY=...
```

### B. ホスト直接 (Bun があれば)

```bash
bun install
cp .env.example .env  # API キーを設定
bun run start
```

## スクリプト

| コマンド | 内容 |
| --- | --- |
| `bun run dev` | `src/index.ts` を watch モードで実行 |
| `bun run start` | `src/index.ts` を一度だけ実行 |
| `bun run build` | `dist/` にビルド (Bun target) |
| `bun run typecheck` | 型チェックのみ (tsc --noEmit) |
| `bun test` | テスト実行 (Bun 標準) |

## 環境

- Bun 1.3+
- TypeScript 5.6+
- Docker (devcontainer 利用時)

## ディレクトリ構成

```
.
├── .devcontainer/
│   ├── Dockerfile         # 本書 pp.80-81 ベース
│   └── devcontainer.json
├── src/
│   └── index.ts           # エントリポイント (章ごとに追加)
├── package.json
└── tsconfig.json
```

## ライセンス

MIT (学習用)
