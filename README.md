# SENTIMENTUM LAB（SENTIMENTUM 作品サイト）

GitHub Pages でそのまま公開できる静的サイトです（GitHub が自動で Jekyll をビルドします。手元にツールを入れる必要はありません）。

## フォルダ構成

```
_config.yml          サイト名（title・title_kana）・作者名（author）・プロフィール文・フッターのリンク
_games/              ゲームのデータ（1ファイル＝1作品）
  enigma.md
  oceanic.md
  ...
_software/           ソフトウェアのデータ（1ファイル＝1本）
  kakumo-scene.md
_layouts/            ページの見た目（default.html＝共通枠、game.html＝作品ページ。ゲームとソフトの両方で使用）
_includes/           部品
assets/style.css     デザイン
assets/site.js       日本語／英語の切り替え
assets/images/       画像の置き場所（kakumo-scene/ に KAKUMO Scene の画像）
index.html           トップページ（作品一覧）
```

## ゲームを1本追加する

1. `_games/` にある作品ファイルを1つコピーして、新しい名前にします（例：`_games/new-game.md`）。ファイル名がそのまま URL になります（`/games/new-game.html`）。
2. 中身を書き換えて保存（GitHub の画面上で編集してもOK）。
3. 数分でトップの一覧・星図・作品ページ・前後の作品リンクにすべて反映されます。

並び順は `release` の日付で決まります（新しいものが一覧の先頭、星図の右端）。発売予定で日が未定なら `"2027-03"` のように月までで構いません。

## ソフトウェアを1本追加する

ゲームと同じ手順で、`_software/` にファイルを置きます（例：`_software/kakumo-cutout.md` → `/software/kakumo-cutout.html`）。`kakumo-scene.md` をコピーして書き換えるのが簡単です。トップの「ソフトウェア」欄に横長の大きなカードで並びます（星図はゲームだけ）。

### 作品ファイルの項目

| 項目 | 内容 |
|---|---|
| `title` / `title_en` | 正式タイトル（日本語／英語） |
| `short` | カードと星図に出す短い名前 |
| `release` | 並び替え用の日付 `"YYYY-MM-DD"` |
| `release_label` / `_en` | 表示用のリリース日（「2026年12月 発売予定」など自由に） |
| `year_label` | 星図に出す年を変えたいときだけ書く（例：リニューアル作の `2026(2014)`）。省略すると `release` の年 |
| `genre` / `genre_en` | ジャンル |
| `platform` / `playtime` / `languages`（各 `_en` も） | 省略すると表示されません |
| `color` | 作品のテーマ色（カード・ボタン・見出しに使われます） |
| `image` | メイン画像（カードと作品ページ上部）。日本語表示で使われます |
| `image_en` | 英語表示用の画像（ロゴが英語のもの）。省略すると `image` を共通で使います |
| `image_fit` | `contain` にすると画像を切らずに全体を表示（縦横比が横長でない画像向け）。省略時は枠いっぱいに拡大 |
| `screenshots` / `screenshots_en` | スクリーンショットの一覧（日本語／英語。省略可） |
| `catch` / `catch_en` | ひとこと紹介 |
| `links` | ボタン。1つ目が強調表示されます。`url: ""`（空）にすると押せないボタン（「近日発売」など）になります |
| `requirements` / `price`（各 `_en` も） | 動作環境・価格。主にソフト用。省略すると表示されません |
| `tags` | トップのカードに出す小さなラベル（`ja` と `en` の組）。省略可 |
| `screenshot_cols` | `2` にするとスクリーンショットを2列で大きく表示（1枚目は横幅いっぱい） |
| `body_en` | 英語の本文 |
| `---` より下 | 日本語の本文（Markdown） |

英語の項目を空にすると、英語表示でも日本語がそのまま出ます。

### 画像について

いまは Steam と unityroom の画像を直接参照しています。ストア側で画像を差し替えると URL が変わって表示されなくなることがあるので（そのときは作品色の表紙が代わりに出ます）、長く安定させたい場合は画像を `assets/images/` に置いて、`image: assets/images/enigma.jpg` のように書き換えてください。

## 公開のしかた（初回だけ・所要15分ほど）

すべてブラウザだけでできます。Git やコマンドの知識は要りません。

### 0. 準備

- GitHub のアカウント（なければ https://github.com/signup で無料作成）
- 受け取った `sentimentum-site.zip` を展開しておく。展開すると `sentimentum-site` フォルダができ、中に `_config.yml`、`_games`、`_layouts`、`_includes`、`assets`、`index.html`、`README.md` が入っています。

### 1. リポジトリ（サイトの置き場所）を作る

1. GitHub にログインし、画面右上の「＋」→「New repository（新しいリポジトリ）」をクリック。
2. **Owner**：自分のアカウントを選ぶ。
3. **Repository name**：`ユーザー名.github.io` と入力（すべて小文字）。
   - 例：ユーザー名が `Sentimentum` なら `sentimentum.github.io`
   - この名前にすると、サイトの住所が `https://ユーザー名.github.io/` になります。
   - 別の名前（例：`stories`）にした場合は `https://ユーザー名.github.io/stories/` になります。このサイトはどちらでも動きます。
4. **Public** を選ぶ（無料プランでは Public でないと公開できません）。
5. 「Add README」などのオプションはオフのままで OK。
6. 「Create repository」をクリック。

### 2. ファイルをアップロードする

1. 作ったリポジトリの画面に「Quick setup」と出ているので、その中の **「uploading an existing file」** というリンクをクリック。
   （READMEを作った場合は、ファイル一覧の上の「Add file」→「Upload files」）
2. パソコンで `sentimentum-site` フォルダを**開き**、中身をすべて選択して（Windows：Ctrl+A ／ Mac：⌘+A）、ブラウザのアップロード欄にドラッグ＆ドロップ。
   - **フォルダそのものではなく、中身**をドロップします。`sentimentum-site` ごと入れると、サイトが表示されません。
   - Chrome か Edge だとフォルダごとのドロップが確実です。
3. 一覧に `_config.yml`、`_games/enigma.md` などが並んだのを確認し、下の **「Commit changes」** をクリック。
4. リポジトリのトップに戻り、ファイル一覧のいちばん上の階層に `_config.yml` と `index.html` があれば成功です。

### 3. GitHub Pages を有効にする

1. リポジトリ上部のタブから **「Settings」** を開く（見えないときは「…」メニューの中）。
2. 左メニューの「Code and automation」の中にある **「Pages」** をクリック。
3. 「Build and deployment」の **Source** を **「Deploy from a branch」** にする。
4. **Branch** を **「main」**、その右のフォルダを **「/ (root)」** にして **「Save」**。

### 4. 公開を待って確認する

1. リポジトリの **「Actions」** タブを開くと「pages build and deployment」が動いています。黄色い丸が緑のチェックになれば完成です（通常1〜3分、長いと10分ほど）。
2. Settings → Pages に戻ると、上部に「Your site is live at https://…」と出ます。**「Visit site」** で開けます。
3. 確認すること：トップの星図と作品カード、作品ページへの移動、右上の言語切り替え、ゲーム画像の表示。

### 5. 公開後の更新

- **KAKUMO Scene の体験版を公開したら**：`_software/kakumo-scene.md` の `tags` の「体験版は近日公開」を「体験版あり」（en: Free trial）に戻し、「ご購入の前に」の体験版の文（日本語・英語）を書き換え、`links` に体験版のボタン（label・label_en・url）を追加する。
- **ゲームを追加**：リポジトリで `_games` フォルダを開く →「Add file」→「Create new file」→ ファイル名に `新しい作品名.md`（半角英数字とハイフン）を入れ、既存の作品ファイルの中身をコピーして書き換え →「Commit changes」。
- **文章を直す**：直したいファイルを開き、右上の鉛筆アイコン（Edit）で編集 →「Commit changes」。
- **サイト名・作者名・自己紹介**：`_config.yml` の `title`・`title_kana`・`author`（`name` と、ローマ字の `name_en`）・`profile` を編集。作者名はプロフィールの先頭に「心緒（Shinsho）」の形で出ます。
- 保存のたびに自動で再公開されます（数分かかります）。

### うまくいかないとき

| 症状 | よくある原因と対処 |
|---|---|
| 404 が出る | 公開直後は数分待つ。リポジトリ名が `ユーザー名.github.io`（小文字）になっているか確認。 |
| 文字だけでデザインが崩れる／作品が出ない | フォルダごとアップロードしている。`_config.yml` がリポジトリの一番上にあるか確認。 |
| Actions に赤い ✗ が付いた | 直前に編集したファイルの書き方の間違い。多いのは、値の中に `:`（半角コロン）を入れたのに `"…"` で囲んでいない、行頭の字下げがずれている、の2つ。✗ をクリックするとエラーの行番号が出ます。 |
| ゲーム画像が出ない | Steam 側で画像が差し替わって URL が変わった。ストアページの画像 URL を貼り直すか、画像を `assets/images/` に置いて参照する。 |

### 独自ドメインを使う場合（任意）

Settings → Pages →「Custom domain」にドメインを入力し、ドメイン側の DNS で GitHub Pages を指す設定をします（GitHub のドキュメント「Managing a custom domain for your GitHub Pages site」参照）。

## コメント欄（Waline）

各ゲームのページの下に、訪れた人がコメントを書ける欄を出せます。ログインは不要で、ニックネームだけで書き込めます。コメントは自分で用意した Waline のサーバー（Vercel ＋ Neon、どちらも無料枠）に保存されます。

1. https://waline.js.org/jp/guide/deploy/vercel.html の手順で、Vercel に Waline を置き、Neon のデータベースを作ってテーブルを作成する（SQL を貼って Run）。
2. Vercel のプロジェクトの **Settings → Environment Variables** に次を追加して、**Redeploy** する。
   - `SITE_NAME` = `SENTIMENTUM LAB`
   - `SITE_URL` = `https://sentimentum0.github.io`
   - `SECURE_DOMAINS` = `sentimentum0.github.io`（ほかのサイトから使われないようにする）
   - `COMMENT_AUDIT` = `true`（承認したコメントだけを表示する。不要なら入れない）
3. すぐに `https://（Vercel のアドレス）/ui/register` を開いて管理者を登録する（**最初に登録した人が管理者**になります）。
4. `_config.yml` の `waline:` の `server_url: ""` に Vercel のアドレス（末尾の `/` なし）を入れて保存する。

コメントの承認・削除・返信は `https://（Vercel のアドレス）/ui` から行えます。ソフトウェアのページには出しません（出したい場合は `_layouts/game.html` の `kind == "games"` の条件を外します）。
