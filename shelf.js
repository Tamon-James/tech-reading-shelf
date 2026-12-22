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
    },
    {
      "id": "interfactory",
      "name": "インターファクトリー",
      "blog": "公式お知らせ一覧",
      "url": "https://www.interfactory.co.jp/topics_list.html",
      "desc": "EBISUMARTの事例・発表。技術資料は製品の開発者向けサポートへ。",
      "extra": "EBISUMART 開発者向けサポート",
      "extraUrl": "https://support.ebisumart.com/item/APP_OVERVIEW.html"
    },
    {
      "id": "cybozu",
      "name": "サイボウズ",
      "blog": "Cybozu Tech ブログ一覧",
      "url": "https://tech.cybozu.io/blogs/",
      "desc": "Webアプリ開発、品質、運用、開発チームの実践。"
    },
    {
      "id": "dena",
      "name": "DeNA",
      "blog": "DeNA Engineering ブログ",
      "url": "https://engineering.dena.com/blog/",
      "desc": "インフラ、SRE、AIや開発現場の事例。"
    },
    {
      "id": "smarthr",
      "name": "SmartHR",
      "blog": "SmartHR Tech Blog",
      "url": "https://tech.smarthr.jp/",
      "desc": "SaaSの設計、品質、開発チームの学び。"
    },
    {
      "id": "freee",
      "name": "freee",
      "blog": "freee Developers Hub",
      "url": "https://developers.freee.co.jp/",
      "desc": "業務SaaSやプロダクト開発、働き方の技術発信。"
    },
    {
      "id": "hatena",
      "name": "はてな",
      "blog": "Hatena Developer Blog",
      "url": "https://developer.hatenastaff.com/",
      "desc": "Webサービス開発、クラウド運用、開発文化。"
    },
    {
      "id": "cyberagent",
      "name": "サイバーエージェント",
      "blog": "CyberAgent Developers Blog",
      "url": "https://developers.cyberagent.co.jp/blog/",
      "desc": "アプリの開発・運用と研究開発。"
    },
    {
      "id": "sakura",
      "name": "さくらインターネット",
      "blog": "さくらのナレッジ",
      "url": "https://knowledge.sakura.ad.jp/",
      "desc": "インフラ、ネットワーク、クラウドの解説。"
    },
    {
      "id": "gmo",
      "name": "GMOインターネットグループ",
      "blog": "GMO Developers 技術情報",
      "url": "https://developers.gmo.jp/category/technology/",
      "desc": "開発ノウハウ、インフラ、技術イベント。"
    },
    {
      "id": "github",
      "name": "GitHub",
      "blog": "GitHub公式ブログ（日本語）",
      "url": "https://github.blog/jp/",
      "desc": "コードレビュー、共同開発、OSSとツールの話題。"
    },
    {
      "id": "iij",
      "name": "IIJ",
      "blog": "IIJ Engineers Blog",
      "url": "https://eng-blog.iij.ad.jp/",
      "desc": "ネットワーク、Linux、サービス基盤の実践記事。"
    }
  ],
  "articles": [
    {
      "id": "findy-hono-yusukebe",
      "company": "Findy Media",
      "title": "「Honoはあくまでオープンソースプロダクト」開発者でコントリビューターの私が会社員になった理由",
      "url": "https://findy-code.io/media/articles/mychoice-yusukebe",
      "summary": "Honoを個人開発した和田裕介さんがCloudflareに入社した経緯、OSSの独立性を保つ理由、複数の実行環境への対応、開発者体験とコミュニティについて語るインタビュー。",
      "tags": [
        "Webアプリ",
        "Git・チーム開発",
        "入社・学び方",
        "設計・考え方"
      ],
      "level": "入門",
      "kind": "記事",
      "planned": false,
      "status": "archived"
    },
    {
      "id": "meta-introduction-to-databases",
      "company": "Meta / Coursera",
      "title": "Introduction to Databases（データベース入門）",
      "url": "https://www.coursera.org/learn/introduction-to-databases",
      "summary": "データベースの基本と、MySQLでテーブルを作成し、SQLでデータを検索・更新する方法を演習で学ぶ講座。",
      "tags": [
        "DB"
      ],
      "level": "入門",
      "kind": "動画",
      "planned": true,
      "status": "unread"
    },
    {
      "id": "harvard-cs50x-2024-sql",
      "company": "ハーバード大学",
      "title": "CS50x 2024 – Lecture 7 – SQL",
      "url": "https://www.youtube.com/watch?v=1RCMYG8RUSE",
      "summary": "SQLiteを使い、SQLの検索・集計・テーブル結合を実例で学ぶ講義。",
      "tags": [
        "DB"
      ],
      "level": "入門",
      "kind": "動画",
      "planned": true,
      "status": "unread"
    },
    {
      "id": "tsukuba-database-systems-i",
      "company": "筑波大学",
      "title": "データベース概論Ⅰ",
      "url": "https://ocw.tsukuba.ac.jp/course/systeminformation/database-systems-i/",
      "summary": "北川博之先生による日本語の公開講義。リレーショナルモデル、SQL、DB設計、データの格納や問い合わせ処理まで学べる。",
      "tags": [
        "DB"
      ],
      "level": "入門",
      "kind": "動画",
      "planned": true,
      "status": "unread"
    },
    {
      "id": "iij-gmail-backup",
      "company": "iij",
      "title": "いつでも Gmail から脱出できるようにメールをバックアップしておく",
      "url": "https://eng-blog.iij.ad.jp/archives/38324",
      "summary": "自宅にLinuxサーバーが1台ある前提の記事。Gmailのメールを定期的に別のIMAPサーバーへ同期して、Gmailとは別に読めるようにする。削除も同期する設定では、過去の状態を保存するバックアップとは別物。",
      "tags": [
        "テスト・運用"
      ],
      "level": "実践",
      "kind": "記事",
      "planned": false,
      "status": "archived"
    },
    {
      "id": "ly-gift-tracing",
      "company": "ly",
      "category": "性能改善",
      "title": "LINEギフトのAPI高速化",
      "url": "https://techblog.lycorp.co.jp/ja/20251029a",
      "summary": "リクエストの処理を計測し、履歴ごとにRedisやDBを呼ぶ実装が遅さの原因だと特定。まとめて読み書きする方式に変え、95パーセンタイルの応答時間を約200ms（約40%）縮めた事例。",
      "status": "unread",
      "featured": true,
      "tags": [
        "Webアプリ",
        "API",
        "DB",
        "性能改善"
      ],
      "level": "実践",
      "kind": "記事"
    },
    {
      "id": "google-ml-runs",
      "company": "google",
      "category": "機械学習",
      "title": "機械学習の実験を追跡・比較する",
      "url": "https://cloud.google.com/blog/ja/topics/developers-practitioners/track-compare-manage-experiments-vertex-ai-experiments?hl=ja",
      "summary": "学習条件、epochごとの損失、結果ファイルを実行単位で結び付けて比較する。クラウドを使わずに実験を記録する場合にも応用できる。",
      "status": "unread",
      "tags": [
        "機械学習・研究"
      ],
      "level": "実践",
      "kind": "記事"
    },
    {
      "id": "aws-retries",
      "company": "aws",
      "category": "設計",
      "title": "タイムアウト・再試行・バックオフ",
      "url": "https://aws.amazon.com/jp/builders-library/timeouts-retries-and-backoff-with-jitter/",
      "summary": "応答が来なくても、サーバー側では保存済みかもしれない。再試行で二重登録を起こさない考え方と、再試行の集中を避ける方法を解説。",
      "status": "unread",
      "tags": [
        "Webアプリ",
        "API",
        "設計・考え方",
        "テスト・運用"
      ],
      "level": "実践",
      "kind": "記事"
    },
    {
      "id": "ms-circuit-breaker",
      "company": "microsoft",
      "category": "設計",
      "title": "サーキットブレーカー",
      "url": "https://learn.microsoft.com/ja-jp/azure/architecture/patterns/circuit-breaker",
      "summary": "失敗が続く外部サービスへの呼び出しを一時停止し、連鎖障害を防ぐ。短時間の失敗に使う再試行との違いが分かる。",
      "status": "unread",
      "tags": [
        "Webアプリ",
        "API",
        "設計・考え方",
        "テスト・運用"
      ],
      "level": "実践",
      "kind": "記事"
    },
    {
      "id": "mercari-user-journey",
      "company": "mercari",
      "category": "テスト・運用",
      "title": "ユーザー操作をテストして監視対象を見直す",
      "url": "https://engineering.mercari.com/blog/entry/20241204-keeping-user-journey-slos-up-to-date-with-e2e-testing-in-a-microservices-architecture/",
      "summary": "個別APIの稼働だけでなく、ユーザーが一連の操作を完了できるかをテストし、監視の対象に反映する事例。",
      "status": "unread",
      "tags": [
        "Webアプリ",
        "テスト・運用",
        "設計・考え方"
      ],
      "level": "実践",
      "kind": "記事"
    },
    {
      "id": "oracle-optimizer",
      "company": "oracle",
      "category": "データベース",
      "title": "Oracle Optimizer 用語集",
      "url": "https://blogs.oracle.com/oracle4engineer/ja-oracle-optimizer-glossary",
      "summary": "データベースが索引や結合方法を選ぶ仕組みを学ぶ用語集。実行計画とアクセスパスから読むと、遅いSQLを調べる入口になる。",
      "status": "unread",
      "tags": [
        "Webアプリ",
        "DB",
        "性能改善"
      ],
      "level": "実践",
      "kind": "記事"
    },
    {
      "id": "mdn-how-web-works",
      "company": "MDN",
      "title": "ウェブのしくみ",
      "url": "https://developer.mozilla.org/ja/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works",
      "summary": "URLを開いてから表示されるまでに、ブラウザー・DNS・HTTP・サーバーが何をするかを整理します。",
      "tags": [
        "Webアプリ",
        "API",
        "設計・考え方"
      ],
      "level": "入門",
      "kind": "記事",
      "planned": false,
      "status": "unread"
    },
    {
      "id": "postgres-transactions",
      "company": "PostgreSQL 日本語文書",
      "title": "トランザクションの考え方",
      "url": "https://www.postgresql.jp/docs/17/tutorial-transactions.html",
      "summary": "複数の処理を「全部成功か、全部取り消しか」として扱う理由を、銀行振込の例で学びます。",
      "tags": [
        "Webアプリ",
        "DB",
        "設計・考え方"
      ],
      "level": "入門",
      "kind": "記事",
      "planned": false,
      "status": "unread"
    },
    {
      "id": "github-pull-request-basics",
      "company": "github",
      "title": "プルリクエストについて",
      "url": "https://docs.github.com/ja/pull-requests/get-started/about-pull-requests",
      "summary": "コードの変更をどう提案し、レビューを受けて反映するか。最初の貢献の流れを整理できます。",
      "tags": [
        "Git・チーム開発",
        "設計・考え方"
      ],
      "level": "入門",
      "kind": "記事",
      "planned": false,
      "status": "unread"
    },
    {
      "id": "mercari-first-seven-months",
      "company": "mercari",
      "title": "新卒エンジニアが最初の7か月でやったこと",
      "url": "https://engineering.mercari.com/blog/entry/20241204-first-seven-months-new-grads/",
      "summary": "研修や配属後に、新卒エンジニアがどんな順番で学び、仕事に入っていったかを知る体験談です。",
      "tags": [
        "入社・学び方",
        "Git・チーム開発"
      ],
      "level": "入門",
      "kind": "記事",
      "planned": false,
      "status": "unread"
    },
    {
      "id": "mercari-first-step",
      "company": "mercari",
      "title": "エンジニアへの第一歩：既存コードの読み方とレビュー",
      "url": "https://engineering.mercari.com/blog/entry/20250910-c647c9a463/",
      "summary": "動けば十分という状態から、既存コードを読んで変更範囲を決め、レビューで品質を上げる考え方を学んだ体験談です。",
      "tags": [
        "入社・学び方",
        "設計・考え方",
        "Git・チーム開発"
      ],
      "level": "入門",
      "kind": "記事",
      "planned": false,
      "status": "unread"
    },
    {
      "id": "oracle-mlflow",
      "company": "oracle",
      "title": "機械学習：実験条件と成果物をひも付ける",
      "url": "https://docs.oracle.com/ja/cloud/paas/ai-data-platform/aidug/machine-learning.html",
      "summary": "実行ごとの設定値・評価指標・成果物を記録し、あとからどの条件で得た結果かを確認できるようにします。",
      "tags": [
        "機械学習・研究"
      ],
      "level": "実践",
      "kind": "記事",
      "planned": false,
      "status": "unread"
    },
    {
      "id": "oracle-opentelemetry",
      "company": "oracle",
      "title": "実践！OpenTelemetry",
      "url": "https://speakerdeck.com/oracle4engineer/shi-jian-opentelemetry",
      "summary": "ログ・メトリクス・処理経路の記録を使って、Webサービスの失敗や遅延がどこで起きたかを調べる資料です。",
      "tags": [
        "Webアプリ",
        "API",
        "テスト・運用",
        "性能改善"
      ],
      "level": "実践",
      "kind": "記事",
      "planned": false,
      "status": "unread"
    },
    {
      "id": "oracle-secure-web-api",
      "company": "oracle",
      "title": "セキュアなWeb APIの作り方",
      "url": "https://youtu.be/p3VmoPKrBNs",
      "summary": "Keycloakで利用者と権限を管理し、cert-managerでHTTPS証明書の管理を自動化する入門動画です。",
      "tags": [
        "Webアプリ",
        "セキュリティ",
        "API"
      ],
      "level": "入門",
      "kind": "動画",
      "planned": true,
      "status": "unread"
    },
    {
      "id": "book-gizensha",
      "company": "書籍",
      "title": "偽善者 50歳の節目に、50人が語る“本当”の前澤友作",
      "url": "https://www.amazon.co.jp/dp/B0G48JZDHF",
      "summary": "前澤友作を、本人の周囲にいた人々の証言から見る本。",
      "tags": [
        "書籍・教養"
      ],
      "level": "",
      "kind": "本",
      "planned": true,
      "status": "unread"
    },
    {
      "id": "book-musk-1",
      "company": "書籍",
      "title": "イーロン・マスク 上",
      "url": "https://www.amazon.co.jp/dp/B0C5QMW1JY",
      "summary": "ウォルター・アイザックソンによるイーロン・マスクの評伝・上巻。",
      "tags": [
        "書籍・教養"
      ],
      "level": "",
      "kind": "本",
      "planned": true,
      "status": "unread"
    },
    {
      "id": "book-musk-2",
      "company": "書籍",
      "title": "イーロン・マスク 下",
      "url": "https://www.amazon.co.jp/dp/B0C5QMX279",
      "summary": "ウォルター・アイザックソンによるイーロン・マスクの評伝・下巻。",
      "tags": [
        "書籍・教養"
      ],
      "level": "",
      "kind": "本",
      "planned": true,
      "status": "unread"
    },
    {
      "id": "book-riemann",
      "company": "書籍",
      "title": "リーマンの牢獄",
      "url": "https://www.amazon.co.jp/dp/B0D3KT9TCP",
      "summary": "齋藤栄功・阿部重夫による、リーマン・ブラザーズをめぐるノンフィクション。",
      "tags": [
        "書籍・教養"
      ],
      "level": "",
      "kind": "本",
      "planned": true,
      "status": "unread"
    }
  ]
};
const el = (name, text) => {
  const node = document.createElement(name);
  if (text) node.textContent = text;
  return node;
};
const link = (text, url) => {
  const a = el("a",text);
  a.href = url;
  return a;
};
const main = document.querySelector("main");
const panel = document.querySelector("#entries");
const page = document.body.dataset.page;
const companies = new Map(data.companies.map(company => [company.id,company]));
const areas = ["Webアプリ","DB","セキュリティ","API","性能改善","設計・考え方","テスト・運用","Git・チーム開発","入社・学び方","機械学習・研究","書籍・教養"];
const normalize = text => text.normalize("NFKC").toLowerCase();
const controls = document.querySelector("#filter") || el("form");
if(!controls.id) {
  controls.id = "filter";
  controls.setAttribute("role","search");
  main.insertBefore(controls,panel);
}
controls.replaceChildren();
const field = (label,node) => {
  const wrap = el("label");
  wrap.append(el("span",label),node);
  controls.append(wrap);
  return node;
};
const input = el("input");
input.type = "search";
input.id = "query";
input.placeholder = page === "companies" ? "例：インターファクトリー" : "例：SQL、Oracle";
field("キーワード",input);
function select(id,label,options){
  const node = el("select");
  node.id = id;
  for(const [value,name] of options){
    const option = el("option",name);
    option.value = value;
    node.append(option);
  }
  return field(label,node);
}
const area = page === "companies" ? null : select("area","分野",[["","すべて"],...areas.map(a=>[a,a])]);
const level = page === "companies" ? null : select("level","難易度",[["","すべて"],["入門","入門"],["実践","実践"]]);
const type = page === "companies" ? null : select("kind","種類",[["","すべて"],["記事","記事"],["動画","動画"],["本","本"]]);
const count = el("span");
count.id = "count";
count.setAttribute("role","status");
controls.append(count);
function article(item){
  const row=el("article");
  const heading=el("h3");
  heading.append(link(item.title,item.url));
  const meta=el("p",[companies.get(item.company)?.name || item.company,item.kind,item.level,...item.tags].filter(Boolean).join(" / "));
  meta.className="meta";
  row.append(heading,meta,el("p",item.summary));
  return row;
}
function company(item){
  const row=el("article");
  const title=el("h3",item.name);
  const links=el("p");
  links.append(link(item.blog,item.url));
  if(item.extra) links.append(document.createTextNode(" / "),link(item.extra,item.extraUrl));
  row.append(title,links,el("p",item.desc));
  return row;
}
function group(title,items){
  if(!items.length) return;
  const section=el("section");
  section.append(el("h2",title),...items.map(article));
  panel.append(section);
}
function render(){
  const terms=normalize(input.value || "").trim().split(/\s+/).filter(Boolean);
  const matches = values => terms.every(term => normalize(values.join(" ")).includes(term));
  panel.replaceChildren();
  if(page === "companies"){
    const list=data.companies.filter(i=>matches([i.name,i.blog,i.extra || "",i.desc]));
    count.textContent=list.length+" 社";
    if(list.length) panel.append(...list.map(company));
    else panel.append(el("p","該当する企業がありません。"));
    return;
  }
  const list=data.articles.filter(i=>(page === "archive" ? i.status === "archived" : i.status !== "archived") &&
    (!area.value || i.tags.includes(area.value)) && (!level.value || i.level === level.value) &&
    (!type.value || i.kind === type.value) && matches([i.title,i.summary,companies.get(i.company)?.name || i.company,...i.tags]));
  count.textContent=list.length+" 件";
  if(!list.length){
    panel.append(el("p",page === "archive"&&!terms.length&&!area.value&&!level.value&&!type.value ? "まだ読了・視聴済みの項目はありません。" : "該当する項目がありません。"));
    return;
  }
  if(page === "archive"){
    group("読了・視聴済み",list);
  }else{
    group("読む・見る予定",list.filter(i=>i.planned));
    group("おすすめ",list.filter(i=>!i.planned));
  }
}
controls.addEventListener("submit",event=>event.preventDefault());
controls.addEventListener("input",render);
controls.addEventListener("change",render);
render();
