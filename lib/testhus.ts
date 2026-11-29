// Ett färdigt hushåll för användartesterna (/testhus): onboardingen klar, rum,
// tio åtgärder med blandad insats, alla tre prioriteter, uppskattad kostnad och några följdfrågor (inga förslag — allt ligger i
// Plan), tre återkommande sysslor (varje månad, var tredje månad, varje år) och
// takbytet 2019 med kvitto i Tidslinjen. Datumen räknas från idag, så att
// "När?"-datumen alltid ligger inom Kalenders fyra veckor.
//
// Soptunnan finns medvetet inte med — testpersonen skapar den själv.
import { nyPerson, type HemData } from "./hemStore";
import { idag, plusDagar } from "./kalender";
import type { Atgard, Rum, RumsTyp, Vaning } from "./types";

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
  ];

  return {
    hus: { bostadstyp: "villa", byggar: 1974, klimatzon: 3 },
    personer: [du, partner],
    aktuellPersonId: du.id,
    rum,
    atgarder,
    tidslinjeposter: [
      {
        id: "testhus-takbyte",
        typ: "atgard",
        datum: "2019-08-20",
        rumId: "testhus-tak",
        rubrik: "Takbyte, nya betongpannor",
        kostnad: 186000,
        leverantor: "Uppsala Takservice",
        garantidatum: null,
        kvitto: true,
        dokument: ["Kvitto Uppsala Takservice takbyte 2019.pdf"],
        foton: 4,
        utforarePersonId: null,
        kalla: "manuell",
      },
    ],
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
