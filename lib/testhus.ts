// Ett färdigt hushåll för användartesterna (/testhus): onboardingen klar, rum,
// tio åtgärder med blandad insats, alla tre prioriteter, uppskattad kostnad och några följdfrågor (inga förslag — allt ligger i
// Plan), två åtgärder som just blivit klara, tre återkommande sysslor (varje
// månad, var tredje månad, varje år) och elva års historik i Tidslinjen —
// åtgärder med kostnad, firma, garanti och kvitton, och händelser — så att
// sökningen på rum, år och firma och "Lagt på huset i år" har något att visa.
// Datumen räknas från idag och innevarande år, så att "När?"-datumen alltid
// ligger inom Kalenders fyra veckor och garantierna löper även ett senare år.
//
// Soptunnan finns medvetet inte med — testpersonen skapar den själv.
import { nyPerson, type HemData } from "./hemStore";
import { idag, plusDagar } from "./kalender";
import type { Atgard, Rum, RumsTyp, Tidslinjepost, TidslinjepostAtgard, Vaning } from "./types";

// Egna rum-id:n: fixturens rumsfakta slås upp på id ("badrum"), och de ska inte synas här.
const RUM: [string, string, RumsTyp, Vaning][] = [
  ["testhus-hall", "Hall", "hall", "entreplan"],
  ["testhus-vardagsrum", "Vardagsrum", "vardagsrum", "entreplan"],
  ["testhus-kok", "Kök", "kok", "entreplan"],
  ["testhus-badrum", "Badrum", "badrum", "entreplan"],
  ["testhus-sovrum", "Sovrum", "sovrum", "overvaning"],
  ["testhus-tvattstuga", "Tvättstuga", "annat", "kallare"],
  ["testhus-tak", "Tak", "utomhus", "utomhus"],
  ["testhus-fasad", "Fasad", "utomhus", "utomhus"],
  ["testhus-tradgard", "Trädgård", "utomhus", "utomhus"],
];

type AtgardsIndata = Omit<Atgard, "forarbetslista" | "avsandare"> &
  Partial<Pick<Atgard, "forarbetslista" | "avsandare">>;

export function skapaTesthus(namn: string, med: string): HemData {
  const du = nyPerson(namn, 0);
  const partner = nyPerson(med, 1);
  const nu = idag();
  const dagarSedan = (n: number) => plusDagar(nu, -n);
  const ar = Number(nu.slice(0, 4));
  // QA-R17-09: posterna "i år" ligger alltid i innevarande år, hur tidigt på året det än är.
  // senast(n): n dagar sedan, men inte före 1 januari. delAvAret(0.4): 40 % in i året hittills.
  const nyarsdagen = `${ar}-01-01`;
  const dagarIAr = Math.round((Date.parse(nu) - Date.parse(nyarsdagen)) / 86_400_000);
  const senast = (n: number) => dagarSedan(Math.min(n, dagarIAr));
  const delAvAret = (andel: number) => plusDagar(nyarsdagen, Math.floor(dagarIAr * andel));
  const atgard = (a: AtgardsIndata): Atgard => ({
    forarbetslista: [],
    avsandare: { typ: "person", personId: du.id },
    ...a,
  });

  const rum: Rum[] = RUM.map(([id, rumNamn, typ, vaning]) => ({
    id,
    husId: "hus",
    namn: rumNamn,
    typ,
    vaning,
    grupp: vaning === "utomhus" ? "huskropp" : "inne",
  }));

  const atgarder: Atgard[] = [
    atgard({
      id: "testhus-brandvarnare",
      rubrik: "Byta batteri i brandvarnaren",
      motivering: "Batteriet håller på att ta slut.",
      rumId: "testhus-hall",
      prioritet: "Prio 1",
      insats: "Liten insats",
      tidsuppskattning: "10 min",
      uppskattadKostnad: { min: 50, max: 150 },
      tilldeladePersonIds: [du.id],
      tillstand: "bekraftad",
      skapadDatum: dagarSedan(3),
      narDatum: plusDagar(nu, 2),
    }),
    atgard({
      id: "testhus-kran",
      rubrik: "Kranen i badrummet droppar",
      motivering: "En droppande kran är en läcka — vattnet kan ge fuktskador i skåpet under.",
      rumId: "testhus-badrum",
      prioritet: "Prio 1",
      insats: "Liten insats",
      tidsuppskattning: "20 min",
      uppskattadKostnad: { min: 50, max: 300 },
      foljdfraga: "Droppar det hela tiden eller bara ibland?",
      forarbetslista: ["Stäng av vattnet under handfatet", "Köp en ny packning"],
      tilldeladePersonIds: [partner.id],
      tillstand: "bekraftad",
      skapadDatum: dagarSedan(6),
      narDatum: plusDagar(nu, 5),
    }),
    atgard({
      id: "testhus-hangrannor",
      rubrik: "Rensa hängrännorna",
      motivering: "Löv i rännorna gör att vattnet rinner över och längs fasaden innan vintern.",
      rumId: "testhus-tak",
      prioritet: "Prio 1",
      insats: "Medel insats",
      tidsuppskattning: "2 timmar",
      uppskattadKostnad: { min: 0, max: 200 },
      tilldeladePersonIds: [du.id, partner.id],
      tillstand: "bekraftad",
      skapadDatum: dagarSedan(10),
      narDatum: plusDagar(nu, 9),
    }),
    atgard({
      id: "testhus-utekran",
      rubrik: "Tömma utekranen före frosten",
      motivering: "Vatten som fryser i ledningen kan spräcka den inne i väggen.",
      rumId: "testhus-fasad",
      prioritet: "Prio 1",
      insats: "Liten insats",
      tidsuppskattning: "15 min",
      uppskattadKostnad: { min: 0, max: 0 },
      tilldeladePersonIds: [],
      avsandare: { typ: "person", personId: partner.id },
      tillstand: "bekraftad",
      skapadDatum: dagarSedan(1),
    }),
    atgard({
      id: "testhus-tvattmaskin",
      rubrik: "Byta tilloppsslang till tvättmaskinen",
      motivering: "Gamla slangar kan spricka och ge vattenskador.",
      rumId: "testhus-tvattstuga",
      prioritet: "Prio 2",
      insats: "Liten insats",
      tidsuppskattning: "30 min",
      uppskattadKostnad: { min: 200, max: 500 },
      foljdfraga: "Hur gammal är slangen ungefär?",
      tilldeladePersonIds: [],
      tillstand: "bekraftad",
      skapadDatum: dagarSedan(14),
    }),
    atgard({
      id: "testhus-koksflakt",
      rubrik: "Serva köksfläkten",
      motivering: "Filtren är igensatta och fläkten drar sämre.",
      rumId: "testhus-kok",
      prioritet: "Prio 2",
      insats: "Medel insats",
      tidsuppskattning: "2–3 timmar",
      uppskattadKostnad: { min: 300, max: 800 },
      forarbetslista: ["Stäng av strömmen till fläkten", "Ta ner och blötlägg fettfiltren", "Beställ nytt kolfilter"],
      tilldeladePersonIds: [partner.id],
      tillstand: "bekraftad",
      skapadDatum: dagarSedan(20),
      narDatum: plusDagar(nu, 16),
    }),
    atgard({
      id: "testhus-ventilation",
      rubrik: "Byta filter i ventilationen",
      motivering: "Filtret byts ungefär en gång om året, och det var länge sedan sist.",
      rumId: "testhus-tvattstuga",
      prioritet: "Prio 2",
      insats: "Liten insats",
      tidsuppskattning: "45 min",
      uppskattadKostnad: { min: 500, max: 1500 },
      foljdfraga: "När byttes filtret senast?",
      tilldeladePersonIds: [],
      tillstand: "bekraftad",
      skapadDatum: dagarSedan(30),
    }),
    atgard({
      id: "testhus-dorr",
      rubrik: "Dörren till sovrummet gnisslar",
      motivering: "Inget som blir värre av att vänta, men gångjärnen behöver lite olja.",
      rumId: "testhus-sovrum",
      prioritet: "Prio 3",
      insats: "Liten insats",
      tidsuppskattning: "10 min",
      uppskattadKostnad: { min: 0, max: 100 },
      foljdfraga: "Går dörren att stänga ordentligt?",
      tilldeladePersonIds: [],
      avsandare: { typ: "person", personId: partner.id },
      tillstand: "bekraftad",
      skapadDatum: dagarSedan(2),
    }),
    atgard({
      id: "testhus-staket",
      rubrik: "Måla om staketet",
      motivering: "Färgen flagnar, och träet håller längre om det målas.",
      rumId: "testhus-tradgard",
      prioritet: "Prio 3",
      insats: "Stor insats",
      tidsuppskattning: "2 dagar",
      uppskattadKostnad: { min: 1500, max: 4000 },
      foljdfraga: "Har träet börjat bli mjukt någonstans?",
      tilldeladePersonIds: [],
      tillstand: "bekraftad",
      skapadDatum: dagarSedan(40),
    }),
    atgard({
      id: "testhus-vardagsrum",
      rubrik: "Tapetsera om vardagsrummet",
      motivering: "Ett önskemål, inget som skadar huset.",
      rumId: "testhus-vardagsrum",
      prioritet: "Prio 3",
      insats: "Stor insats",
      tidsuppskattning: "1 helg",
      uppskattadKostnad: { min: 3000, max: 8000 },
      tilldeladePersonIds: [du.id],
      tillstand: "bekraftad",
      skapadDatum: dagarSedan(45),
    }),
    // Just klara — med poster i Tidslinjen från Markera klar (kalla "uppgift").
    atgard({
      id: "testhus-duschpackning",
      rubrik: "Byta packning i duschblandaren",
      motivering: "Blandaren droppade efter avstängning.",
      rumId: "testhus-badrum",
      prioritet: "Prio 1",
      insats: "Liten insats",
      tidsuppskattning: "30 min",
      uppskattadKostnad: { min: 100, max: 300 },
      tilldeladePersonIds: [du.id],
      tillstand: "klar",
      skapadDatum: dagarSedan(12),
      klarDatum: senast(3),
    }),
    atgard({
      id: "testhus-altanolja",
      rubrik: "Olja altanen",
      motivering: "Träet håller längre med olja före vintern.",
      rumId: "testhus-tradgard",
      prioritet: "Prio 2",
      insats: "Medel insats",
      tidsuppskattning: "3 timmar",
      uppskattadKostnad: { min: 400, max: 900 },
      tilldeladePersonIds: [partner.id],
      tillstand: "klar",
      skapadDatum: dagarSedan(25),
      klarDatum: senast(8),
    }),
  ];

  // Tidslinjens historik. arSedan(3, "05-18") = 18 maj för tre år sedan.
  const arSedan = (n: number, manadDag: string) => `${ar - n}-${manadDag}`;
  const garantiTill = (n: number) => String(ar + n);
  const post = (
    p: Pick<TidslinjepostAtgard, "id" | "datum" | "rumId" | "rubrik" | "kostnad"> &
      Partial<TidslinjepostAtgard>,
  ): TidslinjepostAtgard => ({
    typ: "atgard",
    leverantor: null,
    garantidatum: null,
    kvitto: false,
    foton: 0,
    utforarePersonId: null,
    kalla: "manuell",
    ...p,
  });
  const handelse = (id: string, datum: string, rumId: string, rubrik: string, noteradAvPersonId: string): Tidslinjepost => ({
    typ: "handelse",
    id,
    datum,
    rumId,
    rubrik,
    noteradAvPersonId,
  });

  const tidslinjeposter: Tidslinjepost[] = [
    // I år
    post({
      id: "testhus-tp-duschpackning",
      datum: senast(3),
      rumId: "testhus-badrum",
      rubrik: "Byta packning i duschblandaren",
      kostnad: 180,
      kvitto: true,
      dokument: ["Kvitto Bauhaus packningssats.pdf"],
      utforarePersonId: du.id,
      kalla: "uppgift",
      atgardId: "testhus-duschpackning",
    }),
    post({
      id: "testhus-tp-altanolja",
      datum: senast(8),
      rumId: "testhus-tradgard",
      rubrik: "Olja altanen",
      kostnad: 650,
      utforarePersonId: partner.id,
      kalla: "uppgift",
      atgardId: "testhus-altanolja",
    }),
    handelse("testhus-tp-fukt", delAvAret(0.8), "testhus-tvattstuga", "Fuktfläcken i källaren mätt — väggen är torr", du.id),
    post({
      id: "testhus-tp-diskmaskin",
      datum: delAvAret(0.45),
      rumId: "testhus-kok",
      rubrik: "Ny diskmaskin",
      kostnad: 5400,
      leverantor: "Elgiganten",
      garantidatum: garantiTill(2),
      kvitto: true,
      dokument: ["Kvitto Elgiganten diskmaskin.pdf"],
    }),
    post({
      id: "testhus-tp-sotning",
      datum: delAvAret(0.2),
      rumId: "testhus-vardagsrum",
      rubrik: "Sotning och brandskyddskontroll av kaminen",
      kostnad: 1100,
      leverantor: "Sotarna i Uppsala",
      // Ett protokoll, inget kvitto — så att sökningen på "kvitto" bara träffar kort som visar ordet (QA-R17-06).
      kvitto: false,
      dokument: ["Protokoll brandskyddskontroll.pdf"],
    }),
    // Tidigare år
    post({
      id: "testhus-tp-fonster",
      datum: arSedan(1, "10-25"),
      rumId: "testhus-sovrum",
      rubrik: "Tätade fönstren i sovrummet",
      kostnad: 450,
      utforarePersonId: partner.id,
    }),
    post({
      id: "testhus-tp-tvattmaskin",
      datum: arSedan(1, "02-08"),
      rumId: "testhus-tvattstuga",
      rubrik: "Ny tvättmaskin",
      kostnad: 6200,
      leverantor: "Elgiganten",
      garantidatum: garantiTill(1),
      kvitto: true,
      dokument: ["Kvitto Elgiganten tvättmaskin.pdf"],
    }),
    post({
      id: "testhus-tp-dranering",
      datum: arSedan(2, "09-14"),
      rumId: "testhus-tradgard",
      rubrik: "Spolade dräneringen runt huset",
      kostnad: 6500,
      leverantor: "Uppsala Mark & Grund",
      kvitto: true,
      dokument: ["Kvitto Uppsala Mark & Grund spolning.pdf"],
      foton: 2,
    }),
    handelse("testhus-tp-vattenmatare", arSedan(3, "04-20"), "testhus-tvattstuga", "Vattenmätaren byttes av kommunen", partner.id),
    post({
      id: "testhus-tp-induktionshall",
      datum: arSedan(4, "10-03"),
      rumId: "testhus-kok",
      rubrik: "Ny induktionshäll",
      kostnad: 7900,
      leverantor: "Elgiganten",
      garantidatum: garantiTill(-2),
      kvitto: true,
      dokument: ["Kvitto Elgiganten induktionshäll.pdf"],
    }),
    post({
      id: "testhus-tp-altan",
      datum: arSedan(5, "07-12"),
      rumId: "testhus-tradgard",
      rubrik: "Byggde altanen",
      kostnad: 38000,
      kvitto: true,
      dokument: ["Kvitto Byggmax virke altan.pdf"],
      foton: 5,
      utforarePersonId: du.id,
    }),
    post({
      id: "testhus-tp-badrum",
      datum: arSedan(6, "05-18"),
      rumId: "testhus-badrum",
      rubrik: "Renoverade badrummet",
      kostnad: 165000,
      leverantor: "Uppsala Kakel & Bad",
      garantidatum: garantiTill(4),
      kvitto: true,
      dokument: ["Våtrumsintyg badrum.pdf", "Kvitto Uppsala Kakel & Bad.pdf"],
      foton: 6,
    }),
    post({
      id: "testhus-takbyte",
      // Alltid 2019: Tidslinjens sökfält har exemplet "tak, 2019".
      datum: "2019-08-20",
      rumId: "testhus-tak",
      rubrik: "Takbyte, nya betongpannor",
      kostnad: 186000,
      leverantor: "Uppsala Takservice",
      garantidatum: garantiTill(3),
      kvitto: true,
      dokument: ["Kvitto Uppsala Takservice takbyte 2019.pdf"],
      foton: 4,
    }),
    post({
      id: "testhus-tp-jordfelsbrytare",
      datum: arSedan(8, "12-01"),
      rumId: "testhus-hall",
      rubrik: "Jordfelsbrytare installerad i elcentralen",
      kostnad: 4800,
      leverantor: "Elfirman i Uppsala",
      kvitto: true,
      dokument: ["Kvitto Elfirman jordfelsbrytare.pdf", "Elsäkerhetsintyg.pdf"],
    }),
    handelse("testhus-tp-elbesiktning", arSedan(8, "11-05"), "testhus-hall", "Elbesiktning — jordfelsbrytare saknades", du.id),
    post({
      id: "testhus-tp-varmepump",
      datum: arSedan(9, "03-22"),
      rumId: "testhus-tvattstuga",
      rubrik: "Ny värmepump, luft/vatten",
      kostnad: 98000,
      leverantor: "Uppsala Värme & Kyl",
      garantidatum: garantiTill(1),
      kvitto: true,
      dokument: ["Kvitto Uppsala Värme & Kyl värmepump.pdf", "Servicehäfte värmepump.pdf"],
      foton: 1,
    }),
    post({
      id: "testhus-tp-fasad",
      datum: arSedan(10, "06-10"),
      rumId: "testhus-fasad",
      rubrik: "Målade om fasaden",
      kostnad: 42000,
      leverantor: "Målerifirman Svensson",
      kvitto: true,
      dokument: ["Kvitto Målerifirman Svensson fasad.pdf"],
      foton: 3,
    }),
    post({
      id: "testhus-tp-ytterdorr",
      datum: arSedan(11, "09-02"),
      rumId: "testhus-hall",
      rubrik: "Ny ytterdörr",
      kostnad: 14500,
      leverantor: "Uppsala Dörr & Fönster",
      garantidatum: garantiTill(-1),
      kvitto: true,
      dokument: ["Kvitto Uppsala Dörr & Fönster ytterdörr.pdf"],
    }),
    handelse("testhus-tp-besiktning", arSedan(11, "04-15"), "testhus-fasad", "Huset köptes — överlåtelsebesiktning gjord", du.id),
  ];

  return {
    hus: { bostadstyp: "villa", byggar: 1974, klimatzon: 3 },
    personer: [du, partner],
    aktuellPersonId: du.id,
    rum,
    atgarder,
    tidslinjeposter,
    sysslor: [
      {
        id: "testhus-golvbrunn",
        titel: "Rensa golvbrunnen i badrummet",
        upprepning: "varje-manad",
        // Fyra dagar fram, så att den syns i Kalender men inte är avklarad.
        dagIManaden: Number(plusDagar(nu, 4).slice(8, 10)),
        startDatum: plusDagar(nu, 4),
        personId: partner.id,
        avbockade: [],
      },
      {
        id: "testhus-ventilationsdon",
        titel: "Rensa ventilationsdonen",
        upprepning: "var-tredje-manad",
        // Elva dagar fram: syns i agendan, och nästa gång om tre månader i Alla sysslor.
        dagIManaden: Number(plusDagar(nu, 11).slice(8, 10)),
        startDatum: plusDagar(nu, 11),
        personId: du.id,
        avbockade: [],
      },
      {
        id: "testhus-sotning",
        titel: "Boka sotning",
        upprepning: "varje-ar",
        // Utanför Kalenders fyra veckor — syns bara i Alla sysslor.
        dagIManaden: Number(plusDagar(nu, 60).slice(8, 10)),
        startDatum: plusDagar(nu, 60),
        personId: null,
        avbockade: [],
      },
    ],
  };
}
