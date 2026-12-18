# CLAUDE.md


## プロジェクト概要
フェンナ語 (ユーザーが製作中の人工言語) に関する様々な処理を行うプログラムをまとめたものです。

## コーディング規約
詳細な規約は `.claude/rules/` に定義されており、**Claude Code はこれらを必ず守る**こと:
- @.claude/rules/typescript.md — 命名規則・TypeScript 共通スタイル (`*.ts`, `*.tsx`)

上記に加えてリポジトリ固有の慣習:
- ESLint は `eslint-config-ziphil`。コミット前に `npm run lint` で確認。
- コメントは日本語。JSDoc 風の `/** ... */` でメソッドの意図を説明する形式だが、これは最低限に留める。指示がない限りコメントを付ける必要はない。
- 多くのファイル先頭に `//` だけの行がある (既存の慣習)。新規ファイルでもこれに倣う。

## 動作確認
`npm start` で Ink 製の TUI が起動する (`tsx source/index.tsx`)。
alternate screen で全画面表示され、Ctrl+C で終了するまで常駐する。

標準入力を raw モードで使うため TTY が必要。
Bash ツールなど TTY のない環境では起動できないので、Terminal パネル (`run_in_terminal`) で起動し、画面は `read_terminal` で確認、終了は `stop_terminal_tab` で行う。

## 機密情報の扱い
基本方針は**機密情報の生の値を Claude の文脈に入れない**こと。
ここで言う文脈とは、会話ログ, 思考ログ, メモリ, コマンド出力, 生成したファイル, コミットメッセージなど、後から参照され得るもの全てを指す。
逆に言えば、値がコマンドのプロセス内部に留まり外に出てこない限りは問題ないので、**内部的に機密情報を読み込むだけのコマンドの実行は許可される**。

### 禁止 (値が文脈に入る操作)
- `*.env` ファイル (`variable.env` など) の内容を読んだり差分や断片を表示したりする。
- KeePassXC のデータベース (`*.kdbx`) やそのパスワードが保存されたファイル (環境変数 `VAULT_SECRET_PATH` が指すファイルなど) を読む。
- `keepassxc-cli` を直接実行する (出力そのものが機密情報になるため)。
- 環境変数の値を出力させる (`printenv`, `echo $ZPDIC_API_KEY`, `node -e "console.log(process.env.X)"` など)。
  もし設定済みかどうかを確認したいだけなら、値ではなく真偽値や文字数のみを出力させること。
- `source/constant/env.ts` からエクスポートされている値 (`ZPDIC_API_KEY`, `ANTHROPIC_API_KEY`, `GOOGLE_CLIENT_SECRET` など) をログやファイルに出力するコードを書いて実行する。
- 上記の方法で得た値を、ファイルやコミットやメモリ等に書き出す。

### 許可 (値がプロセス内部に留まる操作)
- `npm start` による TUI の起動と、それを用いた動作確認。
  `source/constant/env.ts` が `multi-env-injector` 経由で `variable.env` と KeePassXC から環境変数を注入するが、ログに出るのは注入された変数名のみで値は出力されない。
- `source/constant/env.ts` を (間接的に) インポートするコードの実行。ZpDIC Online, Anthropic API, Google Drive などの API を呼び出す処理もこれに含まれる。
- `npm run lint` や `npx tsc --noEmit` などの静的チェック。
- 上記コマンドの標準出力やエラー出力の確認。

### 出力に機密情報が現れてしまった場合
コマンドの出力に機密情報とおぼしき文字列 (API キーやトークンなど) が混ざっていた場合は、その部分を引用したり再出力したりせず、「出力に認証情報が含まれていた」とだけ報告すること。
そのような出力を含むログファイルをリポジトリ内に残さないこと。
