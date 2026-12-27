import React from 'react';
import Navigation from './navigation';
import '../styles/leadership.scss';
import ConferencePhoto from '../img/leadership-ogconf.jpeg';
import LeadershipPhoto from '../img/leadership-training.jpeg';
import TeamPhoto from '../img/leadership-team.jpeg';

const stats = [
  ['7–10', 'builders on a team that grew with the modules it owns, concept through launch'],
  ['1', 'central function: product and design on one shared design system'],
  ['Build + support', 'we build with engineers, own implementations and join customer support'],
  ['On stage', 'work shown at company conferences and in private previews']
];

const changes = [
  {
    tag: 'Team',
    title: 'A team with real, end-to-end ownership',
    text: 'Scaled from a small group to larger modules, including procurement-to-payment, financials, and HR and payroll. Each person owns a module from concept to launch, next to engineering, not downstream of it.'
  },
  {
    tag: 'System',
    title: 'One centralised design system',
    text: 'From product-by-product patterns to one shared component and pattern library, kept in step with coded components. A named owner governs patterns, and accessibility fixes ship once, everywhere.'
  },
  {
    tag: 'AI',
    title: 'Building with AI and for AI',
    text: 'AI across research, ideation, prototyping, code and testing. We also build the AI experiences themselves.'
  },
  {
    tag: 'Delivery',
    title: 'No handoff, shared ownership',
    text: 'We work with engineers on the final result, adjust in the repository and raise pull requests.'
  }
];

const steps = [
  ['01', 'Conceptualise', 'AI-assisted research, customer hypotheses, scope'],
  ['02', 'Design', 'Flows and screens on the shared system'],
  ['03', 'Develop', 'Prototype on real components, build in the repo'],
  ['04', 'Test', 'Accessibility checks, review with customers and engineers'],
  ['05', 'Launch', 'Implementation, support and feedback back into scope']
];

const roles = [
  ['AR', 'AI Research Strategist', 'AI-assisted research, synthesis and playbooks. Validates hypotheses with customers and presents findings to stakeholders.'],
  ['PD', 'Product Design Engineer', 'Takes a module from concept to launch: designs on the shared system, builds with AI, raises PRs and ships, so fixes do not wait for a dev sprint.'],
  ['SD', 'Systems Designer', 'The component library, accessibility compliance, code alignment and pattern governance.'],
  ['DL', 'Design Lead', 'Product and design strategy, AI adoption, process governance and partnership with product and engineering leadership.']
];

const customerQuotes = [
  ['Product feedback', '“This is awesome.”', 'A city government · City Treasurer, after a presentation of the new ERP. The city is moving forward with an implementation plan.'],
  ['Product feedback', '“It shouldn’t be that hard… especially if you’re not finance.”', 'A coastal town government · Senior Systems Accountant, on why they are evaluating alternatives. Self-service for non-finance users is the requirement we build to.'],
  ['Design feedback', '“I think the design matches pretty much what we sent over.”', 'A state agency · Chief Financial Officer, reviewing an early payables and procurement mock-up.'],
  ['Design feedback', '“The user interface is better, it is cleaner and more obvious.”', 'A state human services agency · Procurement Officer, comparing our procurement product with other tools.']
];

const gaps = [
  ['Pattern gaps slow teams down', 'ip', 'In progress', 'Shared system now live in AI design tools, with layout templates added. Next: a dedicated pattern owner and a prioritised issue log.'],
  ['Too many tools in parallel', 'ip', 'In progress', 'One system-aligned path from design to production code. Next: set handoff criteria and retire the unsupported prototyping tool.'],
  ['Our effort is hard to see', 'pr', 'Proposed', 'A light tracking taxonomy in our work-tracking tool, linked to feature epics, so research, build and review show up in sprint reporting.'],
  ['Little protected focus time', 'pr', 'Proposed', 'Fewer recurring calls, held on set days, to leave uninterrupted build time.']
];

const reflections = [
  ['Earn scope with shipped outcomes', 'Leaders extend trust faster when they can see progress and react to it.'],
  ['Build the platform before you scale the team', 'A shared component library gives a growing team one language.'],
  ['Own the whole loop, concept to launch', 'Building with engineers and meeting customers surfaces problems in days, not releases.'],
  ['Put the gaps on the roadmap', 'Naming what is not working turns it into a request you can take upward.']
];

function Leadership() {
  return (
    <div className="leadership-page">
      <Navigation />
      <main className="leadership-content">
        <div className="leadership-wrap">
          <section className="lp-section lp-hero">
            <p className="lp-eye">Product and design leadership</p>
            <h1>Building the product and the team that builds it</h1>
            <p className="lp-lede">I was trusted to build a product and design team in our R&amp;D centre, take on larger parts of the platform, and make design one central function. This is how we conceptualise, design, develop, test and launch together, what it changed for customers, and what is still open.</p>
            <p className="lp-by">Dhanashree Chatrani · Senior Manager, Product Engineering, OpenGov · Enterprise software for government</p>
            <div className="lp-grid lp-g4 lp-stat-grid">
              {stats.map(([value, description]) => (
                <article className="lp-card lp-stat" key={value}>
                  <b>{value}</b>
                  <span>{description}</span>
                </article>
              ))}
            </div>
          </section>

          <section className="lp-section">
            <p className="lp-eye">The starting point</p>
            <h2>Product and design effort was spread thin and handed off late</h2>
            <div className="lp-grid lp-g2">
              <article className="lp-card">
                <h3>The context</h3>
                <p className="lp-mute">Public-sector software is dense. Finance, procurement, HR and payroll each carry years of rules, and customers compare us with incumbents they find hard to use.</p>
              </article>
              <article className="lp-card">
                <h3>The problem</h3>
                <p className="lp-mute">Effort sat in separate product areas with different patterns and tools, and a handoff step where intent got lost.</p>
              </article>
            </div>
            <div className="lp-card lp-mandate">
              <h3>My mandate</h3>
              <p>US leadership gave me room to start differently in our R&amp;D centre, as two jobs: <b>build a team</b> that could own real product surface end to end, and <b>build the operating model</b> that lets one team ship work that looks and behaves like one product.</p>
            </div>
          </section>

          <section className="lp-section">
            <p className="lp-eye">What changed</p>
            <h2>Four moves that turned design into a build function</h2>
            <div className="lp-grid lp-g2">
              {changes.map(change => (
                <article className="lp-card" key={change.tag}>
                  <span className="lp-tag">{change.tag}</span>
                  <h3>{change.title}</h3>
                  <p className="lp-mute">{change.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="lp-section">
            <p className="lp-eye">Ways of working</p>
            <h2>From a linear handoff to one build loop</h2>
            <p className="lp-lede lp-lede-small">The same people now carry an idea from concept to launch.</p>
            <div className="lp-flow">
              {steps.map(([number, title, text]) => (
                <article className="lp-step" key={number}>
                  <i>{number}</i>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <div className="lp-grid lp-g2">
              <div className="lp-ba lp-before">
                <h4>Before</h4>
                <ul>
                  <li>Manual research, then design in one tool</li>
                  <li>A separate prototyping step</li>
                  <li>Engineers rebuild from static screens</li>
                </ul>
              </div>
              <div className="lp-ba lp-now">
                <h4>Now</h4>
                <ul>
                  <li>AI-assisted research and synthesis</li>
                  <li>Design on the shared system, with rapid generation</li>
                  <li>Prototypes on real components that engineers take to production</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="lp-section">
            <p className="lp-eye">How I lead</p>
            <h2>Roles that grow with the work</h2>
            <p className="lp-lede lp-lede-small">As AI changed how we build, I defined four role profiles so people can grow in a direction and managers can plan for it. Each person maps to one or more, with a growth plan.</p>
            <div className="lp-grid lp-g2">
              {roles.map(([initials, title, description]) => (
                <article className="lp-card lp-role" key={initials}>
                  <span className="lp-role-icon">{initials}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="lp-section">
            <p className="lp-eye">Customer impact</p>
            <h2>What customers say about the product and the experience</h2>
            <p className="lp-lede lp-lede-small">Excerpts from recorded customer calls and meetings.</p>
            <div className="lp-grid lp-g2">
              {customerQuotes.map(([tag, quote, attribution]) => (
                <article className="lp-card" key={quote}>
                  <span className="lp-tag">{tag}</span>
                  <p className="lp-quote">{quote}</p>
                  <p>{attribution}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="lp-section">
            <p className="lp-eye">The team and visibility</p>
            <h2>The people, the leaders who backed it, and the stage</h2>
            <p className="lp-lede lp-lede-small">I present what we build at company conferences and customer meetings, alongside product and engineering. Putting the team in the room with customers raised what the company expects of design: ownership of outcomes, not decoration.</p>
            <div className="lp-grid lp-g2 lp-photo-grid">
              <figure className="lp-photo-card">
                <img className="lp-photo" src={TeamPhoto} alt="Product design team gathered together outdoors" />
                <figcaption className="lp-caption">My team alongside product design leaders.</figcaption>
              </figure>
              <figure className="lp-photo-card">
                <img className="lp-photo" src={LeadershipPhoto} alt="OpenGov leaders at a leadership training event" />
                <figcaption className="lp-caption">Leadership training with fellow leaders.</figcaption>
              </figure>
            </div>
            <figure className="lp-photo-card lp-feature-photo">
              <img className="lp-photo" src={ConferencePhoto} alt="OpenGov team and customers together in Chicago after OGConf 2026" />
              <figcaption className="lp-caption">OGConf 2026: Post-conference fun in Chicago with customers and the team.</figcaption>
            </figure>
          </section>

          <section className="lp-section">
            <p className="lp-eye">Honest status</p>
            <h2>What we are improving, and how</h2>
            <p className="lp-lede lp-lede-small">A case study that only lists wins is not useful to the next leader. These are the gaps we know about.</p>
            <div className="lp-card lp-gap-list">
              {gaps.map(([title, statusClass, status, description]) => (
                <div className="lp-gap" key={title}>
                  <b>{title}</b>
                  <span className={`lp-pill ${statusClass}`}>{status}</span>
                  <p>{description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="lp-section">
            <p className="lp-eye">Reflection</p>
            <h2>What I learnt and carry forward</h2>
            <div className="lp-grid lp-g4">
              {reflections.map(([title, description]) => (
                <article className="lp-card" key={title}>
                  <h3>{title}</h3>
                  <p className="lp-mute lp-reflection-copy">{description}</p>
                </article>
              ))}
            </div>
          </section>

          <footer className="lp-footer">Dhanashree Chatrani · Senior Manager, Product Engineering, OpenGov</footer>
        </div>
      </main>
    </div>
  );
}

export default Leadership;
