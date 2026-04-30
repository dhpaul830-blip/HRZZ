/*
 * Han River Partners — Portfolio Data
 * Design: "The Manuscript" — plain text, no decoration
 * 20 companies, alphabetical order
 */

export interface Founder {
  name: string;
  url: string | null;
}

export interface Company {
  name: string;
  website: string | null;
  founders: Founder[];
}

export const portfolio: Company[] = [
  {
    name: "Aitrics",
    website: "https://aitrics.com",
    founders: [
      { name: "Kwang Joon Kim", url: "https://kr.linkedin.com/in/kwang-joon-kim-5b93618a" },
    ],
  },
  {
    name: "Aven",
    website: "https://aven.com",
    founders: [
      { name: "Sadi Khan", url: "https://x.com/SadiSKhan" },
    ],
  },
  {
    name: "Contxts.io",
    website: "https://contxts.ai",
    founders: [
      { name: "Daniel Min-Soo Kim", url: "https://github.com/Minsu-Daniel-Kim" },
    ],
  },
  {
    name: "Daisybell",
    website: null,
    founders: [
      { name: "James Liu", url: "https://www.linkedin.com/in/james-liu-65476/" },
    ],
  },
  {
    name: "DNK",
    website: "https://dnk.co",
    founders: [
      { name: "Matthew Shampine", url: "https://x.com/mjshampine_" },
      { name: "Insong Kim", url: "https://kr.linkedin.com/in/in-song-kim" },
    ],
  },
  {
    name: "DSRV",
    website: "https://dsrv.com",
    founders: [
      { name: "Jiyun Kim", url: "https://x.com/dsrvlabs_jiyun" },
    ],
  },
  {
    name: "Earli",
    website: "https://earli.com",
    founders: [
      { name: "Cyriac Roeding", url: "https://x.com/cyriac1" },
      { name: "David Suhy", url: "https://x.com/davidsuhy" },
    ],
  },
  {
    name: "Flex",
    website: "https://flex.team",
    founders: [
      { name: "Haenam Chang", url: "https://www.linkedin.com/in/haenam-justin-chang-b27b3049" },
    ],
  },
  {
    name: "FuriosaAI",
    website: "https://furiosa.ai",
    founders: [
      { name: "June Paik", url: "https://www.linkedin.com/in/june-paik-5846b2a" },
    ],
  },
  {
    name: "Gcore",
    website: "https://gcore.com",
    founders: [
      { name: "Andre Reitenbach", url: "https://www.linkedin.com/in/andre-reitenbach-92a49020/" },
    ],
  },
  {
    name: "ImpriMed",
    website: "https://imprimedicine.com",
    founders: [
      { name: "Sungwon Lim", url: "https://www.linkedin.com/in/sungwon-lim" },
      { name: "Jamin Koo", url: "https://www.linkedin.com/in/jaminkoo" },
    ],
  },
  {
    name: "LaundryGo",
    website: "https://laundrygo.com",
    founders: [
      { name: "Sung-woo Cho", url: "https://www.facebook.com/sungwoo.jo2/" },
    ],
  },
  {
    name: "Makestar",
    website: "https://makestar.com",
    founders: [
      { name: "Jay Kim", url: "https://kr.linkedin.com/in/makestar" },
    ],
  },
  {
    name: "Moloco",
    website: "https://moloco.com",
    founders: [
      { name: "Ikkjin Ahn", url: "https://www.linkedin.com/in/ikkjin-ahn-a090937" },
    ],
  },
  {
    name: "Nirvanana",
    website: "https://nirvanana.com",
    founders: [
      { name: "NamSeok Kim", url: "https://x.com/diablothefun" },
    ],
  },
  {
    name: "Picky",
    website: "https://gopicky.com",
    founders: [
      { name: "Jihong Lee", url: "https://x.com/randomlivez" },
    ],
  },
  {
    name: "Realry",
    website: "https://realry.com",
    founders: [
      { name: "Sung Joon Ahn", url: "https://kr.linkedin.com/in/superjohn77" },
    ],
  },
  {
    name: "Tappytoon",
    website: "https://tappytoon.com",
    founders: [
      { name: "Sun Bang", url: "https://www.linkedin.com/in/sunbang" },
      { name: "Ernest Woo", url: "https://x.com/clumproll" },
    ],
  },
  {
    name: "TwelveLabs",
    website: "https://twelvelabs.io",
    founders: [
      { name: "Jae Lee", url: "https://x.com/_jae_lee" },
      { name: "Aiden Lee", url: "https://www.linkedin.com/in/aidensjlee" },
      { name: "Yoon Kim", url: "https://www.linkedin.com/in/kimyoon/" },
    ],
  },
  {
    name: "Wisely",
    website: "https://shop.wisely.store",
    founders: [
      { name: "Dongwook Kim", url: "https://kr.linkedin.com/in/dongwook-kim-50a6ab114" },
      { name: "Yongpyo Jeon", url: "https://kr.linkedin.com/in/youngpyo-jeon-90a386117" },
    ],
  },
];

// The 4 companies that have investment memos (shown in Investments section)
export const recentInvestmentNames: string[] = ["Wisely", "Aitrics", "Earli", "Moloco"];

// The 2 perspective essays shown in the Perspective section
export const perspectiveEntries = [
  {
    slug: "the-asymmetry",
    title: "The Asymmetry",
    subtitle: "On Pattern Recognition, Constraint, and the Trained Eye",
  },
  {
    slug: "the-intersection",
    title: "The Intersection",
    subtitle: "What the Han River Taught Us About Building Across Borders",
  },
];
