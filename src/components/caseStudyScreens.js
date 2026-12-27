import React from 'react';
import '../styles/case-study.scss';

// Illustrative product screens. All names and figures are generic sample data.

function Row({ label, value, tone }) {
  return (
    <div className="cs-row">
      <span>{label}</span>
      {tone ? <em className={`cs-chip ${tone}`}>{value}</em> : <b>{value}</b>}
    </div>
  );
}

export function ReceivablesScreen() {
  return (
    <div className="cs-screen">
      <strong>Receivables workflow</strong>
      <Row label="Invoice 1042" value="Posted" tone="ok" />
      <Row label="Invoice 1043" value="Review" tone="wip" />
      <Row label="Invoice 1044" value="Posted" tone="ok" />
    </div>
  );
}

export function CommandCenterScreen() {
  return (
    <div className="cs-screen">
      <strong>Command Centre</strong>
      <div className="cs-bars"><i /><i /><i /><i /><i /></div>
      <Row label="Pending approvals" value="12" tone="wip" />
    </div>
  );
}

export function AssistantScreen() {
  return (
    <div className="cs-screen">
      <strong>AI assistant</strong>
      <p className="cs-bubble me">Why is fund 210 out of balance?</p>
      <p className="cs-bubble">Two payments posted after cutoff. Review and reconcile?</p>
    </div>
  );
}

export function CardDashboardScreen() {
  return (
    <div className="cs-screen">
      <strong>Purchase Cards</strong>
      <div className="cs-kpis">
        <span>Balance<b>$18,420</b></span>
        <span>Pending<b>2</b></span>
        <span>Awaiting<b>1</b></span>
      </div>
      <Row label="41 of 41" value="Matched" tone="ok" />
    </div>
  );
}

export function CardApprovalScreen() {
  return (
    <div className="cs-screen">
      <strong>Approvals</strong>
      <Row label="Video calls" value="$199.90" />
      <Row label="Receipt" value="Matched" tone="ok" />
      <div className="cs-actions"><span className="primary">Approve</span><span>Return</span></div>
    </div>
  );
}

function Ledger({ title, rows }) {
  return (
    <div className="cs-screen">
      <strong>{title}</strong>
      {rows.map(([date, amount]) => <Row key={`${date}${amount}`} label={date} value={amount} />)}
    </div>
  );
}

export function LedgerScreen() {
  return <Ledger title="Ledger transactions" rows={[['12/23', '$80.00'], ['12/23', '$20.00'], ['12/24', '$25.00']]} />;
}

export function BankScreen() {
  return <Ledger title="Bank transactions" rows={[['12/24', '$80.00'], ['12/23', '$20.00'], ['12/24', '$25.00']]} />;
}

export function ScreenGallery({ items }) {
  return (
    <>
      <div className={`lp-grid ${items.length === 3 ? 'lp-g3' : 'cs-g2'} cs-block`}>
        {items.map(([Screen, title, text]) => (
          <figure className="cs-figure" key={title}>
            <Screen />
            <figcaption><b>{title}</b>{text && <> {text}</>}</figcaption>
          </figure>
        ))}
      </div>
      <p className="lp-caption">Illustrative screens with generic data.</p>
    </>
  );
}

const previews = {
  'erp-transformation': [ReceivablesScreen, CommandCenterScreen],
  'purchase-cards': [CardDashboardScreen, CardApprovalScreen],
  'bank-reconciliation': [LedgerScreen, BankScreen]
};

export function ScreenPreview({ id }) {
  return (
    <div className="cs-preview">
      {previews[id].map((Screen, index) => <Screen key={index} />)}
    </div>
  );
}
