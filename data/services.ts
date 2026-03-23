export interface ServiceFeature {
  icon: string;
  text: string;
}

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  iconName: string;
  tag: string;
  shortDescription: string;
  longDescription: string[];
  features: ServiceFeature[];
  relatedProjectSlugs: string[];
  metaDescription: string;
}

export const services: Service[] = [
  {
    slug: "tetofedes-tetocscere",
    title: "Tetőfedés, tetőcsere",
    shortTitle: "Tetőfedés",
    iconName: "Home",
    tag: "Tetőmunkák",
    shortDescription:
      "Új és régi tetők építése, komplett tetőcsere és tetőfelújítás minden méretben és meredekségben.",
    longDescription: [
      "Teljes tetőcserét és új tetők építését vállaljuk. Cserepet, lemezfedést, bitumenes fedést egyaránt. A munkát a régi fedés és szerkezet bontásával kezdjük, majd új lécezés, alátétfólia és végleges fedés következik. Volt már 620 négyzetméteres, 57 fokos meredekségű tetőnk is, Solymáron.",
      "A munkafolyamat helyszíni felméréssel kezdődik, ahol meghatározzuk a szükséges anyagmennyiséget, a fedési technológiát és az esetleges szerkezeti beavatkozásokat.",
      "Írjon vagy hívjon, egyeztessünk a részletekről.",
    ],
    features: [
      { icon: "Hammer", text: "Teljes bontás és újraépítés" },
      { icon: "Layers", text: "Cserép, lemez és bitumenes fedések" },
      { icon: "Shield", text: "Hő- és vízszigetelés" },
      { icon: "Droplets", text: "Esővíz-elvezetés kialakítása" },
      { icon: "BadgeCheck", text: "Garancia a kivitelezésre" },
      { icon: "ClipboardCheck", text: "Ingyenes felmérés és árajánlat" },
    ],
    relatedProjectSlugs: ["solymari-tetocscere", "csakvari-viztorony"],
    metaDescription:
      "Tetőfedés és tetőcsere Fejér megye, Budapest és az egész ország területén. Ács és Alpin Kft. Cserép, lemez és bitumenes fedések, ingyenes helyszíni felmérés.",
  },
  {
    slug: "tetoszerkezet-epites",
    title: "Tetőszerkezet építés",
    shortTitle: "Tetőszerkezet",
    iconName: "Hammer",
    tag: "Szerkezetépítés",
    shortDescription:
      "Faházak tetőszerkezete, komplett faszerkezet-építés és tartószerkezeti munkák egyedi tervek alapján.",
    longDescription: [
      "Tetőszerkezeteket tervezünk és építünk az alapoktól. Lakóházak, melléképületek, gazdasági épületek. Szarufás és szelemenes rendszereket egyaránt csinálunk, az adott épülethez és a magyar éghajlathoz igazítva.",
      "A faanyagot válogatjuk, a szerkezetet a helyszínen állítjuk össze. Ahol statikus szükséges, bevonunk egyet.",
      "Írjon vagy hívjon, egyeztessünk a részletekről.",
    ],
    features: [
      { icon: "Ruler", text: "Egyedi tervezés és kivitelezés" },
      { icon: "Triangle", text: "Szelemen- és szarufás rendszerek" },
      { icon: "Home", text: "Faházak és melléképületek" },
      { icon: "Package", text: "Előregyártott és helyszíni megoldások" },
      { icon: "Trees", text: "Szakszerű faanyag-válogatás" },
      { icon: "ShieldCheck", text: "Statikai megfelelőség" },
    ],
    relatedProjectSlugs: ["szekesfehervar-szerkezetepites"],
    metaDescription:
      "Tetőszerkezet építés egyedi tervek alapján: lakóépületek, faházak, csarnokok. Ács és Alpin Kft., Gánt. Szarufás és szelemenes rendszerek.",
  },
  {
    slug: "allvanyozas",
    title: "Állványozás",
    shortTitle: "Állványozás",
    iconName: "Construction",
    tag: "Állványok",
    shortDescription:
      "Keretállványok és függesztett állványok kialakítása épületek, hidak és nehezen megközelíthető szerkezetek mellé.",
    longDescription: [
      "Állványokat építünk építkezésekhez, felújításokhoz és karbantartási munkákhoz. Keretállványt és függesztett állványt is telepítünk.",
      "Függesztett állványt ott használunk, ahol alulról kell dolgozni: hidak alsó részén, tornyokon, nehezen elérhető szerkezeteknél. A telepítés és bontás is ránk tartozik.",
      "Írjon vagy hívjon, egyeztessünk a részletekről.",
    ],
    features: [
      { icon: "Grid3x3", text: "Keretállványok felállítása" },
      { icon: "Anchor", text: "Függesztett állványok (hidak, tornyok)" },
      { icon: "ShieldCheck", text: "Munkavédelmi megfelelőség" },
      { icon: "Zap", text: "Gyors telepítés és bontás" },
      { icon: "ArrowUpDown", text: "Egyedi magassági megoldások" },
      { icon: "Clock", text: "Hosszú távú bérleti lehetőség" },
    ],
    relatedProjectSlugs: ["duna-hid-javitas"],
    metaDescription:
      "Állványozás keretállványokkal és függesztett rendszerekkel: épületek, hidak, tornyok. Ács és Alpin Kft., gyors telepítés és bontás.",
  },
  {
    slug: "badogos-munkak",
    title: "Bádogos munkák",
    shortTitle: "Bádogos",
    iconName: "Wrench",
    tag: "Bádogos",
    shortDescription:
      "Lemezfedések, ereszcsatornák, bádogos elemek gyártása és szerelése: cink, réz és festett acél.",
    longDescription: [
      "Bádogos munkákat vállalunk tetőkhöz és homlokzatokhoz. Ereszcsatorna-rendszerek, kéményszegélyek, falszegélyek, gerinclemezek. Dolgozunk horganyzott acéllal, festett acéllal, cinkkel és rézzel is.",
      "Javítást és teljes cserét egyaránt vállalunk. A lemezeket helyszínen hajlítjuk és illesztjük az épület adottságaihoz.",
      "Írjon vagy hívjon, egyeztessünk a részletekről.",
    ],
    features: [
      { icon: "Droplets", text: "Ereszcsatorna rendszerek" },
      { icon: "Layers", text: "Kémény- és falszegélyek" },
      { icon: "Wind", text: "Párazáró lemezfedés" },
      { icon: "Hammer", text: "Horganyzott és festett acél" },
      { icon: "Gem", text: "Réz és cink megoldások" },
      { icon: "Navigation", text: "Csapadékvíz-elvezetés tervezése" },
    ],
    relatedProjectSlugs: ["zamolyi-templomtorony"],
    metaDescription:
      "Bádogos munkák: lemezfedések, ereszcsatornák, kéményszegélyek. Ács és Alpin Kft., cink, réz és acél megoldások Fejér megye és Budapest területén.",
  },
  {
    slug: "ipari-alpinista-munkak",
    title: "Ipari alpinista munkák",
    shortTitle: "Alpinista",
    iconName: "Mountain",
    tag: "Magasban",
    shortDescription:
      "Homlokzatfestés, ablakmosás, falfelújítás és egyéb munkák kötélbiztosítással, ahol az állvány nem megoldás.",
    longDescription: [
      "Ipari alpinista munkát ott vállalunk, ahol az állvány nem fér el, nem éri meg, vagy egyszerűen gyorsabb kötélről dolgozni. Homlokzatfestés, ablakmosás, kisebb javítások magasban.",
      "De dolgozunk mélyben is: kutak tisztítása, szűk aknák. Nagy Péter 2006 óta rendelkezik ipari alpinista vizsgával.",
      "Írjon vagy hívjon, egyeztessünk a részletekről.",
    ],
    features: [
      { icon: "Anchor", text: "Kötélbiztosításos munkavégzés" },
      { icon: "PaintBucket", text: "Homlokzatfestés és -javítás" },
      { icon: "Sparkles", text: "Ablakmosás magasban" },
      { icon: "Radio", text: "Kémény- és toronymunkák" },
      { icon: "Drill", text: "Kúttisztítás (mélységi munka)" },
      { icon: "Award", text: "Ipari alpinista vizsga (2006 óta)" },
    ],
    relatedProjectSlugs: ["csakvari-viztorony", "zamolyi-templomtorony", "duna-hid-javitas"],
    metaDescription:
      "Ipari alpinista munkák kötélbiztosítással: homlokzatfestés, ablakmosás, kéménymunkák, kúttisztítás. Nagy Péter, ipari alpinista vizsga 2006 óta. Ács és Alpin Kft.",
  },
  {
    slug: "kiegeszito-munkak",
    title: "Kiegészítő munkák",
    shortTitle: "Kiegészítő",
    iconName: "Layers",
    tag: "Egyéb",
    shortDescription:
      "Zsaluzás, panelszigetelés, tetőmosás, tetőfestés és kúttisztítás: kiegészítő építőipari munkák.",
    longDescription: [
      "Az ács- és alpinista munkák mellett más építőipari feladatokat is vállalunk. Zsaluzást betonszerkezetekhez, panelszigetelést homlokzatokra, tetőmosást és tetőfestést karbantartásra, kúttisztítást kötéltechnikával.",
      "Ha nem biztosak benne, hogy a munkájukhoz mi kellünk, kérdezzenek. Megmondjuk őszintén.",
      "Írjon vagy hívjon, egyeztessünk a részletekről.",
    ],
    features: [
      { icon: "Construction", text: "Zsaluzási munkák" },
      { icon: "Layers", text: "Panelszigetelés" },
      { icon: "Droplets", text: "Tetőmosás nagynyomású mosóval" },
      { icon: "PaintBucket", text: "Tetőfestés és -karbantartás" },
      { icon: "Drill", text: "Kúttisztítás" },
      { icon: "Settings", text: "Egyedi megoldások igény szerint" },
    ],
    relatedProjectSlugs: [],
    metaDescription:
      "Kiegészítő építési munkák: zsaluzás, panelszigetelés, tetőmosás, tetőfestés, kúttisztítás. Ács és Alpin Kft., Fejér megye és Budapest területén.",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
