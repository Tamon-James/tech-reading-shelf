"use strict";
const data = {
  "companies": [
    {
      "id": "oracle",
      "name": "Oracle",
      "blog": "オラクルエンジニア通信",
      "url": "https://blogs.oracle.com/oracle4engineer/",
      "desc": "SQL・データベース・Java・クラウドの技術解説。",
      "extra": "公式スライド一覧",
      "extraUrl": "https://speakerdeck.com/oracle4engineer"
    },
    {
      "id": "aws",
      "name": "AWS",
      "blog": "AWS Japan公式ブログ",
      "url": "https://aws.amazon.com/jp/blogs/news/",
      "desc": "クラウドの実践ガイドと分散システムの設計。",
      "extra": "Amazon Builders’ Library",
      "extraUrl": "https://aws.amazon.com/jp/builders-library/"
    },
    {
      "id": "google",
      "name": "Google Cloud",
      "blog": "Google Cloud公式ブログ",
      "url": "https://cloud.google.com/blog/ja?hl=ja",
      "desc": "機械学習、SRE、クラウド開発の解説。"
    },
    {
      "id": "microsoft",
      "name": "Microsoft",
      "blog": "Microsoft Base 技術ブログ",
      "url": "https://www.microsoft.com/ja-jp/local/events/azurebase/blog/",
      "desc": "Azureとアプリケーション設計の技術資料。",
      "extra": "Azure Architecture Center",
      "extraUrl": "https://learn.microsoft.com/ja-jp/azure/architecture/patterns/"
    },
    {
      "id": "ly",
      "name": "LINEヤフー",
      "blog": "LINEヤフー Tech Blog",
      "url": "https://techblog.lycorp.co.jp/ja",
      "desc": "大規模サービスでの性能改善や運用の事例。"
    },
    {
      "id": "mercari",
      "name": "メルカリ",
      "blog": "メルカリエンジニアリングブログ",
      "url": "https://engineering.mercari.com/blog/",
      "desc": "プロダクト開発、テスト、信頼性の実例。"
    }
  ],
  "articles": [
    {
      "id": "ly-gift-tracing",
      "company": "ly",
      "category": "性能改善",
      "title": "LINEギフトのAPI高速化",
      "url": "https://techblog.lycorp.co.jp/ja/20251029a",
      "summary": "リクエストの処理を計測し、履歴ごとにRedisやDBを呼ぶ実装が遅さの原因だと特定。まとめて読み書きする方式に変え、95パーセンタイルの応答時間を約200ms（約40%）縮めた事例。",
      "status": "unread",
      "featured": true
    },
    {
      "id": "google-ml-runs",
      "company": "google",
      "category": "機械学習",
      "title": "機械学習の実験を追跡・比較する",
      "url": "https://cloud.google.com/blog/ja/topics/developers-practitioners/track-compare-manage-experiments-vertex-ai-experiments?hl=ja",
      "summary": "学習条件、epochごとの損失、結果ファイルを実行単位で結び付けて比較する。クラウドを使わずに実験を記録する場合にも応用できる。",
      "status": "unread"
    },
    {
      "id": "aws-retries",
      "company": "aws",
      "category": "設計",
      "title": "タイムアウト・再試行・バックオフ",
      "url": "https://aws.amazon.com/jp/builders-library/timeouts-retries-and-backoff-with-jitter/",
      "summary": "応答が来なくても、サーバー側では保存済みかもしれない。再試行で二重登録を起こさない考え方と、再試行の集中を避ける方法を解説。",
      "status": "unread"
    },
    {
      "id": "ms-circuit-breaker",
      "company": "microsoft",
      "category": "設計",
      "title": "サーキットブレーカー",
      "url": "https://learn.microsoft.com/ja-jp/azure/architecture/patterns/circuit-breaker",
      "summary": "失敗が続く外部サービスへの呼び出しを一時停止し、連鎖障害を防ぐ。短時間の失敗に使う再試行との違いが分かる。",
      "status": "unread"
    },
    {
      "id": "mercari-user-journey",
      "company": "mercari",
      "category": "テスト・運用",
      "title": "ユーザー操作をテストして監視対象を見直す",
      "url": "https://engineering.mercari.com/blog/entry/20241204-keeping-user-journey-slos-up-to-date-with-e2e-testing-in-a-microservices-architecture/",
      "summary": "個別APIの稼働だけでなく、ユーザーが一連の操作を完了できるかをテストし、監視の対象に反映する事例。",
      "status": "unread"
    },
    {
      "id": "oracle-optimizer",
      "company": "oracle",
      "category": "データベース",
      "title": "Oracle Optimizer 用語集",
      "url": "https://blogs.oracle.com/oracle4engineer/ja-oracle-optimizer-glossary",
      "summary": "データベースが索引や結合方法を選ぶ仕組みを学ぶ用語集。実行計画とアクセスパスから読むと、遅いSQLを調べる入口になる。",
      "status": "unread"
    }
  ]
};
const el = (tag, text, klass) => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (klass) node.className = klass;
  return node;
};
const link = (text, href, klass) => {
  const a = el("a", text, klass);
  a.href = href;
  return a;
};
const entries = document.querySelector("#entries");
const mode = document.body.dataset.page;
const firms = new Map(data.companies.map(item => [item.id, item]));
const box = (tag, type) => el(tag, null, type);
function article(item) {
  const card = box("article", "card");
  const meta = box("div", "meta");
  meta.append(el("span", firms.get(item.company).name), el("span", item.category, "pill"));
  if (item.featured && mode === "home") meta.append(el("span", "最初の1本", "badge"));
  const title = box("h2");
  title.append(link(item.title, item.url, "title-link"));
  card.append(meta, title, el("p", item.summary), link("公式記事を読む →", item.url, "jump"));
  return card;
}
function company(item) {
  const card = box("article", "card");
  card.append(el("h2", item.name), el("p", item.desc), link(item.blog + " →", item.url, "jump"));
  if (item.extra) card.append(link(item.extra + " →", item.extraUrl, "jump secondary"));
  return card;
}
function empty(title, description, withLink) {
  const block = box("div", "empty");
  block.append(el("h2", title), el("p", description));
  if (withLink) block.append(link("おすすめを見る →", "./index.html", "jump"));
  return block;
}
function render(query = "") {
  if (mode === "companies") {
    entries.replaceChildren(...data.companies.map(company));
    return;
  }
  const normalize = text => text.normalize("NFKC").toLowerCase();
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  const list = data.articles.filter(item => {
    if ((item.status === "archived") !== (mode === "archive")) return false;
    const searchable = normalize([item.title, item.summary, item.category, firms.get(item.company).name].join(" "));
    return terms.every(term => searchable.includes(term));
  });
  if (mode === "home") document.querySelector("#count").textContent = list.length + " 件";
  entries.replaceChildren(...(list.length ? list.map(article) : [mode === "archive"
    ? empty("まだ読了した記事はありません", "読み終えた記事があると、こちらに表示されます。", true)
    : empty("該当する記事がありません", "別のキーワードで試してください。", false)]));
}
render();
if (mode === "home") {
  document.querySelector("#filter").addEventListener("submit", event => event.preventDefault());
  document.querySelector("#query").addEventListener("input", event => render(event.target.value));
}

