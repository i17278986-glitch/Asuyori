あすよりホームページ更新パッケージ（2026年12月18日）

【今回の更新】
・お知らせ更新（BASEBALL FRONTIER試作品公開、明日和国ライフ＆レール紹介更新、ARCADE CITY公開予定）
・明日和国ライフ＆レールの画像3枚と本文を更新
・BASEBALL FRONTIER 1.0.0の試作品を baseball-frontier/ に収録
・BASEBALL FRONTIERのブラウザ起動リンクとZIPダウンロードを追加
・ARCADE CITY第1弾の公開予定日を2026年12月20日（日）として掲載

【GitHubへのアップロード】
1. ZIPをiPhoneの「ファイル」アプリなどで展開します。
2. 展開されたフォルダの中身を確認します。
3. GitHubの Asuyori リポジトリ、mainブランチのルートを開きます。
4. index.html、各HTML、style.css、script.js、assetsフォルダ、baseball-frontierフォルダ、downloadsフォルダを、階層を保ったままアップロードします。
5. 同名ファイルを置き換えます。今回のZIPに含まれない既存ファイルは削除しないでください。
6. Commit changesを実行します。
7. GitHub Pages反映後、ホーム、お知らせ、明日和国ページの画像、BASEBALL FRONTIERの起動とZIPダウンロード、ARCADE CITYのリンクを確認します。

【重要】
・ZIPファイルそのものをリポジトリに置くだけでは更新されません。展開後の中身をアップロードしてください。
・baseball-frontier/index.html は、リポジトリ直下ではなく baseball-frontier フォルダ内に置きます。
・画像3枚は assets フォルダ内にあります。フォルダ名・ファイル名を変更しないでください。
・このパッケージを作成しただけではGitHub Pagesに反映されません。アップロードとCommitが必要です。

【公開内容の注意】
BASEBALL FRONTIERはオフライン対応のシングルプレイ試作品です。オンライン対戦、アカウント、クラウド保存などは未実装です。iPhone/PC実機やPWAの確認も未実施です。
ARCADE CITYは第1弾の公開予定です。新たに設計中のリアルな6階建て3D施設への全面リニューアルはまだ実装されていません。
明日和国ライフ＆レールの画像は完成イメージを含み、画像内の全要素が実装済みという意味ではありません。
