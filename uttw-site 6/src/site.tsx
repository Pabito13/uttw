import { FormEvent, useEffect, useRef, useState } from "react";
import { geoMercator, geoPath, GeoPermissibleObjects } from "d3-geo";
import { feature } from "topojson-client";
import { getSchedule, schedules } from "./data";

const PHONE = "606 891 989";
const PHONE_LINK = "tel:+48606891989";
const EMAIL = "twolski30@wp.pl";
const CONTACT_FORM_ENDPOINT = "https://script.google.com/macros/s/AKfycbzOqwCAoBRvZ6XsDoCkn35BWdqC8GOSbHCBtoeN5SlYOdtc5MfRxk9s-aR8gMBKJPxXhg/exec";
const CONTACT_FORM_MESSAGE_SOURCE = "cybernivo-contact-form";

function BrandMark({ compact = false }: { compact?: boolean }) {
  return <span className={`brand-mark${compact ? " brand-mark--compact" : ""}`} aria-hidden="true">
    <svg viewBox="0 0 64 58" fill="none"><path d="M8 49a25 25 0 1 1 48 0"/><path d="M17 43V26c0-5 3-8 8-8h14c5 0 8 3 8 8v17c0 3-2 5-5 5H22c-3 0-5-2-5-5Z"/><path d="M19 28h26M20 37h24M25 42h5M36 42h5M25 18l2-4h10l2 4M12 30h5m30 0h5M13 51h38"/></svg>
  </span>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => { if (!menuRef.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);
  return <header className="site-header" ref={menuRef}>
    <div className="header-inner">
      <a className="brand" href="/uttw/" aria-label="Usługi Transportowe Tomasz Wolski — strona główna"><BrandMark compact/><span><strong>Usługi Transportowe</strong><small>Tomasz Wolski</small></span></a>
      <button className="mobile-toggle" aria-label="Otwórz menu" aria-expanded={mobile} onClick={() => setMobile(!mobile)}><span/><span/><span/></button>
      <nav className={`main-nav${mobile ? " main-nav--open" : ""}`} aria-label="Menu główne">
        <a href="/uttw/#uslugi" onClick={() => setMobile(false)}>Usługi</a>
        <div className={`nav-dropdown${open ? " is-open" : ""}`}>
          <button className="nav-dropdown-button" aria-expanded={open} onClick={() => setOpen(!open)}>Rozkłady jazdy <span aria-hidden="true">⌄</span></button>
          {open && <div className="dropdown-panel"><p>Wybierz miejscowość</p>{schedules.map(s => <a key={s.slug} href={`/uttw/rozklady-${s.slug}.html`} onClick={() => {setOpen(false);setMobile(false);}}>{s.name}<span aria-hidden="true">→</span></a>)}</div>}
        </div>
        <a href="/uttw/#kontakt" onClick={() => setMobile(false)}>Kontakt</a>
        <a className="header-call" href={PHONE_LINK}><span aria-hidden="true">☎</span> {PHONE}</a>
      </nav>
    </div>
  </header>;
}

function EuropeMap() {
  const [paths, setPaths] = useState<{d:string; fill:string; key:string}[]>([]);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json")
      .then(r => { if (!r.ok) throw new Error("map"); return r.json(); })
      .then(world => {
        const countries = feature(world, (world as any).objects.countries) as any;
        const project = geoMercator().center([12,48]).scale(620).translate([280,250]);
        const draw = geoPath(project);
        const visited = new Set(["8","40","56","70","100","191","203","250","276","300","348","380","383","442","499","528","616","642","688","703","705","724","756","807","826"]);
        const next = countries.features.map((f: any, i: number) => ({d:draw(f as GeoPermissibleObjects) || "",fill:visited.has(String(+f.id))?"#236bb5":"#fff",key:String(f.id ?? i)}));
        if (active) setPaths(next);
      }).catch(() => { if (active) setFailed(true); });
    return () => {active = false;};
  }, []);
  return <div className="map-frame">
    <div className="map-heading"><span className="map-heading-icon">↗</span><div><strong>Nasze trasy w Europie</strong><small>Podróżujemy lokalnie i międzynarodowo</small></div></div>
    <svg className="europe-map" viewBox="0 0 560 500" role="img" aria-label="Mapa Europy z zaznaczonymi krajami, w których realizujemy przewozy"><rect width="560" height="500" fill="#eaf3fb"/>{paths.map(p=><path key={p.key} d={p.d} fill={p.fill} stroke="#c6d5e4" strokeWidth=".65"/>)}{failed && <text x="280" y="250" textAnchor="middle" fill="#60748a" fontSize="16">Mapa chwilowo niedostępna</text>}</svg>
    <div className="map-legend"><i/> Kraje, do których docieramy</div>
  </div>;
}

function HomePage() {
  return <><Header />
    <main>
      <section className="hero wrap">
        <div className="hero-copy"><span className="eyebrow"><i/> Przewozy od wielu lat</span><h1>Podróż zaczyna się<br/><em>od dobrego planu.</em></h1><p>Przewozy pasażerskie w regionie, w całej Polsce i za granicą. Sprawdź kursy albo zadzwoń — pomożemy zaplanować podróż.</p><div className="hero-actions"><a className="button button-primary" href="#rozkłady">Zobacz rozkłady <span>→</span></a><a className="button button-quiet" href={PHONE_LINK}>Zadzwoń: {PHONE}</a></div><div className="hero-proof"><span className="proof-check">✓</span> Lokalny przewoźnik z Łabuń <span className="proof-dot"/> Kursy i wynajem autokarów</div></div>
        <div className="hero-visual"><EuropeMap/><div className="floating-route"><span className="route-pulse"/><span><b>Lubelskie</b><small>Łabunie i okolice</small></span></div></div>
      </section>
      <section className="intro-strip"><div className="wrap intro-inner"><div><span className="eyebrow eyebrow-light">Usługi Transportowe Tomasz Wolski</span><h2>Bezpiecznie, wygodnie,<br/>po drodze.</h2></div><p>Obsługujemy regularne linie, organizujemy przewozy szkolne i wynajem autokarów. Działamy na terenie gminy Łabunie, Zamościa i okolic, a także na trasach krajowych i europejskich.</p><a href="#kontakt" className="text-link">Poznaj ofertę <span>→</span></a></div></section>
      <section className="section wrap" id="rozkłady"><div className="section-heading"><div><span className="eyebrow">Rozkłady jazdy</span><h2>Wybierz swoją miejscowość</h2></div><p>Sprawdź kierunki i godziny kursów. W razie pytań zadzwoń do nas.</p></div><div className="route-grid">{schedules.map((s,i)=><a className="route-card" href={`/uttw/rozklady-${s.slug}.html`} key={s.slug}><span className="route-index">0{i+1}</span><span className="route-arrow">↗</span><div className="route-pin">⌖</div><h3>{s.name}</h3><p>{s.summary}</p><span className="route-link">Otwórz rozkład <b>→</b></span></a>)}</div><div className="schedule-footnote"><span>i</span><p>Godziny w rozkładach przepisano z przekazanych materiałów. Ich aktualność wymaga potwierdzenia u przewoźnika.</p><a href={PHONE_LINK}>Zadzwoń {PHONE}</a></div></section>
      <section className="services-section" id="uslugi"><div className="wrap section"><div className="section-heading"><div><span className="eyebrow">Nasza oferta</span><h2>Transport dopasowany do Ciebie</h2></div><p>Od codziennych dojazdów po wyjazdy grupowe — zapewniamy sprawną organizację i wygodną podróż.</p></div><div className="service-grid"><article className="service-card"><span className="service-icon">↗</span><span className="service-kicker">01 / EUROPA</span><h3>Przewozy międzynarodowe</h3><p>Organizujemy przejazdy do krajów Europy Zachodniej i Południowej. Zapytaj o dostępne kierunki i termin.</p></article><article className="service-card"><span className="service-icon">⌖</span><span className="service-kicker">02 / REGION I POLSKA</span><h3>Przewozy krajowe</h3><p>Obsługujemy trasy lokalne i dalekobieżne, w tym połączenia w regionie Zamościa i okolic.</p></article><article className="service-card"><span className="service-icon">▣</span><span className="service-kicker">03 / GRUPY</span><h3>Wynajem autokarów</h3><p>Przewóz grup na wyjazdy, wydarzenia i wycieczki. Skontaktuj się, aby ustalić szczegóły.</p></article></div></div></section>
      <ContactSection />
    </main><Footer />
  </>;
}

function SchedulePage({schedule}:{schedule:NonNullable<ReturnType<typeof getSchedule>>}) {
  return <><Header/><main><section className="schedule-hero"><div className="wrap"><a className="back-link" href="/uttw/">← Strona główna</a><span className="eyebrow eyebrow-light">Rozkłady jazdy / {schedule.name}</span><h1>Kursy do <em>{schedule.destination}</em></h1><p>{schedule.summary}</p></div></section><section className="wrap schedule-content"><div className="schedule-alert"><span className="alert-mark">i</span><p><strong>Sprawdź aktualność przed wyjazdem.</strong> Godziny pochodzą z przekazanych plików; materiały nie potwierdzają, czy rozkład nadal obowiązuje. Informacje o kursach i zmianach uzyskasz telefonicznie.</p><a href={PHONE_LINK}>{PHONE}</a></div><div className="schedule-groups">{schedule.groups.map((group,index)=><article className="timetable-card" key={group.title}><div className="timetable-heading"><div><span className="table-index">0{index+1}</span><h2>{group.title}</h2></div><span className={`day-pill${group.weekend?" day-pill--weekend":""}`}><i/>{group.days}</span></div><div className="table-scroll"><table><thead><tr><th>Odjazd</th><th>Kierunek / trasa</th><th>Informacja</th></tr></thead><tbody>{group.trips.map((trip,i)=><tr key={`${trip.time}-${i}`}><td className="time-cell">{trip.time}</td><td>{trip.route}</td><td>{trip.note ? <span className="trip-note">{trip.note}</span> : <span className="empty-note">—</span>}</td></tr>)}</tbody></table></div></article>)}</div><div className="schedule-help"><div><span className="help-icon">☎</span><div><strong>Potrzebujesz potwierdzić kurs?</strong><small>Biuro: pon.–pt. 7:00–18:00 · sob. 8:00–14:00</small></div></div><a className="button button-primary" href={PHONE_LINK}>Zadzwoń {PHONE}</a></div></section></main><Footer/></>;
}

function ContactSection() {
  const [status,setStatus] = useState("");
  const [sending,setSending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const submittedRef = useRef(false);

  useEffect(() => {
    function receiveFormResponse(event: MessageEvent) {
      if (event.source !== iframeRef.current?.contentWindow) return;
      if (event.data?.source !== CONTACT_FORM_MESSAGE_SOURCE || !submittedRef.current) return;

      submittedRef.current = false;
      setSending(false);
      if (event.data.status === "success") {
        setStatus("Wiadomość wysłana. Dziękujemy za kontakt.");
        formRef.current?.reset();
      } else {
        setStatus("Nie udało się wysłać wiadomości. Spróbuj ponownie albo zadzwoń pod numer " + PHONE + ".");
      }
    }

    window.addEventListener("message", receiveFormResponse);
    return () => window.removeEventListener("message", receiveFormResponse);
  }, []);

  function submit(event:FormEvent<HTMLFormElement>) {
    if (sending) {
      event.preventDefault();
      return;
    }
    submittedRef.current = true;
    setSending(true);
    setStatus("");
  }
  return <section className="contact-section" id="kontakt"><div className="wrap contact-layout"><div className="contact-copy"><span className="eyebrow eyebrow-light">Skontaktuj się</span><h2>Porozmawiajmy<br/><em>o Twojej trasie.</em></h2><p>Zapytaj o rozkład, wynajem autokaru lub transport dla grupy. Odpowiemy i pomożemy ustalić szczegóły.</p><a className="contact-phone" href={PHONE_LINK}><span>☎</span><div><small>Zadzwoń do nas</small><strong>{PHONE}</strong></div><b>↗</b></a><div className="contact-details"><span>Łabunie Reforma 4, 22-437 Łabunie</span><span>Pon.–pt. 7:00–18:00 · sob. 8:00–14:00</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div></div><iframe ref={iframeRef} name="cybernivo-mail-frame" title="Odpowiedź formularza" style={{display:"none"}}/><form ref={formRef} className="contact-form" action={CONTACT_FORM_ENDPOINT} method="POST" target="cybernivo-mail-frame" onSubmit={submit}><div className="form-heading"><strong>Napisz do nas</strong><span>Odpowiemy najszybciej, jak to możliwe.</span></div><div className="form-row"><label>Imię i nazwisko<input name="name" autoComplete="name" placeholder="Jan Kowalski" required/></label><label>Telefon<input name="telefon" type="tel" autoComplete="tel" placeholder="500 000 000"/></label></div><label>Adres e-mail<input name="email" type="email" autoComplete="email" placeholder="jan@example.com" required/></label><label>Temat<select name="temat" defaultValue=""><option value="" disabled>Wybierz temat</option><option>Pytanie o rozkład jazdy</option><option>Wynajem autokaru</option><option>Przewóz grupowy</option><option>Inne</option></select></label><label>Wiadomość<textarea name="message" rows={4} placeholder="Napisz, jak możemy pomóc…" required/></label><div aria-hidden="true" style={{position:"absolute",left:"-10000px",width:1,height:1,overflow:"hidden"}}><label>Nie wypełniaj tego pola<input name="website" tabIndex={-1} autoComplete="off"/></label></div><button className="button button-primary form-submit" type="submit" disabled={sending}>{sending?"Wysyłanie…":"Wyślij wiadomość"}<span>→</span></button>{status&&<p className="form-status" role="status">{status}</p>}<small className="form-privacy">Wysyłając formularz, przekazujesz nam dane potrzebne do odpowiedzi na wiadomość.</small></form></div></section>;
}

function Footer() {
  return <footer className="site-footer"><div className="wrap footer-top"><a className="brand brand--footer" href="/uttw/"><BrandMark compact/><span><strong>Usługi Transportowe</strong><small>Tomasz Wolski</small></span></a><p>Przewozy pasażerskie<br/>lokalnie, w Polsce i Europie.</p><div className="footer-links"><strong>Rozkłady jazdy</strong>{schedules.map(s=><a href={`/uttw/rozklady-${s.slug}.html`} key={s.slug}>{s.name}</a>)}</div><div className="footer-contact"><strong>Kontakt</strong><a href={PHONE_LINK}>{PHONE}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a><span>Łabunie Reforma 4<br/>22-437 Łabunie</span></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Usługi Transportowe Tomasz Wolski</span><a href="#top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>Do góry ↑</a></div></footer>;
}

export default function App() {
  const schedule = getSchedule(window.location.pathname);
  useEffect(()=>{ if(schedule) document.title=`Rozkład jazdy — ${schedule.name} | Usługi Transportowe Tomasz Wolski`; },[schedule]);
  return schedule ? <SchedulePage schedule={schedule}/> : <HomePage/>;
}
