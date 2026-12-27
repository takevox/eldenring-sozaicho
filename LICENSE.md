# ライセンスと出典

「狭間の素材帳」は、個人が作った「ELDEN RING」の非公式の資料です。株式会社フロム・ソフトウェア、株式会社バンダイナムコエンターテインメント、および下記の各サイト・各作者との提携や、公認を受けたものではありません。

このリポジトリには、ライセンスの異なるものが含まれます。リポジトリ全体に1つのライセンスが付いているわけではありません。

| 対象 | ライセンス |
|---|---|
| 画面、コード、評価と効果の要約 | MIT License(「4. 独自に作った部分」) |
| `data/` のデータ(`reviews.json` を除く) | CC BY-SA 4.0(「1. データ」) |
| ゲームの名称、その他の内容 | 許諾の対象外(「5. ゲームの権利」) |

## 1. データ

`data/` の `items.json`、`sources.json`、`skills.json`、`monsters.json`、`shops.json`、`fields.json` は、下の公開データを選別・変換して組み合わせたものです。CC BY-SA 4.0 の内容を含むため、組み合わせたデータ全体を [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.ja) で提供します。利用する時は、この文書へのリンクなどで出典を示し、変更した場合はその旨を書き、同じライセンスで公開してください。

| 元のデータ | 使った内容 | 元のライセンス |
|---|---|---|
| [Elden Ring Wiki](https://eldenring.wiki.gg/) (wiki.gg の編集者の皆さま) | 入手場所、店、落とす敵と確率、DLCと追加装備の数値 | CC BY-SA 4.0 |
| [ERDB](https://github.com/EldenRingDatabase/erdb) (Copyright (c) 2021 Filip Tomaszewski) | 製作と強化の素材、防具やアイテムの数値 | MIT |
| [Elden Ring Weapon Calculator](https://github.com/ThomasJClark/elden-ring-weapon-calculator) (Copyright (c) 2022 Tom Clark) | 武器の攻撃力、能力補正、変質 | MIT |
| [elden-ring-data/msg](https://github.com/elden-ring-data/msg) | 本編の日本語名 | 表示なし(ゲーム内の文章) |
| [Impaler's Archive](https://github.com/ividyon/Impalers-Archive) | DLCの日本語名 | 表示なし(ゲーム内の文章) |

- **変更点:** wikiの英語の本文から、場所、入手方法、個数、目印だけを自動で取り出し、名称を日本語に置き換えました。文章は転載していません。効果の説明は、ゲーム内の文章ではなく、内容をもとに独自に書いた要約です。
- MITの2つについては、著作権表示と許諾文の全文を [data/LICENSE.txt](data/LICENSE.txt) に載せています。
- 「表示なし」の2つは、名称を参照するためだけに使っています。名称はCC BY-SA 4.0の対象外で、「5. ゲームの権利」に従います。

データの調査日は2026年12月27日です。

## 2. 参考にした情報

「評価」は、次の記事をもとにした独自の要約です。文章や画像の転載はしていません。くわしい内容は、リンク先の記事で確認してください。各ページの権利は、運営者にあります。

- ゲームエイト [最強武器ランキング](https://game8.jp/eldenring/443779)、[DLC最強おすすめ装備](https://game8.jp/eldenring/618901)、[最強タリスマン](https://game8.jp/eldenring/444336)、[最強遺灰](https://game8.jp/eldenring/444012)、[戦技のおすすめ](https://game8.jp/eldenring/441087)、[DLCのおすすめ祈祷](https://game8.jp/eldenring/623875)

## 3. フォント

画面の文字は Google Fonts から読み込みます。フォントのファイルは、このリポジトリに含みません。

- [Kaisei Tokumin](https://fonts.google.com/specimen/Kaisei+Tokumin) (SIL Open Font License 1.1)
- [Zen Kaku Gothic New](https://fonts.google.com/specimen/Zen+Kaku+Gothic+New) (SIL Open Font License 1.1)

## 4. 独自に作った部分(MIT License)

次のものは、下のMIT Licenseで提供します。自由に利用、改変、再配布できます。その際は、著作権表示とこの許諾文を残してください。

- 画面とコード: `index.html`、`app.css`、`app.js`(アイコンと模式マップの表示を含む)
- 変換スクリプト: `*.py`
- 評価の要約: `data/reviews.json`
- 効果の要約: `effects.json`(`data/items.json` にも同じ文を含みます)

次のものは、このMIT Licenseの対象外です。

- `data/` にあるそのほかのファイル: 「1. データ」に従います。
- 参考にしたページ、フォント、ゲームの名称と内容: それぞれの権利者に権利があります。

```
MIT License

Copyright (c) 2026 takevox

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 5. ゲームの権利

「ELDEN RING」の名称、ゲーム内の名称と文章、その他の内容に関する権利は、株式会社フロム・ソフトウェアと株式会社バンダイナムコエンターテインメントにあります。上のライセンスは、これらの権利を許諾するものではありません。ゲーム内の画像やロゴは使っていません。

## 6. 正確さについて

入手場所などは自動で取り出したもので、抜けや取り違えがありえます。内容の正確さは保証しません。
