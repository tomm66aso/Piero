"use client";

import { useMemo, useState } from "react";

type Action = { kind: "add" | "remove"; detail: string };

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
    : actions.length === count && actions.every(a => a.detail.trim().length >= 3), [mode, proposal, identity, authorization, actions, count]);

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
          <p className="order-hint">{mode === "burst" ? "Componi cinque azioni. Puoi mischiare aggiunte e rimozioni." : "Scegli se aggiungere un fastidio o rimuoverne uno attivo."}</p>
          {actions.map((action, index) => <div className="action-row" key={index}>
            <div className="action-number">{String(index + 1).padStart(2, "0")}</div>
            <div className="action-fields">
              <label>Tipo di azione</label>
              <select value={action.kind} onChange={e => updateAction(index, { kind: e.target.value as Action["kind"], detail: "" })}>
                <option value="add">Aggiungi un fastidio</option>
                <option value="remove">Rimuovi un fastidio attivo</option>
              </select>
              <label>{action.kind === "add" ? "Descrivi il fastidio da aggiungere" : "Quale fastidio vuoi rimuovere?"}</label>
              {action.kind === "add"
                ? <input value={action.detail} onChange={e => updateAction(index, { detail: e.target.value })} placeholder="Es. Piero sente una mosca ronzare..." maxLength={180} required />
                : <input value={action.detail} onChange={e => updateAction(index, { detail: e.target.value })} placeholder="Scrivi il nome del fastidio attivo" maxLength={180} required />}
              {action.kind === "remove" && <small>La rimozione sarà disponibile solo se il fastidio risulta ancora attivo al momento della conferma.</small>}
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
        <div className="order-bottom"><div><small>Totale previsto</small><strong>{price}</strong></div><button className="btn btn-dark" type="submit" disabled={!ready}>Prepara {mode === "burst" ? "la raffica" : mode === "custom" ? "la proposta" : "la mossa"} →</button></div>
        {notice && <p className="order-notice" role="status">{notice}</p>}
      </form>
    </div>
  </section>;
}
