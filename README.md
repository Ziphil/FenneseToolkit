<div align="center">
<h1>フェンナ語ツールキット</h1>
</div>


## 概要
フェンナ語に関する様々な処理を行うプログラムをまとめたものです。

## Google Drive アップロードの設定
`upload` コマンドは、Google Drive の配布用フォルダにスキルファイルをアップロードし、以前のスキルファイルを `older` フォルダに移動します。
アップロードされるのは `out/skill/` 内の最新のスキルファイルです (デフォルトでは事前にスキルの更新も実行され、`--no-skill` でスキップできます)。
利用には以下の設定が必要です。

### 環境変数
`variable.env` もしくは KeepassXC の `FenneseToolkit` に以下を記述します。

- `DRIVE_MAIN_SKILL_FOLDER_ID` — 配布用フォルダの ID
- `DRIVE_OLDER_SKILL_FOLDER_ID` — `older` フォルダの ID
- `GOOGLE_CLIENT_ID` — OAuth クライアント ID
- `GOOGLE_CLIENT_SECRET` — OAuth クライアントシークレット
- `GOOGLE_REFRESH_TOKEN` — リフレッシュトークン

### リフレッシュトークンの取得手順
初回、およびトークンが失効した場合 (6 ヶ月間未使用の場合や手動で取り消した場合) は、以下の手順で取得し直します。

1. Google Cloud Console でプロジェクトを作成し、Google Drive API を有効化する。
2. OAuth 同意画面を設定する (User Type は External)。
   このとき、公開ステータスは必ず「本番」に変更する (「テスト」のままだとリフレッシュトークンが 7 日で失効するため)。
3. 「認証情報」から OAuth クライアント ID を作成する。
   種類は「デスクトップアプリ」を選択する。
4. 次の URL の `CLIENT_ID` を差し替えてブラウザで開き、ログインして許可する。
   未検証アプリの警告は「詳細」から通過して良い。
   ```
   https://accounts.google.com/o/oauth2/v2/auth?client_id=<CLIENT_ID>&redirect_uri=http://localhost:8080&response_type=code&scope=https://www.googleapis.com/auth/drive&access_type=offline&prompt=consent
   ```
5. リダイレクト先 (エラーページになるのが正常) のアドレスバーから `code=` の値をコピーする。
6. 数分以内に以下を実行し、返ってきた JSON の `refresh_token` を KeepassXC に保存する。
   ```bash
   curl -d client_id=<CLIENT_ID> -d client_secret=<CLIENT_SECRET> -d code=<コピーしたcode> -d grant_type=authorization_code -d redirect_uri=http://localhost:8080 https://oauth2.googleapis.com/token
   ```
