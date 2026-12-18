あすよりホームページ更新パッケージ（2026年12月18日）

【更新内容】
・お知らせにBASEBALL FRONTIER 1.0.0試作品公開、明日和国ライフ＆レールの写真・本文更新、ARCADE CITY第1弾公開予定を追加。
・明日和国ライフ＆レールの紹介ページに、今回提供された3枚の画像（全景紹介、完成予想図、地域・路線図）を掲載。4地域、6路線・71駅、航空・道路・港湾の紹介を追加。
・BASEBALL FRONTIERの紹介ページを試作品公開用に更新し、ブラウザ起動とZIPダウンロードを追加。
・BASEBALL FRONTIER 1.0.0のゲーム本体を baseball-frontier/ に配置。
・ARCADE CITYは第1弾の公開予定として表記。長期的な3Dリニューアルは開発中であることを明記。

【GitHub Pagesへの配置】
1. ZIPを展開する。
2. 展開した中身（index.html、各HTML、style.css、script.js、assetsフォルダ、baseball-frontierフォルダ、downloadsフォルダ）を、asuyoriリポジトリのmainブランチ直下へアップロードする。
3. 同名ファイルは置き換え、既存の他ファイルは削除しない。
4. baseball-frontier/index.html が他のページと同じ階層ではなく、baseball-frontierフォルダ内にあることを確認する。
5. GitHub Pages反映後、ホーム、お知らせ、明日和国ページ、BASEBALL FRONTIERの起動・ダウンロード、ARCADE CITYの各リンクを確認する。

【BASEBALL FRONTIERの注意】
・オフライン対応のローカル・シングルプレイ試作品。
・オンライン対戦、アカウント、クラウドセーブ、音声実況、3D球場等は未実装。
・保存は利用端末のブラウザ内。必要に応じてゲーム内のJSONバックアップを利用する。
・自動テストは実施済みだが、iPhone/PC実機、PWAインストール、長時間プレイは未検証。

【ARCADE CITYの注意】
・第1弾の公開予定日は2026年12月20日（日）。予定であり、開発・確認状況により変更の可能性あり。
・新たに決定したリアルな6階建て3D施設への全面改修は、まだ実装済みではない。

※このパッケージを作成しただけではGitHub Pages上のサイトは更新されません。GitHubへファイルをアップロードしてCommitする必要があります。
