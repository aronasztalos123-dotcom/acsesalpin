export interface Project {
  slug: string;
  title: string;
  location: string;
  area?: string;
  tag: string;
  description: string;
  iconName: string;
  accentColor: string;
}

export const projects: Project[] = [
  {
    slug: "solymari-tetocscere",
    title: "Solymári tetőcsere",
    location: "Solymár",
    area: "620 m²",
    tag: "Tetőcsere",
    description:
      "Teljes tetőcsere 620 négyzetméteres, 57 fokos meredekségű tetőn. Komplex lebontás, új szerkezet és fedés.",
    iconName: "Home",
    accentColor: "#d97706",
  },
  {
    slug: "szekesfehervar-szerkezetepites",
    title: "Székesfehérvári szerkezetépítés",
    location: "Székesfehérvár",
    tag: "Tetőszerkezet",
    description:
      "Komplex tetőszerkezet kivitelezése ipari épületen, egyedi tervek alapján.",
    iconName: "Building2",
    accentColor: "#64748b",
  },
  {
    slug: "duna-hid-javitas",
    title: "Duna-híd javítás",
    location: "Duna-part",
    tag: "Ipari alpinista",
    description:
      "Függesztett állvánnyal végzett felújítás a híd alsó részén, kötélbiztosítással.",
    iconName: "Droplets",
    accentColor: "#3b82f6",
  },
  {
    slug: "zamolyi-templomtorony",
    title: "Zámolyi templomtorony",
    location: "Zámoly",
    tag: "Bádogos",
    description:
      "Vihar utáni sürgősségi lemezborítás-felújítás a templomtornyon, alpinista módszerrel.",
    iconName: "Church",
    accentColor: "#10b981",
  },
  {
    slug: "csakvari-viztorony",
    title: "Csákvári víztorony",
    location: "Csákvár",
    tag: "Tetőcsere",
    description:
      "Víztorony tetőszerkezetének és héjazatának teljes cseréje, magasban végzett munkálatokkal.",
    iconName: "Droplet",
    accentColor: "#a855f7",
  },
  {
    slug: "verteserdő-zrt-megbizas",
    title: "Vérteserdő Zrt. megbízás",
    location: "Vértes",
    tag: "Kivitelezés",
    description:
      "Műszaki kivitelezési megbízás 2023-ban, nettó 6,69 M Ft értékben. Komplex erdőgazdálkodási létesítmény munkálatai.",
    iconName: "Trees",
    accentColor: "#16a34a",
  },
];
