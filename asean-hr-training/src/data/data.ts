// src/data/data.ts
import { ArticleProps, ListArticlesProps } from "@/types/articles";
import { DropDownValueData } from "@/types/dropdown";
import { FeatureJob, JobDetailProps, JobDetailTabProps, JobsProps, SelectionProcessProps } from "@/types/job";
import { NewsProps } from "@/types/news";
import { ConsultationServiceProps, TagProps } from "@/types/tag";

export const tagData: TagProps[] = [
  { label: "タイ", number: 0, hrefLink: "#" },
  { label: "マレーシア", number: 288, hrefLink: "#" },
  { label: "ベトナム", number: 396, hrefLink: "#" },
  { label: "語学不問", number: 0, hrefLink: "#" },
  { label: "シニア", number: 0, hrefLink: "#" },
  { label: "未経験", number: 288, hrefLink: "#" },
  { label: "WEB面接", number: 0, hrefLink: "#" },
  { label: "住宅手当", number: 0, hrefLink: "#" },
];

export const selectAreaDropDown: DropDownValueData[] = [
  {
    value: 1,
    text: "ベトナム",
    totalSearch: 113,
  },
  {
    value: 2,
    text: "タイ",
    totalSearch: 113,
  },
  {
    value: 3,
    text: "マレーシア",
    totalSearch: 113,
  },
  {
    value: 4,
    text: "シンガポール",
    totalSearch: 113,
  },
  {
    value: 5,
    text: "インドネシア",
    totalSearch: 113,
  },
];

export const selectJobTypeDropDown: DropDownValueData[] = [
  {
    value: 1,
    text: "営業・販売",
    totalSearch: 0,
  },
  {
    value: 2,
    text: "事務・企画・管理",
    totalSearch: 113,
  },
  {
    value: 3,
    text: "仕入れ・購買・物流",
    totalSearch: 113,
  },
  {
    value: 4,
    text: "生産管理・品質管理",
    totalSearch: 113,
  },
  {
    value: 5,
    text: "事務系専門職",
    totalSearch: 113,
  },
  {
    value: 6,
    text: "技術系専門職",
    totalSearch: 113,
  },
  {
    value: 7,
    text: "IT（ブリッジ・SE・PM・営業）",
    totalSearch: 113,
  },
  {
    value: 8,
    text: "建築・設備・土木・不動産",
    totalSearch: 113,
  },
  {
    value: 9,
    text: "コールセンター・顧客サポート",
    totalSearch: 113,
  },
  {
    value: 10,
    text: "ホテル・旅行・サービス",
    totalSearch: 113,
  },
  {
    value: 11,
    text: "飲食・フード",
    totalSearch: 113,
  },
  {
    value: 12,
    text: "デザイン・クリエイティブ",
    totalSearch: 113,
  },
  {
    value: 13,
    text: "通訳・翻訳",
    totalSearch: 113,
  },
  {
    value: 14,
    text: "日本語教師",
    totalSearch: 113,
  },
  {
    value: 15,
    text: "その他（美容師・医師・教師）",
    totalSearch: 113,
  },
];

export const listJob: JobsProps[] = [
  {
    id: 1,
    title: "オペレーター職　2. SV職",
    description:
      "語学不問！★住宅付き★ 東証プライム上場のトランスコスモスタイ法人でオペレーター・SVを募集！未経験や新卒の方もご応募可\n★住宅付き★オンライン面接可\nエネルギッシュな国際都市タイ・バンコクでのお仕事。初めて",
    salary: "X,XXX USD~",
    tag: [
      { nameTag: "卒業予定", linkTag: "#" },
      { nameTag: "未経験", linkTag: "#" },
      { nameTag: "上場企業", linkTag: "#" },
      { nameTag: "語学不問", linkTag: "#" },
      { nameTag: "WEB面接", linkTag: "#" },
    ],
    dueDate: "2024/04/25 ～ 2024/04/26",
    company: {
      logo: "/assets/images/logo-company-trans.png",
      address: "タイ バンコク",
      building: "transcosmos (Thailand) Co., Ltd.",
    },
    consideration: false,
  },
  {
    id: 2,
    title: "オペレーター職　2. SV職",
    description:
      "語学不問！★住宅付き★ 東証プライム上場のトランスコスモスタイ法人でオペレーター・SVを募集！未経験や新卒の方もご応募可\n★住宅付き★オンライン面接可\nエネルギッシュな国際都市タイ・バンコクでのお仕事。初めて",
    salary: "X,XXX USD~",
    tag: [
      { nameTag: "卒業予定", linkTag: "#" },
      { nameTag: "未経験", linkTag: "#" },
      { nameTag: "上場企業", linkTag: "#" },
      { nameTag: "語学不問", linkTag: "#" },
      { nameTag: "WEB面接", linkTag: "#" },
    ],
    dueDate: "2024/04/25 ～ 2024/04/26",
    company: {
      logo: "/assets/images/logo-company-trans.png",
      address: "タイ バンコク",
      building: "transcosmos (Thailand) Co., Ltd.",
    },
    consideration: false,
  },
  {
    id: 3,
    title: "オペレーター職　2. SV職",
    description:
      "語学不問！★住宅付き★ 東証プライム上場のトランスコスモスタイ法人でオペレーター・SVを募集！未経験や新卒の方もご応募可\n★住宅付き★オンライン面接可\nエネルギッシュな国際都市タイ・バンコクでのお仕事。初めて",
    salary: "X,XXX USD~",
    tag: [
      { nameTag: "卒業予定", linkTag: "#" },
      { nameTag: "未経験", linkTag: "#" },
      { nameTag: "上場企業", linkTag: "#" },
      { nameTag: "語学不問", linkTag: "#" },
      { nameTag: "WEB面接", linkTag: "#" },
    ],
    dueDate: "2024/04/25 ～ 2024/04/26",
    company: {
      logo: "/assets/images/logo-company-trans.png",
      address: "タイ バンコク",
      building: "transcosmos (Thailand) Co., Ltd.",
    },
    consideration: false,
  },
  {
    id: 4,
    title: "オペレーター職　2. SV職",
    description:
      "語学不問！★住宅付き★ 東証プライム上場のトランスコスモスタイ法人でオペレーター・SVを募集！未経験や新卒の方もご応募可\n★住宅付き★オンライン面接可\nエネルギッシュな国際都市タイ・バンコクでのお仕事。初めて",
    salary: "X,XXX USD~",
    tag: [
      { nameTag: "卒業予定", linkTag: "#" },
      { nameTag: "未経験", linkTag: "#" },
      { nameTag: "上場企業", linkTag: "#" },
      { nameTag: "語学不問", linkTag: "#" },
      { nameTag: "WEB面接", linkTag: "#" },
    ],
    dueDate: "2024/04/25 ～ 2024/04/26",
    company: {
      logo: "/assets/images/logo-company-trans.png",
      address: "タイ バンコク",
      building: "transcosmos (Thailand) Co., Ltd.",
    },
    consideration: false,
  },
  {
    id: 5,
    title: "オペレーター職　2. SV職",
    description:
      "語学不問！★住宅付き★ 東証プライム上場のトランスコスモスタイ法人でオペレーター・SVを募集！未経験や新卒の方もご応募可\n★住宅付き★オンライン面接可\nエネルギッシュな国際都市タイ・バンコクでのお仕事。初めて",
    salary: "X,XXX USD~",
    tag: [
      { nameTag: "卒業予定", linkTag: "#" },
      { nameTag: "未経験", linkTag: "#" },
      { nameTag: "上場企業", linkTag: "#" },
      { nameTag: "語学不問", linkTag: "#" },
      { nameTag: "WEB面接", linkTag: "#" },
    ],
    dueDate: "2024/04/25 ～ 2024/04/26",
    company: {
      logo: "/assets/images/logo-company-trans.png",
      address: "タイ バンコク",
      building: "transcosmos (Thailand) Co., Ltd.",
    },
    consideration: false,
  },
  {
    id: 6,
    title: "オペレーター職　2. SV職",
    description:
      "語学不問！★住宅付き★ 東証プライム上場のトランスコスモスタイ法人でオペレーター・SVを募集！未経験や新卒の方もご応募可\n★住宅付き★オンライン面接可\nエネルギッシュな国際都市タイ・バンコクでのお仕事。初めて",
    salary: "X,XXX USD~",
    tag: [
      { nameTag: "卒業予定", linkTag: "#" },
      { nameTag: "未経験", linkTag: "#" },
      { nameTag: "上場企業", linkTag: "#" },
      { nameTag: "語学不問", linkTag: "#" },
      { nameTag: "WEB面接", linkTag: "#" },
    ],
    dueDate: "2024/04/25 ～ 2024/04/26",
    company: {
      logo: "/assets/images/logo-company-trans.png",
      address: "タイ バンコク",
      building: "transcosmos (Thailand) Co., Ltd.",
    },
    consideration: false,
  },
  {
    id: 7,
    title: "オペレーター職　2. SV職",
    description:
      "語学不問！★住宅付き★ 東証プライム上場のトランスコスモスタイ法人でオペレーター・SVを募集！未経験や新卒の方もご応募可\n★住宅付き★オンライン面接可\nエネルギッシュな国際都市タイ・バンコクでのお仕事。初めて",
    salary: "X,XXX USD~",
    tag: [
      { nameTag: "卒業予定", linkTag: "#" },
      { nameTag: "未経験", linkTag: "#" },
      { nameTag: "上場企業", linkTag: "#" },
      { nameTag: "語学不問", linkTag: "#" },
      { nameTag: "WEB面接", linkTag: "#" },
    ],
    dueDate: "2024/04/25 ～ 2024/04/26",
    company: {
      logo: "/assets/images/logo-company-trans.png",
      address: "タイ バンコク",
      building: "transcosmos (Thailand) Co., Ltd.",
    },
    consideration: false,
  },
  {
    id: 8,
    title: "オペレーター職　2. SV職",
    description:
      "語学不問！★住宅付き★ 東証プライム上場のトランスコスモスタイ法人でオペレーター・SVを募集！未経験や新卒の方もご応募可\n★住宅付き★オンライン面接可\nエネルギッシュな国際都市タイ・バンコクでのお仕事。初めて",
    salary: "X,XXX USD~",
    tag: [
      { nameTag: "卒業予定", linkTag: "#" },
      { nameTag: "未経験", linkTag: "#" },
      { nameTag: "上場企業", linkTag: "#" },
      { nameTag: "語学不問", linkTag: "#" },
      { nameTag: "WEB面接", linkTag: "#" },
    ],
    dueDate: "2024/04/25 ～ 2024/04/26",
    company: {
      logo: "/assets/images/logo-company-trans.png",
      address: "タイ バンコク",
      building: "transcosmos (Thailand) Co., Ltd.",
    },
    consideration: false,
  },
  {
    id: 9,
    title: "オペレーター職　2. SV職",
    description:
      "語学不問！★住宅付き★ 東証プライム上場のトランスコスモスタイ法人でオペレーター・SVを募集！未経験や新卒の方もご応募可\n★住宅付き★オンライン面接可\nエネルギッシュな国際都市タイ・バンコクでのお仕事。初めて",
    salary: "X,XXX USD~",
    tag: [
      { nameTag: "卒業予定", linkTag: "#" },
      { nameTag: "未経験", linkTag: "#" },
      { nameTag: "上場企業", linkTag: "#" },
      { nameTag: "語学不問", linkTag: "#" },
      { nameTag: "WEB面接", linkTag: "#" },
    ],
    dueDate: "2024/04/25 ～ 2024/04/26",
    company: {
      logo: "/assets/images/logo-company-trans.png",
      address: "タイ バンコク",
      building: "transcosmos (Thailand) Co., Ltd.",
    },
    consideration: false,
  },
  {
    id: 10,
    title: "オペレーター職　2. SV職",
    description:
      "語学不問！★住宅付き★ 東証プライム上場のトランスコスモスタイ法人でオペレーター・SVを募集！未経験や新卒の方もご応募可\n★住宅付き★オンライン面接可\nエネルギッシュな国際都市タイ・バンコクでのお仕事。初めて",
    salary: "X,XXX USD~",
    tag: [
      { nameTag: "卒業予定", linkTag: "#" },
      { nameTag: "未経験", linkTag: "#" },
      { nameTag: "上場企業", linkTag: "#" },
      { nameTag: "語学不問", linkTag: "#" },
      { nameTag: "WEB面接", linkTag: "#" },
    ],
    dueDate: "2024/04/25 ～ 2024/04/26",
    company: {
      logo: "/assets/images/logo-company-trans.png",
      address: "タイ バンコク",
      building: "transcosmos (Thailand) Co., Ltd.",
    },
    consideration: false,
  },
  {
    id: 11,
    title: "オペレーター職　2. SV職",
    description:
      "語学不問！★住宅付き★ 東証プライム上場のトランスコスモスタイ法人でオペレーター・SVを募集！未経験や新卒の方もご応募可\n★住宅付き★オンライン面接可\nエネルギッシュな国際都市タイ・バンコクでのお仕事。初めて",
    salary: "X,XXX USD~",
    tag: [
      { nameTag: "卒業予定", linkTag: "#" },
      { nameTag: "未経験", linkTag: "#" },
      { nameTag: "上場企業", linkTag: "#" },
      { nameTag: "語学不問", linkTag: "#" },
      { nameTag: "WEB面接", linkTag: "#" },
    ],
    dueDate: "2024/04/25 ～ 2024/04/26",
    company: {
      logo: "/assets/images/logo-company-trans.png",
      address: "タイ バンコク",
      building: "transcosmos (Thailand) Co., Ltd.",
    },
    consideration: false,
  },
];

export const jobDetail: JobDetailProps = {
  id: 1,
  title: "オペレーター職　2. SV職",
  description:
    "語学不問！★住宅付き★ 東証プライム上場のトランスコスモスタイ法人でオペレーター・SVを募集！未経験や新卒の方もご応募可\n★住宅付き★オンライン面接可\nエネルギッシュな国際都市タイ・バンコクでのお仕事。初めて",
  salary: "X,XXX USD~",
  experience: [
    { nameTag: "卒業予定", linkTag: "#" },
    { nameTag: "未経験", linkTag: "#" },
    { nameTag: "上場企業", linkTag: "#" },
    { nameTag: "語学不問", linkTag: "#" },
    { nameTag: "WEB面接", linkTag: "#" },
  ],
  dueDate: "2024/04/25 ～ 2024/04/26",
  country: "タイ バンコク",
  company: {
    name: "Company name",
    des: "Call center business (inbound, outbound), business process outsourcing business, E-commerce business",
    logo: "/assets/images/logo-company-trans.png",
    scale: "3000名（日本人100名）",
    wesite: "http://www.trans-cosmos.co.th/home/",
    address:
      "Exchange Tower, 37th Floor 388 Sukhumvit Rd.,Klongtoey, Bangkok 10110 Thailand(Head Office) 9 Pakin Building 12th Floor, Rachadapisek Rd, Dindaeng, Dindaeng, Bangkok 10400 Thailand (2nd Office)",
    building: "transcosmos (Thailand) Co., Ltd.",
    contact: "お問い合わせはカモメまで",
    representative: "原 浩芳",
    established: "2008年 10月",
  },
};

export const selectionProcessData: SelectionProcessProps[] = [
  {
    id: 1,
    urlImg: "/assets/images/logo-pasona.png",
    description:
      "シンガポールで30年の実績と信頼！就職のご相談はパソナシンガポールへ！Skype面談、パソナグループならではの12カ国40拠点のグロ",
  },
  {
    id: 2,
    urlImg: "/assets/images/logo-pasona.png",
    description:
      "シンガポールで30年の実績と信頼！就職のご相談はパソナシンガポールへ！Skype面談、パソナグループならではの12カ国40拠点のグロ",
  },
  {
    id: 3,
    urlImg: "/assets/images/logo-pasona.png",
    description:
      "シンガポールで30年の実績と信頼！就職のご相談はパソナシンガポールへ！Skype面談、パソナグループならではの12カ国40拠点のグロ",
  },
  {
    id: 4,
    urlImg: "/assets/images/logo-pasona.png",
    description:
      "シンガポールで30年の実績と信頼！就職のご相談はパソナシンガポールへ！Skype面談、パソナグループならではの12カ国40拠点のグロ",
  },
  {
    id: 5,
    urlImg: "/assets/images/logo-pasona.png",
    description:
      "シンガポールで30年の実績と信頼！就職のご相談はパソナシンガポールへ！Skype面談、パソナグループならではの12カ国40拠点のグロ",
  },
  {
    id: 6,
    urlImg: "/assets/images/logo-pasona.png",
    description:
      "シンガポールで30年の実績と信頼！就職のご相談はパソナシンガポールへ！Skype面談、パソナグループならではの12カ国40拠点のグロ",
  },
];

export const listFeatureJobs: FeatureJob[] = [
  {
    id: 1,
    image: "/assets/images/feature-jobs/feature-job-1.png",
    title: "はじめてのアジア・中国転職",
    description: "アジア・中国転職を有利に進めてもらえるよう、採用現場を知る私たちが転職にまつわるコラムをお届けし",
  },
  {
    id: 2,
    image: "/assets/images/feature-jobs/feature-job-1.png",
    title: "アジア転職のための人材紹介会社ガイド",
    description:
      "慣れない海外での転職。皆さんの市場価値や適正をしっかりと把握している人材紹介会社に登録しておくことも作戦の1つです！",
  },
  {
    id: 3,
    image: "/assets/images/feature-jobs/feature-job-1.png",
    title: "海外・アジアで働く人々の就職体験談！連載企画『アジアで働く』",
    description:
      "海外で働きたい気持ちはあるけど、不安で一歩踏み出せない方へ。 一足先に海外転職に成功し、そこで奮闘する先輩方にインタビューをしてきました！ アジア転職成功の秘訣が見つかるかも？",
  },
  {
    id: 4,
    image: "/assets/images/feature-jobs/feature-job-1.png",
    title: "アジアの住宅情報、家探しのコツが分かる！",
    description:
      "海外で働くとなると、まず必要になるのが「住まい」。現在アジアで働いている方々から住宅事情を伺いました。",
  },
  {
    id: 5,
    image: "/assets/images/feature-jobs/feature-job-1.png",
    title: "海外・アジアの就労ビザ情報",
    description: "「新卒」「未経験」でもビザが取れる？どんな条件で就労ビザを取得できるのか各地の情報をまとめてみました",
  },
  {
    id: 6,
    image: "/assets/images/feature-jobs/feature-job-1.png",
    title: "カモメ編集部通信",
    description: "カモメの中の人が、現地の日々のできごとを本音でお伝えします",
  },
];

export const listNews: NewsProps[] = [
  {
    id: 1,
    image: "/assets/images/news/img-new-1.jpeg",
    title: "はじめてのアジア・中国転職",
    description: "アジア・中国転職を有利に進めてもらえるよう、採用現場を知る私たちが転職にまつわるコラムをお届けし",
  },
  {
    id: 2,
    image: "/assets/images/news/img-new-2.jpeg",
    title: "アジア転職のための人材紹介会社ガイド",
    description:
      "慣れない海外での転職。皆さんの市場価値や適正をしっかりと把握している人材紹介会社に登録しておくことも作戦の1つです！",
  },
  {
    id: 3,
    image: "/assets/images/news/img-new-3.jpeg",
    title: "海外・アジアで働く人々の就職体験談！連載企画『アジアで働く』",
    description:
      "海外で働きたい気持ちはあるけど、不安で一歩踏み出せない方へ。 一足先に海外転職に成功し、そこで奮闘する先輩方にインタビューをしてきました！ アジア転職成功の秘訣が見つかるかも？",
  },
  {
    id: 4,
    image: "/assets/images/news/img-new-4.jpeg",
    title: "アジアの住宅情報、家探しのコツが分かる！",
    description:
      "海外で働くとなると、まず必要になるのが「住まい」。現在アジアで働いている方々から住宅事情を伺いました。",
  },
  {
    id: 5,
    image: "/assets/images/news/img-new-5.jpeg",
    title: "海外・アジアの就労ビザ情報",
    description: "「新卒」「未経験」でもビザが取れる？どんな条件で就労ビザを取得できるのか各地の情報をまとめてみました",
  },
  {
    id: 6,
    image: "/assets/images/news/img-new-6.jpeg",
    title: "カモメ編集部通信",
    description: "カモメの中の人が、現地の日々のできごとを本音でお伝えします",
  },
  {
    id: 7,
    image: "/assets/images/news/img-new-4.jpeg",
    title: "アジアの住宅情報、家探しのコツが分かる！",
    description:
      "海外で働くとなると、まず必要になるのが「住まい」。現在アジアで働いている方々から住宅事情を伺いました。",
  },
  {
    id: 8,
    image: "/assets/images/news/img-new-5.jpeg",
    title: "海外・アジアの就労ビザ情報",
    description: "「新卒」「未経験」でもビザが取れる？どんな条件で就労ビザを取得できるのか各地の情報をまとめてみました",
  },
  {
    id: 9,
    image: "/assets/images/news/img-new-6.jpeg",
    title: "カモメ編集部通信",
    description: "カモメの中の人が、現地の日々のできごとを本音でお伝えします",
  },
  {
    id: 10,
    image: "/assets/images/news/img-new-4.jpeg",
    title: "アジアの住宅情報、家探しのコツが分かる！",
    description:
      "海外で働くとなると、まず必要になるのが「住まい」。現在アジアで働いている方々から住宅事情を伺いました。",
  },
  {
    id: 11,
    image: "/assets/images/news/img-new-5.jpeg",
    title: "海外・アジアの就労ビザ情報",
    description: "「新卒」「未経験」でもビザが取れる？どんな条件で就労ビザを取得できるのか各地の情報をまとめてみました",
  },
  {
    id: 12,
    image: "/assets/images/news/img-new-6.jpeg",
    title: "カモメ編集部通信",
    description: "カモメの中の人が、現地の日々のできごとを本音でお伝えします",
  },
  {
    id: 13,
    image: "/assets/images/news/img-new-4.jpeg",
    title: "アジアの住宅情報、家探しのコツが分かる！",
    description:
      "海外で働くとなると、まず必要になるのが「住まい」。現在アジアで働いている方々から住宅事情を伺いました。",
  },
  {
    id: 14,
    image: "/assets/images/news/img-new-5.jpeg",
    title: "海外・アジアの就労ビザ情報",
    description: "「新卒」「未経験」でもビザが取れる？どんな条件で就労ビザを取得できるのか各地の情報をまとめてみました",
  },
  {
    id: 15,
    image: "/assets/images/news/img-new-6.jpeg",
    title: "カモメ編集部通信",
    description: "カモメの中の人が、現地の日々のできごとを本音でお伝えします",
  },
];

export const csData: ConsultationServiceProps[] = [
  { text: "ベトナムでの実際の生活", linkCs: "#" },
  {
    text: "ベトナムで見つかる仕事",
    linkCs: "#",
  },
  {
    text: "ビザの取得や移住の段取り",
    linkCs: "#",
  },
];

export const listArticles: ListArticlesProps[] = [
  {
    id: "overseas-employment-knowhow",
    label: "海外就職ノウハウ",
    itemArticles: [
      {
        id: 1,
        urlImg: "/assets/images/articles/img-article-1.png",
        title: "アジア転職のための人材紹介会社ガイド",
        subTitle: "お役立ちコンテンツ",
        description:
          "皆さんの市場価値や適正をしっかりと把握している人材紹介会社に登録しておくことも作戦の1つです！情報サイトなどに出ていないシークレット求人も紹介してもらえるかもしれませんよ！",
        tag: [{ nameTag: "マレーシア", linkTag: "#" }],
        createAt: new Date("2024-05-16T00:00:00Z"),
      },
      {
        id: 2,
        urlImg: "/assets/images/articles/img-article-2.png",
        title: "STARTEK現場社員インビュー",
        subTitle: "連載企画『アジアで働く』",
        description:
          "カモメアジア転職の求人の中でも特に人気を得ている、マレーシアのBPO企業「STARTEK」。実際にはどのようなお仕事なのでしょうか？　業務のこと、働く",
        tag: [{ nameTag: "マレーシア", linkTag: "#" }],
        createAt: new Date("2024-05-16T00:00:00Z"),
      },
      {
        id: 3,
        urlImg: "/assets/images/articles/img-article-3.png",
        title: "STARTEK現場社員インビュー",
        subTitle: "連載企画『アジアで働く』",
        description:
          "カモメアジア転職の求人の中でも特に人気を得ている、マレーシアのBPO企業「STARTEK」。実際にはどのようなお仕事なのでしょうか？　業務のこと、働く",
        tag: [{ nameTag: "マレーシア", linkTag: "#" }],
        createAt: new Date("2024-05-16T00:00:00Z"),
      },
      {
        id: 4,
        urlImg: "/assets/images/articles/img-article-4.png",
        title: "STARTEK現場社員インビュー",
        subTitle: "連載企画『アジアで働く』",
        description:
          "カモメアジア転職の求人の中でも特に人気を得ている、マレーシアのBPO企業「STARTEK」。実際にはどのようなお仕事なのでしょうか？　業務のこと、働く",
        tag: [{ nameTag: "マレーシア", linkTag: "#" }],
        createAt: new Date("2024-05-16T00:00:00Z"),
      },
      {
        id: 5,
        urlImg: "/assets/images/articles/img-article-5.png",
        title: "STARTEK現場社員インビュー",
        subTitle: "連載企画『アジアで働く』",
        description:
          "カモメアジア転職の求人の中でも特に人気を得ている、マレーシアのBPO企業「STARTEK」。実際にはどのようなお仕事なのでしょうか？　業務のこと、働く",
        tag: [{ nameTag: "マレーシア", linkTag: "#" }],
        createAt: new Date("2024-05-16T00:00:00Z"),
      },
      {
        id: 6,
        urlImg: "/assets/images/articles/img-article-6.png",
        title: "STARTEK現場社員インビュー",
        subTitle: "連載企画『アジアで働く』",
        description:
          "カモメアジア転職の求人の中でも特に人気を得ている、マレーシアのBPO企業「STARTEK」。実際にはどのようなお仕事なのでしょうか？　業務のこと、働く",
        tag: [{ nameTag: "マレーシア", linkTag: "#" }],
        createAt: new Date("2024-05-16T00:00:00Z"),
      },
    ],
    typeData: "Overseas employment know-how",
  },
  {
    id: "overseas-employment-experiences",
    label: "海外就職体験談",
    itemArticles: [
      {
        id: 1,
        urlImg: "/assets/images/articles/img-article-5.png",
        title: "STARTEK現場社員インビュー",
        subTitle: "連載企画『アジアで働く』",
        description:
          "カモメアジア転職の求人の中でも特に人気を得ている、マレーシアのBPO企業「STARTEK」。実際にはどのようなお仕事なのでしょうか？　業務のこと、働く",
        tag: [{ nameTag: "マレーシア", linkTag: "#" }],
        createAt: new Date("2024-05-16T00:00:00Z"),
      },
    ],
    typeData: "Overseas employment experiences",
  },
  {
    id: "life-abroad",
    label: "海外での生活事情",
    itemArticles: [
      {
        id: 1,
        urlImg: "/assets/images/articles/img-article-6.png",
        title: "STARTEK現場社員インビュー",
        subTitle: "連載企画『アジアで働く』",
        description:
          "カモメアジア転職の求人の中でも特に人気を得ている、マレーシアのBPO企業「STARTEK」。実際にはどのようなお仕事なのでしょうか？　業務のこと、働く",
        tag: [{ nameTag: "マレーシア", linkTag: "#" }],
        createAt: new Date("2024-05-16T00:00:00Z"),
      },
    ],
    typeData: "Life abroad",
  },
  {
    id: "local-staff-blog",
    label: "現地スタッフブログ",
    itemArticles: [
      {
        id: 1,
        urlImg: "/assets/images/articles/img-article-2.jpeg",
        title: "STARTEK現場社員インビュー",
        subTitle: "連載企画『アジアで働く』",
        description:
          "カモメアジア転職の求人の中でも特に人気を得ている、マレーシアのBPO企業「STARTEK」。実際にはどのようなお仕事なのでしょうか？　業務のこと、働く",
        tag: [{ nameTag: "マレーシア", linkTag: "#" }],
        createAt: new Date("2024-05-16T00:00:00Z"),
      },
    ],
    typeData: "Local staff blog",
  },
];

export const relatedNews: ArticleProps[] = [
  {
    id: 1,
    urlImg: "/assets/images/articles/img-article-1.png",
    title: "アジア転職のための人材紹介会社ガイド",
    subTitle: "お役立ちコンテンツ",
    description:
      "皆さんの市場価値や適正をしっかりと把握している人材紹介会社に登録しておくことも作戦の1つです！情報サイトなどに出ていないシークレット求人も紹介してもらえるかもしれませんよ！",
    tag: [{ nameTag: "マレーシア", linkTag: "#" }],
    createAt: new Date("2024-05-16T00:00:00Z"),
  },
  {
    id: 2,
    urlImg: "/assets/images/articles/img-article-2.png",
    title: "STARTEK現場社員インビュー",
    subTitle: "連載企画『アジアで働く』",
    description:
      "カモメアジア転職の求人の中でも特に人気を得ている、マレーシアのBPO企業「STARTEK」。実際にはどのようなお仕事なのでしょうか？　業務のこと、働く",
    tag: [{ nameTag: "マレーシア", linkTag: "#" }],
    createAt: new Date("2024-05-16T00:00:00Z"),
  },
  {
    id: 3,
    urlImg: "/assets/images/articles/img-article-3.png",
    title: "STARTEK現場社員インビュー",
    subTitle: "連載企画『アジアで働く』",
    description:
      "カモメアジア転職の求人の中でも特に人気を得ている、マレーシアのBPO企業「STARTEK」。実際にはどのようなお仕事なのでしょうか？　業務のこと、働く",
    tag: [{ nameTag: "マレーシア", linkTag: "#" }],
    createAt: new Date("2024-05-16T00:00:00Z"),
  },
  {
    id: 4,
    urlImg: "/assets/images/articles/img-article-4.png",
    title: "STARTEK現場社員インビュー",
    subTitle: "連載企画『アジアで働く』",
    description:
      "カモメアジア転職の求人の中でも特に人気を得ている、マレーシアのBPO企業「STARTEK」。実際にはどのようなお仕事なのでしょうか？　業務のこと、働く",
    tag: [{ nameTag: "マレーシア", linkTag: "#" }],
    createAt: new Date("2024-05-16T00:00:00Z"),
  },
  {
    id: 5,
    urlImg: "/assets/images/articles/img-article-5.png",
    title: "STARTEK現場社員インビュー",
    subTitle: "連載企画『アジアで働く』",
    description:
      "カモメアジア転職の求人の中でも特に人気を得ている、マレーシアのBPO企業「STARTEK」。実際にはどのようなお仕事なのでしょうか？　業務のこと、働く",
    tag: [{ nameTag: "マレーシア", linkTag: "#" }],
    createAt: new Date("2024-05-16T00:00:00Z"),
  },
  {
    id: 6,
    urlImg: "/assets/images/articles/img-article-6.png",
    title: "STARTEK現場社員インビュー",
    subTitle: "連載企画『アジアで働く』",
    description:
      "カモメアジア転職の求人の中でも特に人気を得ている、マレーシアのBPO企業「STARTEK」。実際にはどのようなお仕事なのでしょうか？　業務のこと、働く",
    tag: [{ nameTag: "マレーシア", linkTag: "#" }],
    createAt: new Date("2024-05-16T00:00:00Z"),
  },
];

export const jobDetailData: JobDetailTabProps[] = [
  {
    id: "job-details",
    label: "求人詳細",
    itemJobDetail:
      "京ソ素91無モ会阜阜っ差両速チ小版平フネヤク歩新ワノ市適おぴ土31友こっリ。約我ゃかす追約ネレ申3本もろちト庭終ねたすげ痢端ねざ心膝治ムマネ変代ぼ能政せ日海コシチ障響イかひ関形ネマケタ績介タハス色慌ケマクレ生辺佳れぱ園完ねくルる覧期かげ利情え。定ゃる能手ラん絶雄ハヒナコ広挑ヒワネヌ点配ぞけ就社かさた外文タ事38記れ学9受許芸企ナユテ久中いフ以科倉徹ー。 子ノ開月ど木景味ょれリ連技ょざぞっ態1件ハオ先右そリラゆ首光みす公横告長ヲム以野ばぱい物調ぴぽべぱ算世シ場手ヘウナツ同雨ルネ送転学ソラエ会確ーお文免偏啓スらる。34予うぎち人発ゅえぴ員彦ラッどこ合海でぐルは員免ノナ奈97読食けち車堂ホキ値来的ヨチ前誤ツシラヌ者動橋アコケ検査うレぴん固金ぴちイぎ念報モソ分鉄ゆみう 京ソ素91無モ会阜阜っ差両速チ小版平フネヤク歩新ワノ市適おぴ土31友こっリ。約我ゃかす追約ネレ申3本もろちト庭終ねたすげ痢端ねざ心膝治ムマネ変代ぼ能政せ日海コシチ障響イかひ関形ネマケタ績介タハス色慌ケマクレ生辺佳れぱ園完ねくルる覧期かげ利情え。定ゃる能手ラん絶雄ハヒナコ広挑ヒワネヌ点配ぞけ就社かさた外文タ事38記れ学9受許芸企ナユテ久中いフ以科倉徹ー。 子ノ開月ど木景味ょれリ連技ょざぞっ態1件ハオ先右そリラゆ首光みす公横告長ヲム以野ばぱい物調ぴぽべぱ算世シ場手ヘウナツ同雨ルネ送転学ソラエ会確ーお文免偏啓スらる。34予うぎち人発ゅえぴ員彦ラッどこ合海でぐルは員免ノナ奈97読食けち車堂ホキ値来的ヨチ前誤ツシラヌ者動橋アコケ検査うレぴん固金ぴちイぎ念報モソ分鉄ゆみう\n京ソ素91無モ会阜阜っ差両速チ小版平フネヤク歩新ワノ市適おぴ土31友こっリ。約我ゃかす追約ネレ申3本もろちト庭終ねたすげ痢端ねざ心膝治ムマネ変代ぼ能政せ日海コシチ障響イかひ関形ネマケタ績介タハス色慌ケマクレ生辺佳れぱ園完ねくルる覧期かげ利情え。定ゃる能手ラん絶雄ハヒナコ広挑ヒワネヌ点配ぞけ就社かさた外文タ事38記れ学9受許芸企ナユテ久中いフ以科倉徹ー。 子ノ開月ど木景味ょれリ連技ょざぞっ態1件ハオ先右そリラゆ首光みす公横告長ヲム以野ばぱい物調ぴぽべぱ算世シ場手ヘウナツ同雨ルネ送転学ソラエ会確ーお文免偏啓スらる。34予うぎち人発ゅえぴ員彦ラッどこ合海でぐルは員免ノナ奈97読食けち車堂ホキ値来的ヨチ前誤ツシラヌ者動橋アコケ検査うレぴん固金ぴちイぎ念報モソ分鉄ゆみう 京ソ素91無モ会阜阜っ差両速チ小版平フネヤク歩新ワノ市適おぴ土31友こっリ。約我ゃかす追約ネレ申3本もろちト庭終ねたすげ痢端ねざ心膝治ムマネ変代ぼ能政せ日海コシチ障響イかひ関形ネマケタ績介タハス色慌ケマクレ生辺佳れぱ園完ねくルる覧期かげ利情え。定ゃる能手ラん絶雄ハヒナコ広挑ヒワネヌ点配ぞけ就社かさた外文タ事38記れ学9受許芸企ナユテ久中いフ以科倉徹ー。 子ノ開月ど木景味ょれリ連技ょざぞっ態1件ハオ先右そリラゆ首光みす公横告長ヲム以野ばぱい物調ぴぽべぱ算世シ場手ヘウナツ同雨ルネ送転学ソラエ会確ーお文免偏啓スらる。34予うぎち人発ゅえぴ員彦ラッどこ合海でぐルは員免ノナ奈97読食けち車堂ホキ値来的ヨチ前誤ツシラヌ者動橋アコケ検査うレぴん固金ぴちイぎ念報モソ分鉄ゆみう\n京ソ素91無モ会阜阜っ差両速チ小版平フネヤク歩新ワノ市適おぴ土31友こっリ。約我ゃかす追約ネレ申3本もろちト庭終ねたすげ痢端ねざ心膝治ムマネ変代ぼ能政せ日海コシチ障響イかひ関形ネマケタ績介タハス色慌ケマクレ生辺佳れぱ園完ねくルる覧期かげ利情え。定ゃる能手ラん絶雄ハヒナコ広挑ヒワネヌ点配ぞけ就社かさた外文タ事38記れ学9受許芸企ナユテ久中いフ以科倉徹ー。 子ノ開月ど木景味ょれリ連技ょざぞっ態1件ハオ先右そリラゆ首光みす公横告長ヲム以野ばぱい物調ぴぽべぱ算世シ場手ヘウナツ同雨ルネ送転学ソラエ会確ーお文免偏啓スらる。34予うぎち人発ゅえぴ員彦ラッどこ合海でぐルは員免ノナ奈97読食けち車堂ホキ値来的ヨチ前誤ツシラヌ者動橋アコケ検査うレぴん固金ぴちイぎ念報モソ分鉄ゆみう 京ソ素91無モ会阜阜っ差両速チ小版平フネヤク歩新ワノ市適おぴ土31友こっリ。約我ゃかす追約ネレ申3本もろちト庭終ねたすげ痢端ねざ心膝治ムマネ変代ぼ能政せ日海コシチ障響イかひ関形ネマケタ績介タハス色慌ケマクレ生辺佳れぱ園完ねくルる覧期かげ利情え。定ゃる能手ラん絶雄ハヒナコ広挑ヒワネヌ点配ぞけ就社かさた外文タ事38記れ学9受許芸企ナユテ久中いフ以科倉徹ー。 子ノ開月ど木景味ょれリ連技ょざぞっ態1件ハオ先右そリラゆ首光みす公横告長ヲム以野ばぱい物調ぴぽべぱ算世シ場手ヘウナツ同雨ルネ送転学ソラエ会確ーお文免偏啓スらる。34予うぎち人発ゅえぴ員彦ラッどこ合海でぐルは員免ノナ奈97読食けち車堂ホキ値来的ヨチ前誤ツシラヌ者動橋アコケ検査うレぴん固金ぴちイぎ念報モソ分鉄ゆみう\n京ソ素91無モ会阜阜っ差両速チ小版平フネヤク歩新ワノ市適おぴ土31友こっリ。約我ゃかす追約ネレ申3本もろちト庭終ねたすげ痢端ねざ心膝治ムマネ変代ぼ能政せ日海コシチ障響イかひ関形ネマケタ績介タハス色慌ケマクレ生辺佳れぱ園完ねくルる覧期かげ利情え。定ゃる能手ラん絶雄ハヒナコ広挑ヒワネヌ点配ぞけ就社かさた外文タ事38記れ学9受許芸企ナユテ久中いフ以科倉徹ー。 子ノ開月ど木景味ょれリ連技ょざぞっ態1件ハオ先右そリラゆ首光みす公横告長ヲム以野ばぱい物調ぴぽべぱ算世シ場手ヘウナツ同雨ルネ送転学ソラエ会確ーお文免偏啓スらる。34予うぎち人発ゅえぴ員彦ラッどこ合海でぐルは員免ノナ奈97読食けち車堂ホキ値来的ヨチ前誤ツシラヌ者動橋アコケ検査うレぴん固金ぴちイぎ念報モソ分鉄ゆみう\n京ソ素91無モ会阜阜っ差両速チ小版平フネヤク歩新ワノ市適おぴ土31友こっリ。約我ゃかす追約ネレ申3本もろちト庭終ねたすげ痢端ねざ心膝治ムマネ変代ぼ能政せ日海コシチ障響イかひ関形ネマケタ績介タハス色慌ケマクレ生辺佳れぱ園完ねくルる覧期かげ利情え。定ゃる能手ラん絶雄ハヒナコ広挑ヒワネヌ点配ぞけ就社かさた外文タ事38記れ学9受許芸企ナユテ久中いフ以科倉徹ー。 子ノ開月ど木景味ょれリ連技ょざぞっ態1件ハオ先右そリラゆ首光みす公横告長ヲム以野ばぱい物調ぴぽべぱ算世シ場手ヘウナツ同雨ルネ送転学ソラエ会確ーお文免偏啓スらる。34予うぎち人発ゅえぴ員彦ラッどこ合海でぐルは員免ノナ奈97読食けち車堂ホキ値来的ヨチ前誤ツシラヌ者動橋アコケ検査うレぴん固金ぴちイぎ念報モソ分鉄ゆみう\n京ソ素91無モ会阜阜っ差両速チ小版平フネヤク歩新ワノ市適おぴ土31友こっリ。約我ゃかす追約ネレ申3本もろちト庭終ねたすげ痢端ねざ心膝治ムマネ変代ぼ能政せ日海コシチ障響イかひ関形ネマケタ績介タハス色慌ケマクレ生辺佳れぱ園完ねくルる覧期かげ利情え。定ゃる能手ラん絶雄ハヒナコ広挑ヒワネヌ点配ぞけ就社かさた外文タ事38記れ学9受許芸企ナユテ久中いフ以科倉徹ー。 子ノ開月ど木景味ょれリ連技ょざぞっ態1件ハオ先右そリラゆ首光みす公横告長ヲム以野ばぱい物調ぴぽべぱ算世シ場手ヘウナツ同雨ルネ送転学ソラエ会確ーお文免偏啓スらる。34予うぎち人発ゅえぴ員彦ラッどこ合海でぐルは員免ノナ奈97読食けち車堂ホキ値来的ヨチ前誤ツシラヌ者動橋アコケ検査うレぴん固金ぴちイぎ念報モソ分鉄ゆみう",
  },
  {
    id: "requirements",
    label: "必須要件",
    itemJobDetail:
      "京ソ素91無モ会阜阜っ差両速チ小版平フネヤク歩新ワノ市適おぴ土31友こっリ。約我ゃかす追約ネレ申3本もろちト庭終ねたすげ痢端ねざ心膝治ムマネ変代ぼ能政せ日海コシチ障響イかひ関形ネマケタ績介タハス色慌ケマクレ生辺佳れぱ園完ねくルる覧期かげ利情え。定ゃる能手ラん絶雄ハヒナコ広挑ヒワネヌ点配ぞけ就社かさた外文タ事38記れ学9受許芸企ナユテ久中いフ以科倉徹ー。 子ノ開月ど木景味ょれリ連技ょざぞっ態1件ハオ先右そリラゆ首光みす公横告長ヲム以野ばぱい物調ぴぽべぱ算世シ場手ヘウナツ同雨ルネ送転学ソラエ会確ーお文免偏啓スらる。34予うぎち人発ゅえぴ員彦ラッどこ合海でぐルは員免ノナ奈97読食けち車堂ホキ値来的ヨチ前誤ツシラヌ者動橋アコケ検査うレぴん固金ぴちイぎ念報モソ分鉄ゆみう 京ソ素91無モ会阜阜っ差両速チ小版平フネヤク歩新ワノ市適おぴ土31友こっリ。約我ゃかす追約ネレ申3本もろちト庭終ねたすげ痢端ねざ心膝治ムマネ変代ぼ能政せ日海コシチ障響イかひ関形ネマケタ績介タハス色慌ケマクレ生辺佳れぱ園完ねくルる覧期かげ利情え。定ゃる能手ラん絶雄ハヒナコ広挑ヒワネヌ点配ぞけ就社かさた外文タ事38記れ学9受許芸企ナユテ久中いフ以科倉徹ー。 子ノ開月ど木景味ょれリ連技ょざぞっ態1件ハオ先右そリラゆ首光みす公横告長ヲム以野ばぱい物調ぴぽべぱ算世シ場手ヘウナツ同雨ルネ送転学ソラエ会確ーお文免偏啓スらる。34予うぎち人発ゅえぴ員彦ラッどこ合海でぐルは員免ノナ奈97読食けち車堂ホキ値来的ヨチ前誤ツシラヌ者動橋アコケ検査うレぴん固金ぴちイぎ念報モソ分鉄ゆみう\n京ソ素91無モ会阜阜っ差両速チ小版平フネヤク歩新ワノ市適おぴ土31友こっリ。約我ゃかす追約ネレ申3本もろちト庭終ねたすげ痢端ねざ心膝治ムマネ変代ぼ能政せ日海コシチ障響イかひ関形ネマケタ績介タハス色慌ケマクレ生辺佳れぱ園完ねくルる覧期かげ利情え。定ゃる能手ラん絶雄ハヒナコ広挑ヒワネヌ点配ぞけ就社かさた外文タ事38記れ学9受許芸企ナユテ久中いフ以科倉徹ー。京ソ素91無モ会阜阜っ差両速チ小版平フネヤク歩新ワノ市適おぴ土31友こっリ。約我ゃかす追約ネレ申3本もろちト庭終ねたすげ痢端ねざ心膝治ムマネ変代ぼ能政せ日海コシチ障響イかひ関形ネマケタ績介タハス色慌ケマクレ生辺佳れぱ園完ねくルる覧期かげ利情え。定ゃる能手ラん絶雄ハヒナコ広挑ヒワネヌ点配ぞけ就社かさた外文タ事38記れ学9受許芸企ナユテ久中いフ以科倉徹ー。京ソ素91無モ会阜阜っ差両速チ小版平フネヤク歩新ワノ市適おぴ土31友こっリ。約我ゃかす追約ネレ申3本もろちト庭終ねたすげ痢端ねざ心膝治ムマネ変代ぼ能政せ日海コシチ障響イかひ関形ネマケタ績介タハス色慌ケマクレ生辺佳れぱ園完ねくルる覧期かげ利情え。定ゃる能手ラん絶雄ハヒナコ広挑ヒワネヌ点配ぞけ就社かさた外文タ事38記れ学9受許芸企ナユテ久中いフ以科倉徹ー。",
  },
  {
    id: "salary-and-benefits",
    label: "給与・待遇",
    itemJobDetail:
      "京ソ素91無モ会阜阜っ差両速チ小版平フネヤク歩新ワノ市適おぴ土31友こっリ。約我ゃかす追約ネレ申3本もろちト庭終ねたすげ痢端ねざ心膝治ムマネ変代ぼ能政せ日海コシチ障響イかひ関形ネマケタ績介タハス色慌ケマクレ生辺佳れぱ園完ねくルる覧期かげ利情え。定ゃる能手ラん絶雄ハヒナコ広挑ヒワネヌ点配ぞけ就社かさた外文タ事38記れ学9受許芸企ナユテ久中いフ以科倉徹ー。 子ノ開月ど木景味ょれリ連技ょざぞっ態1件ハオ先右そリラゆ首光みす公横告長ヲム以野ばぱい物調ぴぽべぱ算世シ場手ヘウナツ同雨ルネ送転学ソラエ会確ーお文免偏啓スらる。34予うぎち人発ゅえぴ員彦ラッどこ合海でぐルは員免ノナ奈97読食けち車堂ホキ値来的ヨチ前誤ツシラヌ者動橋アコケ検査うレぴん固金ぴちイぎ念報モソ分鉄ゆみう 京ソ素91無モ会阜阜っ差両速チ小版平フネヤク歩新ワノ市適おぴ土31友こっリ。約我ゃかす追約ネレ申3本もろちト庭終ねたすげ痢端ねざ心膝治ムマネ変代ぼ能政せ日海コシチ障響イかひ関形ネマケタ",
  },
];
