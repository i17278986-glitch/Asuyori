# あすよりホームページ・ゲーム導線 修復パッケージ

## 今回の方針
- トップページ `index.html` の内容は変更していません。
- 既存の理念・紹介・安全方針・お知らせ等のページを引き継いでいます。
- `apps.html` に既存の FREE WORLD へのリンクと、新しい短編推理ゲームへのリンクを追加しました。
- `games/gray-testimony-mini.html` は単独で遊べる短編推理ゲームです。
- 既存の `free-world.html`、`gray-testimony-play.html` は意図的にこのZIPへ入れていません。GitHub上にある既存のゲーム本体を上書き・破壊しないためです。
- ARCADE CITY の試作ファイルと既存の紹介ページ・素材を引き継いでいます。

## アップロード方法
1. 先にGitHubリポジトリをバックアップしてください。
2. ZIPを解凍します。
3. ZIP内のファイルとフォルダーをリポジトリ直下へアップロードします。
4. 同名ファイルは置き換えになります。特に `index.html` は内容を維持した版ですが、アップロード前に確認してください。
5. ZIPに含まれていない `free-world.html` と `gray-testimony-play.html` は削除・置換しないでください。
6. Commit後、トップページ、`/apps.html`、`/free-world.html`、`/gray-testimony-play.html`、`/games/gray-testimony-mini.html` を確認してください。

## 注意
- FREE WORLD はリポジトリに既存のゲーム本体を使うリンクです。このZIPではゲーム本体を置き換えません。
- 灰色の証言・短編は、既存ゲーム本編とは別の簡易プレイ版です。
- ARCADE CITY は試作版であり、完成版ではありません。
- お問い合わせ送信、こども会議投稿、管理者ログインなどは、バックエンド連携がない限り動作しません。
