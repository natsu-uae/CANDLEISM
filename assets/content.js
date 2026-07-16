/* =====================================================================
   CANDLEISM content.js  v1.0
   ---------------------------------------------------------------------
   夏希が編集するのはこのファイルだけ。
   1) SITE   : SNS・LINEのリンク（空欄なら表示されない）
   2) PAY    : 決済リンク（空欄の間はボタンが「決済準備中」になる）
   3) CATS   : カテゴリ定義（分類表の14列。基本触らない）
   4) ITEMS  : コンテンツ本体（ここに追記して運営する）

   ITEMSの1件の形：
   { id:"一意のID", cat:"カテゴリID", title:"タイトル",
     type:"video" か "text",
     tier:"free" / "member" / "vip",
     status:"draft"（準備中） か "published"（公開）,
     youtube:"動画URLまたはID（videoのみ）",
     body:"本文（textのみ。改行は\nか、`バッククォート`内でそのまま）",
     date:"2026-07-16" }

   新規追加は admin.html のフォームで作ったコードを
   ITEMS の先頭（[ の直後）に貼り付ける。
   ===================================================================== */

window.CANDLEISM = {

  /* ---------- 1) サイト設定・外部リンク ---------- */
  SITE: {
    brand: "CANDLEISM",
    tagline: "The Magic of Compounding",
    line: "",        // LINE公式の登録URL
    note: "",        // noteのURL
    coconala: "",    // CoconalaのURL
    youtube: "",     // YouTubeチャンネルURL
    instagram: "",
    threads: "",
    tiktok: ""
  },

  /* ---------- 2) 決済リンク（箱。あとで貼る） ---------- */
  PAY: {
    monthly:  "",   // 月額 ¥30,000 の決済リンク
    standard: "",   // 通常会員 ¥200,000 の決済リンク
    vip:      ""    // VIP会員 ¥300,000 の決済リンク
  },

  /* ---------- 3) カテゴリ（分類表の14列） ---------- */
  CATS: [
    { id:"motivation", name:"Motivation（やる）",        en:"MOTIVATION",  group:"ドクトリン三本柱", tier:"member" },
    { id:"judgement",  name:"Judgement（何を学ぶ）",     en:"JUDGEMENT",   group:"ドクトリン三本柱", tier:"member" },
    { id:"efficiency", name:"Efficiency（どのように）",  en:"EFFICIENCY",  group:"ドクトリン三本柱", tier:"member" },
    { id:"kaizen1",    name:"継続力と改善力（確認）",     en:"REVIEW",      group:"ドクトリン三本柱", tier:"member" },

    { id:"qa",         name:"一問一答",                  en:"Q AND A",     group:"講義",           tier:"member" },
    { id:"codex",      name:"CANDLEISM CODEX",          en:"CODEX",       group:"講義",           tier:"member" },
    { id:"kiso",       name:"基礎講義",                  en:"BASICS",      group:"講義",           tier:"member" },
    { id:"jissen",     name:"実践講義",                  en:"PRACTICE",    group:"講義",           tier:"member" },
    { id:"kaizen2",    name:"継続力×改善力",             en:"LOOP",        group:"講義",           tier:"member" },

    { id:"teiki",      name:"定期配信",                  en:"BROADCAST",   group:"配信・サポート",   tier:"vip" },
    { id:"natsuki",    name:"夏希",                      en:"NATSUKI",     group:"配信・サポート",   tier:"member" },
    { id:"koryu",      name:"交流",                      en:"COMMUNITY",   group:"配信・サポート",   tier:"member" },

    { id:"free",       name:"無料コンテンツ一覧",         en:"FREE",        group:"入口",           tier:"free" },
    { id:"consult",    name:"コンサル",                  en:"CONSULT",     group:"入口",           tier:"free" }
  ],

  /* ---------- 4) コンテンツ本体 ---------- */
  ITEMS: [

  /* ▼▼ 新規コンテンツはこの行の下に貼り付け ▼▼ */

  /* ---- 無料コンテンツ一覧 ---- */
  { id:"fr-01", cat:"free", title:"オリエンテーション　このサイトの歩き方",
    type:"text", tier:"free", status:"published", youtube:"",
    date:"2026-07-16",
    body:`このサイトは、CANDLEISMの講義ライブラリです。
僕がここに、動画とテキストを積み上げていきます。

## 構成

左のメニューが、カリキュラムの全体像です。
三本柱（Motivation・Judgement・Efficiency）が土台。
その上に、基礎講義と実践講義が乗ります。

## 進め方

上から順番に進めてください。
順番には理由があります。
判断力のないやる気は、ギャンブルになるからです。

## 準備中の講義について

「準備中」の講義は、これから公開されます。
公開の順番も、カリキュラムの順番に従います。`},

  { id:"fr-00", cat:"free", title:"オリエンテーション",
    type:"video", tier:"free", status:"draft", youtube:"", body:"", date:"" },

  /* ---- Motivation（やる）: セルフコントロール講座・順番解放型 ---- */
  { id:"mo-or", cat:"motivation", title:"オリエンテーション", type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"mo-00", cat:"motivation", title:"第0講義　気力を制する者の未来",            type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"mo-01", cat:"motivation", title:"第1講義　やる気の価値と成功の原理原則",      type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"mo-02", cat:"motivation", title:"第2講義　脳科学で見るやる気の正体",          type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"mo-03", cat:"motivation", title:"第3講義　青い炎を定義する",                 type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"mo-04", cat:"motivation", title:"第4講義　ノイズの特定と除去",               type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"mo-05", cat:"motivation", title:"第5講義　習慣の構造と置き換え",             type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"mo-06", cat:"motivation", title:"第6講義　目標の外部固定化",                 type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"mo-07", cat:"motivation", title:"第7講義　潜在意識へのインストール",          type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"mo-08", cat:"motivation", title:"第8講義　自己効力感戦略",                   type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"mo-09", cat:"motivation", title:"第9講義　停滞期とリカバリー",               type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"mo-10", cat:"motivation", title:"第10講義　気力を制する者が、すべてを制す",   type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },

  /* ---- Judgement（何を学ぶ） ---- */
  { id:"ju-or", cat:"judgement", title:"オリエンテーション",        type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ju-01", cat:"judgement", title:"誇張・安い・薄い情報",       type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ju-02", cat:"judgement", title:"教科書的・公式情報",         type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ju-03", cat:"judgement", title:"本質的・実用的情報",         type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ju-04", cat:"judgement", title:"自分のロジック",            type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ju-05", cat:"judgement", title:"相場分析スキル",            type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ju-06", cat:"judgement", title:"トレーダーシップ",          type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ju-07", cat:"judgement", title:"トレードスキル",            type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ju-08", cat:"judgement", title:"メンタル管理術",            type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ju-09", cat:"judgement", title:"生活習慣改善",              type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },

  /* ---- Efficiency（どのように） ---- */
  { id:"ef-or", cat:"efficiency", title:"オリエンテーション",             type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ef-01", cat:"efficiency", title:"デバイス",                      type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ef-02", cat:"efficiency", title:"TradingView",                  type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ef-03", cat:"efficiency", title:"MT4",                          type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ef-04", cat:"efficiency", title:"学習環境整備",                  type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ef-05", cat:"efficiency", title:"勉強法",                        type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ef-06", cat:"efficiency", title:"記録方法",                      type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ef-07", cat:"efficiency", title:"チャートスキャニング",           type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ef-08", cat:"efficiency", title:"チャート識字",                  type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ef-09", cat:"efficiency", title:"ロジック作成",                  type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ef-10", cat:"efficiency", title:"Bench Mark Test",              type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ef-11", cat:"efficiency", title:"Back Test",                    type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ef-12", cat:"efficiency", title:"Forward Test",                 type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ef-13", cat:"efficiency", title:"Replay Test",                  type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ef-14", cat:"efficiency", title:"勝ちと負けの傾向を言語化",       type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ef-15", cat:"efficiency", title:"勝ちと負けの傾向を数値化",       type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },

  /* ---- 継続力と改善力（確認） ---- */
  { id:"k1-or", cat:"kaizen1", title:"オリエンテーション",       type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"k1-01", cat:"kaizen1", title:"一緒に学習計画を立てる",    type:"text",  tier:"member", status:"draft", youtube:"", body:"", date:"" },

  /* ---- 一問一答 ---- */
  { id:"qa-or", cat:"qa", title:"オリエンテーション", type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },

  /* ---- CANDLEISM CODEX（始計篇 全25節＋作戦篇） ---- */
  { id:"cx-or", cat:"codex", title:"オリエンテーション", type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-01", cat:"codex", title:"始計篇　第1節",  type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-02", cat:"codex", title:"始計篇　第2節",  type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-03", cat:"codex", title:"始計篇　第3節",  type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-04", cat:"codex", title:"始計篇　第4節",  type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-05", cat:"codex", title:"始計篇　第5節",  type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-06", cat:"codex", title:"始計篇　第6節",  type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-07", cat:"codex", title:"始計篇　第7節",  type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-08", cat:"codex", title:"始計篇　第8節",  type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-09", cat:"codex", title:"始計篇　第9節",  type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-10", cat:"codex", title:"始計篇　第10節", type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-11", cat:"codex", title:"始計篇　第11節", type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-12", cat:"codex", title:"始計篇　第12節", type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-13", cat:"codex", title:"始計篇　第13節", type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-14", cat:"codex", title:"始計篇　第14節", type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-15", cat:"codex", title:"始計篇　第15節", type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-16", cat:"codex", title:"始計篇　第16節", type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-17", cat:"codex", title:"始計篇　第17節", type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-18", cat:"codex", title:"始計篇　第18節", type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-19", cat:"codex", title:"始計篇　第19節", type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-20", cat:"codex", title:"始計篇　第20節", type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-21", cat:"codex", title:"始計篇　第21節", type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-22", cat:"codex", title:"始計篇　第22節", type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-23", cat:"codex", title:"始計篇　第23節", type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-24", cat:"codex", title:"始計篇　第24節", type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-25", cat:"codex", title:"始計篇　第25節", type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"cx-sk", cat:"codex", title:"作戦篇",         type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },

  /* ---- 基礎講義 ---- */
  { id:"ki-or", cat:"kiso", title:"オリエンテーション",   type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ki-01", cat:"kiso", title:"レジサポ",             type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ki-02", cat:"kiso", title:"トレンド・レンジ",      type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ki-03", cat:"kiso", title:"ライン",               type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ki-04", cat:"kiso", title:"ローソク足の形",        type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ki-05", cat:"kiso", title:"チャートパターン",      type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ki-06", cat:"kiso", title:"ローソク足とは",        type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ki-07", cat:"kiso", title:"プライスアクション",    type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ki-08", cat:"kiso", title:"損益計算",             type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ki-09", cat:"kiso", title:"注文方法",             type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ki-10", cat:"kiso", title:"取引の流れ",           type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ki-11", cat:"kiso", title:"一般的な取引手法",      type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ki-12", cat:"kiso", title:"投資の勘所",           type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },

  /* ---- 実践講義 ---- */
  { id:"ji-or", cat:"jissen", title:"オリエンテーション",  type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ji-01", cat:"jissen", title:"Tips 1",             type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ji-02", cat:"jissen", title:"メンタル管理法",      type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ji-03", cat:"jissen", title:"理性の鍛え方",        type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ji-04", cat:"jissen", title:"トレーダーシップ",    type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ji-05", cat:"jissen", title:"ローソク足以外",      type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ji-06", cat:"jissen", title:"ロスカット狩り",      type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ji-07", cat:"jissen", title:"調整規模",           type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ji-08", cat:"jissen", title:"銘柄選定",           type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ji-09", cat:"jissen", title:"伸ばす技術",         type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ji-10", cat:"jissen", title:"引付ける技術",        type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ji-11", cat:"jissen", title:"Tips 2",             type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"ji-12", cat:"jissen", title:"Tips 3",             type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },

  /* ---- 継続力×改善力 ---- */
  { id:"k2-or", cat:"kaizen2", title:"オリエンテーション", type:"video", tier:"member", status:"draft", youtube:"", body:"", date:"" },

  /* ---- 定期配信（VIP） ---- */
  { id:"te-01", cat:"teiki", title:"相場分析",       type:"video", tier:"vip", status:"draft", youtube:"", body:"", date:"" },
  { id:"te-02", cat:"teiki", title:"トレード動画",    type:"video", tier:"vip", status:"draft", youtube:"", body:"", date:"" },

  /* ---- 夏希 ---- */
  { id:"na-or", cat:"natsuki", title:"オリエンテーション",     type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"na-01", cat:"natsuki", title:"添削",                  type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"na-02", cat:"natsuki", title:"リクエストコンテンツ",   type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"na-03", cat:"natsuki", title:"リクエスト分析",         type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"na-04", cat:"natsuki", title:"進捗共有",              type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"na-05", cat:"natsuki", title:"Q&A",                  type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"na-06", cat:"natsuki", title:"1日教室",               type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"na-07", cat:"natsuki", title:"核要素",                type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"na-08", cat:"natsuki", title:"基礎講義",              type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },
  { id:"na-09", cat:"natsuki", title:"環境整備",              type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },

  /* ---- 交流 ---- */
  { id:"ko-or", cat:"koryu", title:"オリエンテーション", type:"text", tier:"member", status:"draft", youtube:"", body:"", date:"" },

  /* ---- コンサル ---- */
  { id:"co-or", cat:"consult", title:"オリエンテーション",   type:"text", tier:"free", status:"draft", youtube:"", body:"", date:"" },
  { id:"co-01", cat:"consult", title:"個別コンサル",         type:"text", tier:"free", status:"draft", youtube:"", body:"", date:"" },
  { id:"co-02", cat:"consult", title:"夏希の裁量継承",       type:"text", tier:"free", status:"draft", youtube:"", body:"", date:"" }

  ]
};
