# nano-code-learning

書籍『**作って学ぶ AIエージェント ── TypeScriptとLLMで切り拓くAI時代のエンジニアリング**』(技術評論社, laiso 著) を読みながら、coding agent **Nano Code** を TypeScript でゼロから実装していく学習用リポジトリ。

## 書籍情報

- タイトル: 作って学ぶ AIエージェント ── TypeScriptとLLMで切り拓くAI時代のエンジニアリング
- 著者: laiso
- 出版社: 技術評論社
- 公式リポジトリ: https://github.com/laiso/nano-code
- サポートサイト: https://laiso.github.io/nano-code/

> 本書は「使う」のではなく「作る」ための AI エージェント実装書。最終的に GitHub Issue を起点にコード修正から PR 作成までを自動化する coding agent (Nano Code) を、LLM API・ツール実行・思考ループ・Git 操作・実用統合まで章ごとに積み上げて作る。

## 学習方針

- 公式リポは参考程度に留め、章ごとに自分で実装して理解を深める
- TypeScript / Node.js (ESM) で構築
- LLM は Anthropic / OpenAI の両 SDK を導入済み (どちらでも書ける)
- 読み進めながら `src/` 配下を章ごとのモジュールに育てていく予定

## セットアップ

```bash
pnpm install
cp .env.example .env  # API キーを設定
```

## スクリプト

| コマンド | 内容 |
| --- | --- |
| `pnpm dev` | `src/index.ts` を watch モードで実行 |
| `pnpm start` | `src/index.ts` を一度だけ実行 |
| `pnpm build` | `tsc` で `dist/` にビルド |
| `pnpm typecheck` | 型チェックのみ |
| `pnpm test` | vitest を起動 |

## 環境

- Node.js 22+
- pnpm 10+
- TypeScript 6

## ディレクトリ構成 (予定)

```
src/
  index.ts        # エントリポイント
  # 章ごとに追加していく
```

## ライセンス

MIT (学習用)
