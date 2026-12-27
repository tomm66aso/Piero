"use client";

import { useMemo, useState } from "react";

type Action = { kind: "add" | "remove"; detail: string };

const ANNOYANCES = [
  "Clown",
  "Trombetta",
  "Piccione in testa",
  "Jingle (solo audio)",
  "OFFERTAAA!!! (di cosa?)",
  "Zia alla finestra",
  "\"Hai mangiato?\"",
  "Orologio a cucù",
  "Vicino col trapano",
  "Fenicottero",
  "Sirena",
  "Pesce che si dimena",
  "Nuvola in salotto",
  "Palla da discoteca",
  "Trenino",
  "Gatto davanti a tutto",
  "Gallina",
  "Papera di gomma",
  "Cactus ballerino",
  "Metronomo",
  "Telefono fisso",
  "Naso rosso a Piero",
  "Mosca",
  "Fest one \"Auguri\" (a chi?)",
  "Palloncino",
  "Freccia inutile",
  "Gruppo del calcetto",
  "Cursore del mouse",
  "Caricamento eterno",
  "Banner dei cookie",
  "Buongiornissimo",
  "Conto alla rovescia per niente",
  "Notizie inutili",
  "Batteria all'1%",
  "Sottotitoli sbagliati",
  "Filigrana \"Versione di prova\"",
  "Coriandoli",
  "Bolle di sapone",
  "Nano da giardino",
  "Mano che saluta",
];

export default function ActionBuilder() {
  const [mode, setMode] = useState<"move" | "burst" | "custom">("move");
  const [actions, setActions] = useState<Action[]>([{ kind: "add", detail: "" }]);
  const [proposal, setProposal] = useState("");
  const [identity, setIdentity] = useState("");
  const [authorization, setAuthorization] = useState(false);
  const [notice, setNotice] = useState("");

  const count = mode === "burst" ? 5 : 1;
  const price = mode === "burst" ? "9,99 €" : mode === "custom" ? "24,99 €" : "2,99 €";

  function chooseMode(next: "move" | "burst" | "custom") {
    setMode(next);
    setNotice("");
    setActions(Array.from({ length: next === "burst" ? 5 : 1 }, () => ({ kind: "add" as const, detail: "" })));
  }

  function updateAction(index: number, patch: Partial<Action>) {
    setActions(current => current.map((item, i) => i === index ? { ...item, ...patch } : item));
  }

  const ready = useMemo(() => mode === "custom"
    ? proposal.trim().length >= 8 && identity.trim().length > 1 && authorization
    : actions.length === count && actions.every(a => a.detail.length > 0), [mode, proposal, identity, authorization, actions, count]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setNotice("La selezione è pronta. Il pagamento sarà attivato quando collegheremo Stripe; per ora non viene effettuato alcun addebito.");
  }

  return <section className="section" id="scegli-mossa">
    <div className="section-head"><div><div className="eyebrow">Prepara il tuo ordine</div><h2>Decidi cosa succede a Piero.</h2><p className="sub">Scegli una mossa oppure prepara una raffica da cinque azioni. Il pagamento arriverà dopo il collegamento di Stripe.</p></div></div>
    <div className="order-panel">
      <div className="order-tabs">
        <button type="button" className={mode === "move" ? "order-tab selected" : "order-tab"} onClick={() => chooseMode("move")}>Mossa · 2,99 €</button>
        <button type="button" className={mode === "burst" ? "order-tab selected" : "order-tab"} onClick={() => chooseMode("burst")}>Raffica · 9,99 €</button>
        <button type="button" className={mode === "custom" ? "order-tab selected" : "order-tab"} onClick={() => chooseMode("custom")}>Su misura · 24,99 €</button>
      </div>
      <form onSubmit={submit}>
        {mode !== "custom" ? <>
          <p className="order-hint">{mode === "burst" ? "Componi cinque azioni usando il catalogo ufficiale. Puoi mischiare aggiunte e rimozioni." : "Scegli uno dei 40 fastidi ufficiali da aggiungere, oppure un fastidio attivo da rimuovere."}</p>
          {actions.map((action, index) => <div className="action-row" key={index}>
            <div className="action-number">{String(index + 1).padStart(2, "0")}</div>
            <div className="action-fields">
              <label>Tipo di azione</label>
              <select value={action.kind} onChange={e => updateAction(index, { kind: e.target.value as Action["kind"], detail: "" })}>
                <option value="add">Aggiungi un fastidio</option>
                <option value="remove">Rimuovi un fastidio attivo</option>
              </select>
              <label>{action.kind === "add" ? "Scegli dal catalogo dei 40 fastidi" : "Fastidio attivo da rimuovere"}</label>
              {action.kind === "add" ? (
                <select value={action.detail} onChange={e => updateAction(index, { detail: e.target.value })} required>
                  <option value="">Seleziona un fastidio…</option>
                  {ANNOYANCES.map((annoyance, i) => <option value={annoyance} key={annoyance}>{i + 1}. {annoyance}</option>)}
                </select>
              ) : (
                <select value="" disabled>
                  <option value="">Elenco fastidi attivi non ancora collegato</option>
                </select>
              )}
              {action.kind === "remove" && <small>La rimozione sarà attivata quando il sito mostrerà i fastidi effettivamente attivi. Non sarà possibile rimuovere un fastidio già rimosso.</small>}
            </div>
          </div>)}
        </> : <>
          <p className="order-hint">Raccontaci la tua idea. Le proposte con persone o marchi richiedono autorizzazioni e diritti verificabili.</p>
          <label>Descrivi la proposta</label>
          <textarea value={proposal} onChange={e => setProposal(e.target.value)} placeholder="Descrivi cosa vorresti vedere nel mondo di Piero..." rows={4} maxLength={1200} required />
          <label>Persona, azienda o referente che presenta la proposta</label>
          <input value={identity} onChange={e => setIdentity(e.target.value)} placeholder="Nome e ruolo / azienda" required />
          <label className="consent-line"><input type="checkbox" checked={authorization} onChange={e => setAuthorization(e.target.checked)} /> Dichiaro di avere i diritti e le autorizzazioni necessarie per tutti i soggetti, marchi e materiali indicati. Accetto la verifica manuale prima dell'eventuale pubblicazione.</label>
        </>}
        <div className="order-bottom"><div><small>Totale previsto</small><strong>{price}</strong></div><button className="btn btn-dark" type="submit" disabled={!ready || (mode !== "custom" && actions.some(a => a.kind === "remove"))}>Prepara {mode === "burst" ? "la raffica" : mode === "custom" ? "la proposta" : "la mossa"} →</button></div>
        {notice && <p className="order-notice" role="status">{notice}</p>}
      </form>
    </div>
  </section>;
}
