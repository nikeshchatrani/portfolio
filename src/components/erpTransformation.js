import React from 'react';
import CaseStudyPage, { Section, Cards, Flow } from './caseStudyPage';
import { ScreenGallery, ReceivablesScreen, CommandCenterScreen, AssistantScreen } from './caseStudyScreens';

const stats = [
  ['6', 'product suites unified into one ERP experience'],
  ['5', 'person design pod I led: four senior designers plus myself'],
  ['100s', 'of government agencies in the multi-quarter rollout pipeline'],
  ['1', 'shared pattern library adopted across every module']
];

const role = [
  { tag: 'Strategy', title: 'One product language', text: 'Set the UX vision and interaction model for a from-scratch, multi-module ERP, turning personas and jobs-to-be-done into one product language before a line of UI was final.' },
  { tag: 'Scaling', title: 'One shared release calendar', text: 'Directed design across finance, procurement, utility billing, payroll and budgeting, coordinating a distributed pod.' },
  { tag: 'Audit and consistency', title: 'From findings to a tracked backlog', text: 'Ran an end-to-end visual audit of every module, turned findings into a tracked design-debt backlog, and closed the gap with one reusable pattern library.' },
  { tag: 'Customer-facing', title: 'Feedback that shaped the roadmap', text: 'Represented design at the annual customer conference and in private-preview sessions, running feedback loops that shaped roadmap and positioning.' }
];

const operatingModel = [
  { title: 'UX embedded in daily dev workflow', text: 'Designers sit with engineering daily, giving real-time feedback as screens are built.' },
  { title: 'Daily cross-module UX audit standup', text: 'A standing review across every module, closing design tickets directly.' },
  { title: 'Design work tracked to release', text: 'Every UX fix is a labelled ticket against the actual release.' },
  { title: 'Persona-based, JTBD-driven demos', text: 'End-to-end walkthroughs that mirror real customer presentations and surface gaps early.' }
];

const pod = [
  'Design Manager (me)',
  'Senior Designer: Finance and Budgeting',
  'Senior Designer: Procurement and Vendors',
  'Senior Designer: Utility Billing and Payroll',
  'Senior Designer: Platform and Patterns'
];

const phases = [
  ['Phase 1', 'Vision', 'Positioning and UX vision locked'],
  ['Phase 2', 'Operating model', 'Design operating model overhaul'],
  ['Phase 3', 'Private preview', 'Private preview begins'],
  ['Phase 4', 'Launch', 'General Availability'],
  ['Phase 5', 'Rollout', 'Rollout across agencies']
];

const wins = [
  ['Day 2', 'A first customer processed live payments within two days of go-live, with history migrated using AI-assisted tooling'],
  ['100%', 'Reconciliation across all migrated utility accounts at cutover, with zero AR variance overnight'],
  ['1 demo', 'A prospect demo landed extremely well, straight into an implementation plan']
];

const pillars = [
  { title: 'Consistency by design', text: 'One pattern library promoted into the core design system, instead of five modules re-solving the same problem.' },
  { title: 'Embedded, not siloed', text: 'Designers sat inside daily engineering workflows instead of reviewing finished screens after the fact.' },
  { title: 'Customer truth over opinion', text: 'Conference and private-preview sessions replaced internal debate with direct customer evidence.' },
  { title: 'Speed with guardrails', text: 'Tracked design tickets and automated UX tests kept pace high without losing quality control.' }
];

const next = [
  { title: 'Public payment portal', text: 'One place for residents to pay any bill, with permitting and licensing payments joining unified receivables.' },
  { title: 'Inventory management launch', text: 'Warehouse, reorder and mobile field workflows, fully integrated with the general ledger.' },
  { title: 'Continued agency rollout', text: 'A rollout dashboard tracks go-lives quarter by quarter, with weekly cross-functional governance.' },
  { title: 'My next chapter', text: 'Extending the same consistency and customer validation playbook to additional product areas.' }
];

function ERPTransformation() {
  return (
    <CaseStudyPage
      eyebrow="Enterprise ERP · Design leadership"
      title="One design team. Six product lines. One ERP."
      lede="The ERP programme unified finance, budgeting, procurement, utility billing, payroll and HR onto one shared data model and one design language. I led design strategy, cross-module consistency and customer validation end to end, from the first pattern audit to General Availability."
      stats={stats}
    >
      <Section
        eyebrow="The challenge"
        title="Government ERP was built in pieces"
        lede="Procurement, financials, billing and budgeting ran as separate systems that didn’t share data. Vendor records duplicated, fund balances drifted, and every report meant an export and a manual cleanup."
      >
        <div className="lp-grid lp-g2 cs-block">
          <div className="lp-ba lp-before">
            <h4>Before: legacy govtech ERP</h4>
            <ul>
              <li>Disconnected procurement, financial and billing systems</li>
              <li>Duplicate vendors; fund balances out of sync</li>
              <li>Batch cycles, exports and manual reformatting</li>
              <li>Reconciliation eats staff time; approvals stall</li>
            </ul>
          </div>
          <div className="lp-ba lp-now">
            <h4>After: unified ERP</h4>
            <ul>
              <li>One shared data model for vendor, fund and chart of accounts</li>
              <li>Payments post instantly to the correct fund</li>
              <li>Real-time statements, drillable to the source</li>
              <li>Leaders see performance without rebuilding a report</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section eyebrow="My role" title="Design leadership across the full programme">
        <Cards items={role} />
      </Section>

      <Section eyebrow="Team and operating model" title="How we scaled design across five teams">
        <div className="lp-card lp-mandate">
          <h3>The design pod</h3>
          <ul className="cs-list cs-list-ink">
            {pod.map(person => <li key={person}>{person}</li>)}
          </ul>
        </div>
        <Cards items={operatingModel} />
      </Section>

      <Section
        eyebrow="Consistency at scale"
        title="One pattern library for every module"
        lede="Five teams were moving fast and independently, so backgrounds, CTA placement and form layouts drifted apart. I audited every module, then consolidated the fixes into a single ERP pattern library built on the existing design system."
      >
        <div className="lp-grid lp-g2 cs-block">
          <article className="lp-card lp-stat">
            <b>19+</b>
            <span>consistency tickets logged and tracked to release in the first two weeks of the audit</span>
          </article>
          <article className="lp-card">
            <ul className="cs-list">
              <li>Standardised forms, pickers and empty states</li>
              <li>Promoted validated patterns to the org-wide standard</li>
              <li>Automated UX tests catch pattern drift in CI</li>
            </ul>
          </article>
        </div>
      </Section>

      <Section eyebrow="Product in action" title="The experience, module by module">
        <ScreenGallery items={[
          [ReceivablesScreen, 'AR/CR unified workflow: staff view'],
          [CommandCenterScreen, 'Role-based dashboard across the ERP'],
          [AssistantScreen, 'Guided close and reconciliation']
        ]} />
      </Section>

      <Section eyebrow="Results" title="From private preview to statewide scale">
        <Flow steps={phases} />
        <div className="lp-grid lp-g3">
          {wins.map(([value, text]) => (
            <article className="lp-card lp-stat" key={value}>
              <b>{value}</b>
              <span>{text}</span>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Impact and recognition" title="What leadership said">
        <div className="lp-grid lp-g2 cs-block">
          <article className="lp-card cs-quote-card">
            <p className="lp-quote">“Over the past year, Dhanashree built a strong UX team from the ground up and led them to deliver outstanding work, especially on the ERP programme.”</p>
            <p>Senior leadership feedback</p>
          </article>
          <article className="lp-card cs-quote-card">
            <p className="lp-quote">“This is truly a team effort. I’m really proud of what we’re building together, especially across the UX team.”</p>
            <p>Senior leadership feedback</p>
          </article>
        </div>
      </Section>

      <Section eyebrow="What made it work" title="Four pillars behind the programme">
        <Cards items={pillars} />
      </Section>

      <Section eyebrow="What’s next" title="Scaling the platform and my own scope">
        <Cards items={next} columns={4} />
      </Section>
    </CaseStudyPage>
  );
}

export default ERPTransformation;
