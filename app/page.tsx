const products = [
  { name: "Mossa", price: "2,99€", label: "Una piccola interferenza", description: "Aggiungi un fastidio a Piero oppure rimuovine uno già presente.", cta: "Fai una mossa", href: process.env.STRIPE_LINK_MOVE || "#come-funziona", featured: false },
  { name: "Raffica", price: "9,99€", label: "Cinque mosse insieme", description: "Cinque occasioni per sabotare o salvare il caffè di Piero.", cta: "Scatena la raffica", href: process.env.STRIPE_LINK_BURST || "#come-funziona", featured: true },
  { name: "Fastidio su misura", price: "24,99€", label: "La tua idea, nel video", description: "Inventi il fastidio, noi lo valutiamo e, se approvato, resta nel video per almeno 3 giorni.", cta: "Proponi un fastidio", href: process.env.STRIPE_LINK_CUSTOM || "mailto:ciao@piero.it?subject=Fastidio%20su%20misura", featured: false },
];

export default function Home() {
  return <main>
    <div className="wrap">
      <nav className="topbar"><a className="brand" href="#">PIE<span>RO.</span></a><span className="pill"><i className="dot"/> La battaglia è aperta</span></nav>
      <section className="hero">
        <div>
          <div className="eyebrow">Una missione. Un caffè. Troppi nemici.</div>
          <h1>Lasciate<br/>bere <em>Piero.</em></h1>
          <p className="lead">Piero vuole solo godersi il suo caffè. Tu puoi aiutarlo… oppure rendere tutto molto più complicato. Ogni giorno decidete voi cosa succede dopo.</p>
          <div className="hero-actions"><a className="btn btn-dark" href="#mosse">Entra nella battaglia ↗</a><a className="btn btn-light" href="#come-funziona">Come funziona</a></div>
        </div>
        <div className="hero-art"><img className="piero-hero-image" src="/piero.webp" alt="Piero seduto al tavolo con il suo caffè, circondato dai fastidi della giornata" /></div>
      </section>
      <section className="section" id="mosse">
        <div className="section-head"><div><div className="eyebrow">Scegli da che parte stare</div><h2>Una mossa può cambiare tutto.</h2><p className="sub">Disturba Piero o togli un fastidio. La scelta è tua.</p></div></div>
        <div className="grid">{products.map((p) => <article className={`card ${p.featured ? "featured" : ""}`} key={p.name}><div className="tag">{p.label}</div><h3>{p.name}</h3><p>{p.description}</p><div className="price">{p.price}</div><a className={`btn ${p.featured ? "btn-red" : "btn-light"}`} href={p.href}>{p.cta} →</a></article>)}</div>
      </section>
      <section className="section" id="come-funziona">
        <div className="section-head"><div><div className="eyebrow">Le regole del gioco</div><h2>Oggi decidete. Domani si vede.</h2><p className="sub">La giornata si chiude a mezzanotte (ora italiana). Il risultato guida il video del giorno dopo.</p></div></div>
        <div className="how"><div className="step"><b>01</b><h3>Fai la tua mossa</h3><p>Aggiungi un fastidio oppure paga per rimuoverne uno attivo. Anche gli altri stanno giocando.</p></div><div className="step"><b>02</b><h3>Scocca mezzanotte</h3><p>Gli acquisti della giornata vengono chiusi e registrati. Da quel momento il risultato non cambia.</p></div><div className="step"><b>03</b><h3>Arriva il nuovo Piero</h3><p>Il creatore prepara e carica manualmente il video che racconta il nuovo stato di Piero.</p></div></div>
      </section>
      <section className="section"><div className="notice"><strong>Le idee fuori dal comune sono benvenute.</strong><br/>Per i fastidi personalizzati, tutte le proposte vengono valutate prima di essere inserite. Persone reali e marchi possono comparire solo su richiesta della persona interessata, del titolare o di un rappresentante autorizzato, con i consensi e i diritti necessari. Sono possibili anche inserimenti pubblicitari, sempre dichiarati in modo trasparente. Ogni proposta viene verificata e approvata manualmente. Se approvata, resta nel video per almeno 3 giorni.</div></section>
      <footer><a className="brand" href="#">PIE<span>RO.</span></a><span>Lasciatelo bere il caffè. O forse no.</span><span>© {new Date().getFullYear()} Piero</span></footer>
    </div>
  </main>;
}