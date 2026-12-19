export type Trip = { time: string; route: string; note?: string };
export type ScheduleGroup = { title: string; days: string; trips: Trip[]; weekend?: boolean };
export type RouteSchedule = { slug: string; name: string; destination: string; summary: string; groups: ScheduleGroup[] };

const weekday = "Poniedziałek–piątek";
const saturday = "Sobota";
const trips = (route: string, rows: [string, string?][]): Trip[] => rows.map(([time, note]) => ({ time, route, note }));

export const schedules: RouteSchedule[] = [
  {
    slug: "szczebrzeszyn", name: "Szczebrzeszyn", destination: "Szczebrzeszyna", summary: "Połączenia z Łabuń do Szczebrzeszyna i z powrotem.",
    groups: [
      { title: "Kursy poranne", days: weekday, trips: trips("Łabunie → Szczebrzeszyn", [["06:00"], ["06:30", "Szkoła"], ["07:00"], ["07:30", "Szkoła"], ["08:15"]]) },
      { title: "Kursy południowe", days: weekday, trips: [{time:"12:00",route:"Szczebrzeszyn → Łabunie",note:"Szkoła"},{time:"13:00",route:"Szczebrzeszyn → Łabunie"},{time:"14:00",route:"Łabunie → Szczebrzeszyn"},{time:"14:30",route:"Szczebrzeszyn → Łabunie",note:"Szkoła"},{time:"15:15",route:"Szczebrzeszyn → Łabunie"}] },
      { title: "Kursy popołudniowe", days: weekday, trips: [{time:"16:00",route:"Łabunie → Szczebrzeszyn"},{time:"16:45",route:"Szczebrzeszyn → Łabunie"},{time:"17:30",route:"Łabunie → Szczebrzeszyn"},{time:"18:15",route:"Szczebrzeszyn → Łabunie",note:"Ostatni kurs"}] },
      { title: "Kursy sobotnie", days: saturday, weekend:true, trips: [{time:"07:00",route:"Łabunie → Szczebrzeszyn"},{time:"09:00",route:"Łabunie → Szczebrzeszyn"},{time:"13:00",route:"Szczebrzeszyn → Łabunie"},{time:"16:00",route:"Szczebrzeszyn → Łabunie",note:"Ostatni kurs"}] }
    ]
  },
  {
    slug: "ulchuwek", name: "Ulhówek", destination: "Ulhówka", summary: "Rozkład połączeń lokalnych do Ulhówka i z powrotem.",
    groups: [
      { title: "Przyjazdy do Ulhówka", days: weekday, trips: [
        {time:"07:12, 12:59, 14:39",route:"Rokitno → Ulhówek"},{time:"07:25, 12:51, 14:26",route:"Rzeplin → Ulhówek"},{time:"06:50",route:"Podlodów → Ulhówek",note:"Przez Żerniki i Rokitno"},{time:"07:05, 13:06, 14:44, 15:15",route:"Żerniki → Ulhówek"},{time:"06:45, 13:18, 15:08, 16:08",route:"Machnówek → Ulhówek"},{time:"06:50, 13:13, 16:03",route:"Korczmin → Ulhówek"},{time:"06:54",route:"Korczmin Osada → Ulhówek"},{time:"07:00, 08:05",route:"Krzewica → Ulhówek",note:"Kurs 08:05 przez Tarnoszyn"},{time:"07:50, 13:35, 15:05",route:"Dyniska → Ulhówek",note:"Przez Hubinek"},{time:"07:55, 13:25, 15:07",route:"Dębina → Ulhówek",note:"Przez Hubinek"},{time:"08:05, 13:44, 13:16*, 15:00*",route:"Hubinek → Ulhówek",note:"Przez Dyniska; kursy oznaczone * w materiale źródłowym"},{time:"07:05 / 07:10, 12:47 / 12:49, 14:37 / 14:39, 15:37",route:"Rzeczyca → Ulhówek"},{time:"08:27; 08:17 / 12:57 / 14:47 / 15:47",route:"Tarnoszyn → Ulhówek",note:"Przez Magdalenkę; zapis 08:27 pozostawiono jak w źródle"},{time:"08:22, 12:55, 14:45, 15:45",route:"Magdalenka → Ulhówek",note:"Przez Tarnoszyn / Machnówek"},{time:"07:50, 07:55, 13:27, 13:29, 15:15, 16:17",route:"Wasylów → Ulhówek"},{time:"07:45, 13:20, 15:10, 16:10",route:"Budynin → Ulhówek"},{time:"08:14, 12:58, 14:48, 15:56",route:"Szczepiatyn → Ulhówek"}
      ] },
      { title: "Odjazdy z Ulhówka", days: weekday, trips: [
        {time:"06:50, 12:40, 14:20",route:"Ulhówek → Rokitno"},{time:"06:50, 12:40, 14:20",route:"Ulhówek → Rzeplin"},{time:"14:20",route:"Ulhówek → Podlodów",note:"Przez Rokitno i Żerniki"},{time:"12:40, 14:20, 14:50",route:"Ulhówek → Żerniki"},{time:"06:30, 12:35, 14:25, 15:25",route:"Ulhówek → Machnówek"},{time:"06:30, 12:35, 14:25, 15:25",route:"Ulhówek → Korczmin"},{time:"07:40, 12:40, 14:50",route:"Ulhówek → Dyniska",note:"Przez Hubinek"},{time:"07:40, 12:40, 14:50",route:"Ulhówek → Dębina",note:"Przez Hubinek"},{time:"12:40, 14:50",route:"Ulhówek → Hubinek",note:"Przez Rokitno"},{time:"06:30, 12:35, 14:25, 15:20",route:"Ulhówek → Rzeczyca"},{time:"12:35, 14:25, 15:20, 07:25",route:"Ulhówek → Tarnoszyn",note:"Kurs 07:25 przez Budynin"},{time:"06:30, 12:35, 14:25, 15:20",route:"Ulhówek → Magdalenka",note:"Przez Tarnoszyn"},{time:"07:25, 12:35, 14:25, 15:20 / 15:25",route:"Ulhówek → Wasylów"},{time:"07:25, 12:35, 14:25, 15:20",route:"Ulhówek → Budynin"},{time:"07:25, 12:35, 14:25, 15:20",route:"Ulhówek → Szczepiatyn"}
      ] }
    ]
  },
  {
    slug: "wiezbie", name: "Wierzbie", destination: "Wierzbia", summary: "Kursy z Wierzbia do Zamościa oraz do szkoły.",
    groups: [
      { title: "Kurs poranny do Zamościa", days: "Dni kursowania niepodane", trips: [
        {time:"06:45",route:"Wierzbie nr 1"},{time:"06:50",route:"Wierzbie nr 2"},{time:"06:55",route:"Wierzbie nr 3"},{time:"07:10",route:"Zamość — Szkoła"},{time:"07:15",route:"Zamość — Nowe Miasto"},{time:"07:20",route:"Zamość — Brama Lwowska"}
      ] },
      { title: "Dowóz do szkoły — rano", days: "Dni kursowania niepodane", trips: [
        {time:"07:30",route:"Wierzbie nr 3"},{time:"07:35",route:"Wierzbie nr 2"},{time:"07:40",route:"Wierzbie nr 1"},{time:"07:50",route:"Łabuńki Pierwsze — Szkoła"}
      ] },
      { title: "Powrót z Zamościa — kurs 1", days: "Godzina odjazdu niepodana", trips: [
        {time:"Nie podano",route:"Początek kursu powrotnego",note:"W tabeli oznaczono XXX"},{time:"14:20",route:"Zamość — Brama Lwowska"},{time:"14:25",route:"Zamość — Nowe Miasto"},{time:"14:30",route:"Zamość — Szkoła"},{time:"14:45",route:"Wierzbie nr 3"},{time:"14:50",route:"Wierzbie nr 2"},{time:"14:55",route:"Wierzbie nr 1"}
      ] },
      { title: "Dowóz do szkoły — popołudnie", days: "Dni kursowania niepodane", trips: [
        {time:"13:45",route:"Łabuńki Pierwsze — Szkoła"},{time:"13:50",route:"Wierzbie nr 1"},{time:"13:55",route:"Wierzbie nr 2"},{time:"14:00",route:"Wierzbie nr 3"}
      ] },
      { title: "Powrót z Zamościa — kurs 2", days: "Godzina odjazdu niepodana", trips: [
        {time:"Nie podano",route:"Początek kursu powrotnego",note:"W tabeli oznaczono XXX"},{time:"15:20",route:"Zamość — Brama Lwowska"},{time:"15:25",route:"Zamość — Nowe Miasto"},{time:"15:30",route:"Zamość — Szkoła"},{time:"15:45",route:"Wierzbie nr 3"},{time:"15:50",route:"Wierzbie nr 2"},{time:"15:55",route:"Wierzbie nr 1"}
      ] }
    ]
  },
  {
    slug: "labunki", name: "Łabuńki Pierwsze", destination: "Łabuniek Pierwszych", summary: "Kursy między Łabuńkami Pierwszymi, Mocówką i Zamościem.",
    groups: [
      { title: "Poranny kurs do Zamościa", days: "Dni kursowania niepodane", trips: [
        {time:"06:40",route:"Łabuńki Pierwsze nr 3"},{time:"06:45",route:"Łabuńki Pierwsze nr 2"},{time:"06:50",route:"Łabuńki Pierwsze nr 1"},{time:"06:55",route:"Mocówka"},{time:"07:00",route:"Łabuńki — Szkoła"},{time:"07:10",route:"Zamość — Szkoła"},{time:"07:15",route:"Zamość — Nowe Miasto"},{time:"07:20",route:"Zamość — Brama Lwowska"}
      ] },
      { title: "Dowóz do szkoły — rano", days: "Dni kursowania niepodane", trips: [
        {time:"07:30",route:"Łabuńki Pierwsze nr 3"},{time:"07:35",route:"Łabuńki Pierwsze nr 2"},{time:"07:40",route:"Łabuńki Pierwsze nr 1"},{time:"07:45",route:"Mocówka"},{time:"07:50",route:"Łabuńki — Szkoła"}
      ] },
      { title: "Powrót z Zamościa — kurs 1", days: "Godzina odjazdu niepodana", trips: [
        {time:"Nie podano",route:"Początek kursu powrotnego",note:"W tabeli oznaczono XXX"},{time:"14:20",route:"Zamość — Brama Lwowska"},{time:"14:25",route:"Zamość — Nowe Miasto"},{time:"14:30",route:"Zamość — Szkoła"},{time:"14:45",route:"Łabuńki — Szkoła"},{time:"14:50",route:"Łabuńki Pierwsze nr 1"},{time:"14:55",route:"Mocówka"},{time:"15:00",route:"Łabuńki Pierwsze nr 2"},{time:"15:05",route:"Łabuńki Pierwsze nr 3"}
      ] },
      { title: "Powrót ze szkoły", days: "Godzina odjazdu niepodana", trips: [
        {time:"Nie podano",route:"Początek kursu powrotnego",note:"W tabeli oznaczono XXX"},{time:"13:30",route:"Łabuńki — Szkoła"},{time:"13:35",route:"Łabuńki Pierwsze nr 1"},{time:"13:40",route:"Mocówka"},{time:"13:45",route:"Łabuńki Pierwsze nr 2"},{time:"13:50",route:"Łabuńki Pierwsze nr 3"}
      ] },
      { title: "Powrót z Zamościa — kurs 2", days: "Godzina odjazdu niepodana", trips: [
        {time:"Nie podano",route:"Początek kursu powrotnego",note:"W tabeli oznaczono XXX"},{time:"15:10",route:"Zamość — Brama Lwowska"},{time:"15:15",route:"Zamość — Nowe Miasto"},{time:"15:20",route:"Zamość — Szkoła"},{time:"15:35",route:"Łabuńki — Szkoła"},{time:"15:45",route:"Łabuńki Pierwsze nr 1"},{time:"15:50",route:"Mocówka"},{time:"15:55",route:"Łabuńki Pierwsze nr 2"},{time:"16:00",route:"Łabuńki Pierwsze nr 3"}
      ] }
    ]
  }
];

export const getSchedule = (path: string) => schedules.find((s) => path.includes(`rozklady-${s.slug}`));
