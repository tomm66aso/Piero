import ActionBuilder from "./components/ActionBuilder";

const products = [
  { name: "Mossa", price: "2,99€", label: "Una piccola interferenza", description: "Aggiungi un fastidio oppure prova a rimuoverne uno attivo.", featured: false },
  { name: "Raffica", price: "9,99€", label: "Cinque mosse insieme", description: "Cinque azioni da combinare liberamente: aggiunte e rimozioni.", featured: true },
  { name: "Fastidio su misura", price: "24,99€", label: "La tua idea, nel video", description: "Proponi un'idea originale, un personaggio autorizzato o una collaborazione con un brand.", featured: false },
];

export default function Home() {
  return <main><div className="wrap">
    <nav className="topbar"><a className="brand" href="#">PIE<span>RO.</span></a><span className="pill"><i className="dot"/> La battaglia è aperta</span></nav>
    <section className="hero"><div><div className="eyebrow">Una missione. Un caffè. Troppi nemici.</div><h1>Lasciate<br/>bere <em>Piero.</em></h1><p className="lead">Piero vuole solo godersi il suo caffè. Tu puoi aiutarlo… oppure rendere tutto molto più complicato. Ogni giorno decidete voi cosa succede dopo.</p><div className="hero-actions"><a className="btn btn-dark" href="#scegli-mossa">Entra nella battaglia ↗</a><a className="btn btn-light" href="#come-funziona">Come funziona</a></div></div><div className="hero-art"><img className="piero-hero-image" src="/piero.webp" alt="Piero seduto al tavolo con il suo caffè, circondato dai fastidi della giornata" /></div></section>
    <section className="section" id="mosse"><div className="section-head"><div><div className="eyebrow">Scegli da che parte stare</div><h2>Una mossa può cambiare tutto.</h2><p className="sub">Disturba Piero o togli un fastidio. La scelta è tua.</p></div></div><div className="grid">{products.map(p=><article className={`card ${p.featured?"featured":""}`} key={p.name}><div className="tag">{p.label}</div><h3>{p.name}</h3><p>{p.description}</p><div className="price">{p.price}</div><a className={`btn ${p.featured?"btn-red":"btn-light"}`} href="#scegli-mossa">Scegli →</a></article>)}</div></section>
    <ActionBuilder />
    <section className="section" id="il-capo">
      <div className="section-head"><div><div className="eyebrow">Un'esperienza fuori scala</div><h2>IL CAPO.</h2><p className="sub">Non vuoi fare una semplice mossa? Per una volta, decidi tu il destino di Piero.</p></div></div>
      <article className="card featured" style={{maxWidth:"760px", margin:"0 auto", padding:"clamp(28px,5vw,56px)", textAlign:"left"}}>
        <div className="tag">Esperienza esclusiva · Su candidatura</div>
        <h3 style={{fontSize:"clamp(2rem,5vw,3.5rem)", marginTop:"12px"}}>IL POTERE ASSOLUTO</h3>
        <div className="price" style={{fontSize:"clamp(2.5rem,6vw,4rem)"}}>1.999 €</div>
        <p>Per un episodio speciale diventi il direttore creativo del disastro. Non sei Piero: sei quello che decide cosa gli succede.</p>
        <ul style={{lineHeight:1.9, paddingLeft:"20px", margin:"22px 0"}}>
          <li>Un episodio speciale dedicato alla tua idea.</li>
          <li>10 fastidi esclusivi scelti da te.</li>
          <li>Il titolo dell'episodio deciso insieme.</li>
          <li>Una scena speciale sviluppata con il creatore.</li>
          <li>Il tuo nome nei crediti come produttore esecutivo dell'episodio.</li>
        </ul>
        <p style={{fontSize:".88rem", opacity:.8}}>Esperienza su candidatura, soggetta a disponibilità, approvazione editoriale e accordo scritto su contenuti e tempi. Non è un acquisto automatico: il pagamento verrà concordato solo dopo la conferma del progetto.</p>
        <a className="btn btn-light" href="#persone-e-brand">Richiedi informazioni →</a>
      </article>
    </section>
    <section className="section" id="come-funziona"><div className="section-head"><div><div className="eyebrow">Le regole del gioco</div><h2>Oggi decidete. Domani si vede.</h2><p className="sub">La giornata si chiude a mezzanotte (ora italiana). Il risultato guida il video del giorno dopo.</p></div></div><div className="how"><div className="step"><b>01</b><h3>Fai la tua mossa</h3><p>Aggiungi un fastidio oppure paga per rimuoverne uno attivo. Nella raffica puoi combinare cinque azioni.</p></div><div className="step"><b>02</b><h3>Scocca mezzanotte</h3><p>Gli acquisti della giornata vengono chiusi e registrati. Da quel momento il risultato non cambia.</p></div><div className="step"><b>03</b><h3>Arriva il nuovo Piero</h3><p>Il creatore prepara e carica manualmente il video che racconta il nuovo stato di Piero.</p></div></div></section>
    <section className="section" id="persone-e-brand"><div className="section-head"><div><div className="eyebrow">Persone, brand e collaborazioni</div><h2>Vuoi entrare nel mondo di Piero?</h2><p className="sub">Sono benvenute proposte personalizzate e collaborazioni pubblicitarie autorizzate.</p></div></div><div className="notice"><strong>Persone reali</strong><br/>Possiamo inserire una persona quando è lei stessa a richiederlo oppure quando chi presenta la proposta dispone del suo consenso e delle autorizzazioni necessarie.<br/><br/><strong>Marchi e aziende</strong><br/>Possiamo inserire loghi, prodotti e nomi di brand su richiesta del titolare o di un rappresentante autorizzato. Sono possibili anche brand placement e collaborazioni pubblicitarie.<br/><br/><strong>Verifica e trasparenza</strong><br/>Ogni proposta viene valutata manualmente. Il pagamento non sostituisce liberatorie o diritti d'uso; i contenuti promozionali saranno riconoscibili come pubblicità. Le proposte approvate restano nel video per almeno 3 giorni.</div></section>
    <footer><a className="brand" href="#">PIE<span>RO.</span></a><span>Lasciatelo bere il caffè. O forse no.</span><span>© {new Date().getFullYear()} Piero</span></footer>
  </div></main>;
}
