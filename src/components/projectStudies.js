import React from 'react';
import CaseStudyPage, { Section, Cards, Flow, Figure, Tags } from './caseStudyPage';
import EkycHero from '../img/projects/ekyc/hero.jpg';
import EkycBefore1 from '../img/projects/ekyc/before-1.jpg';
import EkycBefore2 from '../img/projects/ekyc/before-2.jpg';
import EkycBefore3 from '../img/projects/ekyc/before-3.jpg';
import EkycWireframes from '../img/projects/ekyc/wireframes.jpg';
import EkycFinal from '../img/projects/ekyc/final.jpg';
import EkycOutcome from '../img/projects/ekyc/outcome.jpg';
import DssHero from '../img/projects/dss/hero.jpg';
import DssStoryboard from '../img/projects/dss/storyboard.jpg';
import DssJourneyMap from '../img/projects/dss/journey-map.jpg';
import DssWhiteboard from '../img/projects/dss/whiteboard.jpg';
import DssFlow from '../img/projects/dss/flow.jpg';
import DssOld from '../img/projects/dss/old.jpg';
import DssNew from '../img/projects/dss/new.jpg';
import WudsHero from '../img/projects/design-system/hero.jpg';
import WudsProcess from '../img/projects/design-system/request-process.jpg';
import WudsUtilities from '../img/projects/design-system/utilities.jpg';
import WudsComponents from '../img/projects/design-system/components.jpg';
import NavEmpathy from '../img/projects/maximus-pro/empathy.jpg';
import NavPersona from '../img/projects/maximus-pro/persona.jpg';
import NavWireframes from '../img/projects/maximus-pro/wireframes.jpg';
import NavTesting from '../img/projects/maximus-pro/testing.jpg';
import NavBikers1 from '../img/projects/maximus-pro/bikers-1.jpg';
import NavBikers2 from '../img/projects/maximus-pro/bikers-2.jpg';
import NavBikers3 from '../img/projects/maximus-pro/bikers-3.jpg';
import NavBikers4 from '../img/projects/maximus-pro/bikers-4.jpg';
import TimesheetHero from '../img/projects/timesheet/hero.jpg';
import TimesheetWireframe1 from '../img/projects/timesheet/wireframe-1.jpg';
import TimesheetWireframe2 from '../img/projects/timesheet/wireframe-2.jpg';
import TimesheetFinal from '../img/projects/timesheet/final.jpg';

function List({ items }) {
  return <ul className="cs-list">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

// Shows whole photos side by side: each takes width in proportion to its shape, so the row fills the page.
function Photos({ items }) {
  return (
    <div className="cs-photos">
      {items.map(([src, ratio, alt, caption]) => (
        <div key={src} style={{ flexGrow: ratio }}><Figure src={src} alt={alt} caption={caption} /></div>
      ))}
    </div>
  );
}

function EKYC() {
  return (
    <CaseStudyPage
      theme="wu"
      eyebrow="Western Union · Identity verification · June to August 2021"
      title="eKYC: making it easy to prove who you are"
      lede="Know Your Customer (KYC) checks are an integral part of any financial organisation. With more customers verifying online during the pandemic, we redesigned the document upload experience so people could get verified and send money without hassle."
      stats={[
        ['34% → 98%', 'completion rate within three months of the EU launch'],
        ['60%', 'of customers using eKYC on web and mobile were rejected before the redesign'],
        ['4.8 / 5', 'user rating for the web experience'],
        ['4.5 / 5', 'user rating for the mobile experience']
      ]}
      hero={<Figure src={EkycHero} alt="Redesigned document upload on desktop and mobile" />}
    >
      <Section
        eyebrow="My role"
        title="Lead UX designer"
        lede="I identified pain points, drew insights from user research and narrowed down the use cases, so that customers could complete each step easily and in less time. I worked with the Product Owner, Copywriter, Brand, Development, and Legal and Compliance teams to validate business and user goals."
      />

      <Section eyebrow="Process" title="How we worked">
        <Flow steps={[
          ['1', 'Define', 'The problem statement'],
          ['2', 'Diagnose', 'Reasons for failure'],
          ['3', 'Explore', 'Options to optimise the experience'],
          ['4', 'Validate', 'Designs with engineering and business'],
          ['5', 'Test', 'With real users'],
          ['6', 'Release', 'And measure the outcome']
        ]} />
      </Section>

      <Section
        eyebrow="The problem"
        title="Why documents were being rejected"
        lede="Customers verifying online were rejected far more often than those visiting a retail agent, which stopped them sending money."
      >
        <Tags items={['Document without signature', 'No documents attached', 'Third-party ID', 'Incomplete document', 'Front or back missing', 'Poor quality image', 'Wrong document type', 'Bank statement required', 'Expired ID']} />
        <div className="lp-grid lp-g3 cs-block">
          <Figure src={EkycBefore1} alt="Previous screen listing the documents required" />
          <Figure src={EkycBefore2} alt="Previous screen for uploading a driving licence" />
          <Figure src={EkycBefore3} alt="Previous screen for uploading a passport" />
        </div>
        <p className="lp-caption">The previous upload screens.</p>
      </Section>

      <Section
        eyebrow="Early explorations"
        title="Guide the customer at every step"
        lede="Based on the research, we broke the information into steps. The aim was to support customers as they found and uploaded each document, with a scalable solution that could later use OCR for faster verification."
      >
        <Cards items={[
          { title: 'Capture in the app', points: ['Choose a document from the list', 'Capture the front and back with the camera', 'See tips, examples and reasons for rejection'] },
          { title: 'Continue on mobile', points: ['Send a link to a mobile number', 'Open the link on the phone', 'Take a picture or upload one from the gallery'] }
        ]} />
        <Figure
          src={EkycWireframes}
          alt="Wireframes for listing, uploading and reviewing documents"
          caption="Wireframes explored fewer steps, less time on task and clearer instructions."
        />
      </Section>

      <Section eyebrow="Final designs" title="Scalable, accessible and inclusive">
        <Figure src={EkycFinal} alt="Final mobile designs for uploading identity documents, including an error state" />
      </Section>

      <Section
        eyebrow="User testing"
        title="What users said"
        lede="We tested with customers in different regions on usertesting.com. Every participant completed the KYC journey, and quickly."
      >
        <div className="lp-grid lp-g2 cs-block">
          <article className="lp-card cs-quote-card">
            <p className="lp-quote">“I thought the steps are easy to follow. It was nicely displayed with visual images for me to follow and I was able to identify what I needed to show for my ID.”</p>
            <p>App user</p>
          </article>
          <article className="lp-card cs-quote-card">
            <p className="lp-quote">“Very easy design, pretty good and clear. It was simple to us. So even people who are less web professional would be able to use the website. And I don’t think they would struggle.”</p>
            <p>Web user</p>
          </article>
        </div>
        <Cards items={[
          { title: 'What worked', points: ['Easy to follow and navigate', 'Helpful illustrations and clear instructions', 'A sense of security, without feeling overcrowded'] },
          { title: 'What to improve', points: ['Say whether documents are stored for future transfers', 'Allow partial uploads', 'Show the time required and the transfer expiry more clearly'] }
        ]} />
      </Section>

      <Section
        eyebrow="Results and outcomes"
        title="From 34% to 98% completion"
        lede="We reached a 98% completion rate, up from 34%, within three months of launching in the EU. The journey used existing Western Union components in a completely new experience. It was then scaled across several regions and built into other KYC journeys."
      >
        <Figure src={EkycOutcome} alt="The new experience on a laptop, rated 4.8 out of 5, and on a phone, rated 4.5 out of 5" />
      </Section>
    </CaseStudyPage>
  );
}

function DSS() {
  return (
    <CaseStudyPage
      theme="wu"
      eyebrow="Western Union · Digital Self-Service Portal · July to August 2023"
      title="Verification done in three simple steps"
      lede="The business wanted customers at partner kiosks to verify themselves and send money in minutes, then to scale the experience globally on a separate verification portal. It is available on the Western Union France and UK verification portals."
      stats={[
        ['48 h → 40 s', 'to receive a verification response'],
        ['6 → 3', 'steps in the end-to-end journey'],
        ['10 → 6 min', 'for a customer to complete the task'],
        ['84%', 'success rate within 45 days at retail partners in France']
      ]}
      hero={<Figure src={DssHero} alt="Welcome screen of the Digital Self-Service Portal" narrow />}
    >
      <Section
        eyebrow="My role"
        title="Lead UX designer"
        lede="I defined the real problems, shaped a journey that was easy to understand and designed a solution that could scale."
      />

      <Section eyebrow="UX process" title="Simple and fast">
        <Cards columns={3} items={[
          { title: 'Identify', text: 'We found a drop-off rate of 38%, with customers unable to verify themselves.' },
          { title: 'Simplify and optimise', text: 'We simplified the journey and the steps for uploading documents, and cut the verification response time.' },
          { title: 'Reuse and test', text: 'To meet a tight timeline, we integrated the redesigned KYC experience into the journey.' }
        ]} />
      </Section>

      <Section
        eyebrow="Early explorations"
        title="Storyboarding the customer journey"
        lede="Storyboards showed how it felt to wait in a queue to transfer money, only to be asked for verification. The journey map made the pain points clear and helped me convince stakeholders to cut verification from 48 hours to 40 seconds."
      >
        <div className="lp-grid lp-g2 cs-block cs-top">
          <Figure src={DssStoryboard} alt="Hand-drawn storyboard of a customer sending money from a kiosk" caption="Storyboard: John needs to pay a home loan instalment on the 5th of every month." />
          <Figure src={DssJourneyMap} alt="Customer journey map from discovery to outcome" caption="Journey map comparing the old and new verification experience." />
        </div>
      </Section>

      <Section
        eyebrow="User journey flow"
        title="From six steps to three"
        lede="Based on what we observed, we simplified the end-to-end journey from six steps to three. I worked with Engineering, the Product Owner and the Copywriter to make it as intuitive as possible."
      >
        <Figure src={DssFlow} alt="Flow from the kiosk to the portal, ending in ID upload" caption="Customers scan a QR code or receive an SMS at the kiosk, then verify on the portal." />
        <Figure src={DssWhiteboard} alt="Whiteboard sketch of the kiosk and portal flow" caption="The first version, worked out on a whiteboard." narrow />
      </Section>

      <Section
        eyebrow="Old and new"
        title="Verified while still at the kiosk"
        lede="A deep link, sent as a QR code or SMS, takes customers straight to the portal, where they can verify themselves on a phone or desktop."
      >
        <div className="lp-grid lp-g2 cs-block">
          <div className="lp-ba lp-before">
            <h4>Before</h4>
            <List items={['Customers had to go away and complete verification elsewhere', 'About 10 minutes to complete the steps', '48 hours to receive a verification response']} />
          </div>
          <div className="lp-ba lp-now">
            <h4>After</h4>
            <List items={['Customers verify themselves instantly from the kiosk', '6 minutes to complete the task', '40 seconds to receive a verification response', '94% of customers could complete their transfer right away']} />
          </div>
        </div>
        <Figure src={DssOld} alt="Screens from the previous verification experience" caption="The old experience." />
        <Figure src={DssNew} alt="Six screens of the new verification experience, from welcome to completion" caption="The new experience, from welcome to verified." />
      </Section>

      <Section
        eyebrow="Results and outcomes"
        title="Launched in France, then scaled to the UK"
        lede="The new experience launched first with retail partners in France, where the success rate reached 84% in 45 days and kept rising as early technical errors were fixed. The same solution was then scaled to other markets, including retail partners in the UK."
      />
    </CaseStudyPage>
  );
}

function WUDS() {
  return (
    <CaseStudyPage
      theme="wu"
      eyebrow="Western Union · Design system · 2022"
      title="One design system for every Western Union product"
      lede="New products were about to be built by different teams, and each needed to feel equally familiar and trustworthy. The existing design system covered only part of the website, so we rebuilt it to scale across products before redesigning web and app."
      hero={<Figure src={WudsHero} alt="Input fields, reward cards, list items and buttons from the design system" />}
    >
      <Section
        eyebrow="My role"
        title="Planning, defining and testing the system"
        lede="I helped plan the system, and identified, defined and tested its elements. A visual expert worked with us to refine and assemble each utility, component and style guide."
      >
        <Tags items={['Planning and estimation', 'Onboard UI specialist', 'Identify components', 'Study use cases', 'Design variations', 'Test accessibility', 'Feasibility check', 'Test with designers', 'Create a style guide', 'Maintenance and governance']} />
      </Section>

      <Section eyebrow="The problem" title="Teams working in silos">
        <Cards items={[
          { title: 'What was the issue?', text: 'Different projects often worked in silos, with little attention to the workflows that cut across groups. This led to redundant and inconsistent designs.' },
          { title: 'How could we solve it?', points: ['Validate components for accessibility', 'Provide a UX style guide for using them', 'Keep pace with new use cases and features'] }
        ]} />
      </Section>

      <Section eyebrow="Why a design system" title="Four reasons to invest">
        <Cards items={[
          { title: 'Shared vision', points: ['Designs are vetted', 'Less time spent discussing each new piece of design work', 'Approval is needed only once per set'] },
          { title: 'Optimised design', points: ['Built on the best ideas and best practices', 'Solutions are usability tested', 'Reuse leaves more time to optimise each component', 'Teams think through uses and structure more thoroughly'] },
          { title: 'Consistency', points: ['Without a system, every designer creates a different solution', 'Inconsistency can appear anywhere, from page flow to button names', 'Shared frameworks raise quality and reduce design and build time'] },
          { title: 'Faster design and development', points: ['Components, page layouts and style specifications are ready to use', 'Designers pull components from the library to create accurate layouts', 'Developers match layout and behaviour exactly', 'Components are already tested, so testing takes less time'] }
        ]} />
      </Section>

      <Section
        eyebrow="Key elements"
        title="Design, documentation and code"
        lede="We split our goals into steps, so that we could complete both the design and the development of the whole system."
      >
        <Cards columns={3} items={[
          { title: 'Design', points: ['UI kit', 'Animation', 'Assets'] },
          { title: 'Documentation', points: ['Style guide', 'Accessibility'] },
          { title: 'Code', points: ['Component library', 'Design system portal'] }
        ]} />
      </Section>

      <Section eyebrow="Planning" title="Delivered in phases" lede="Planning in phases helped us reach each milestone, with animation, accessibility and development running in parallel.">
        <Flow steps={[
          ['Phase 1 · End of Feb 2022', 'Foundations', 'UI kit library, style guide, master templates and content'],
          ['Phase 2 · 3 months', 'Animation and accessibility', 'Runs in parallel with development'],
          ['Phase 2–3 · 5–6 months', 'Development', 'Component library and design system portal'],
          ['Phase 3 · Post-development', 'Maintenance', 'Ongoing maintenance and governance']
        ]} />
      </Section>

      <Section
        eyebrow="What we built"
        title="6 utilities and 22 components"
        lede="Listing every utility and component helped us estimate our timelines. Any new component goes through a set request process, to keep designs scalable and high quality."
      >
        <Cards items={[
          { title: 'Utilities', text: 'Colours, spacing, typography, shadow, opacity and grid.' },
          { title: 'Components', text: 'Icons, flags, loaders, timelines, toggle switch, country of origin, radio button, pop-up and pull-up sheet, segmented control, messages, input field, filter, disclaimers, checkbox, buttons, bottom app tab bar, badges, and header and footer. Progress bar, tiles, lists and accordions were in progress.' }
        ]} />
        <Figure src={WudsProcess} alt="Flowchart from a new component request to going live" caption="How a new component is requested, designed, reviewed and released." />
      </Section>

      <Section
        eyebrow="UI library"
        title="Built on atomic design"
        lede="We followed Brad Frost’s atomic design approach, which gave a clear structure to our utilities, components, sections, master templates and pages."
      >
        <div className="lp-grid lp-g2 cs-block">
          <Figure src={WudsUtilities} alt="Style guide page for spacing" caption="Utilities style guide." />
          <Figure src={WudsComponents} alt="Style guide page for buttons" caption="Components style guide." />
        </div>
      </Section>

      <Section eyebrow="The value" title="What a design system returns">
        <div className="lp-grid lp-g3 cs-block">
          {[
            ['135%', 'average ROI of design and development'],
            ['80%', 'faster design and development'],
            ['50%', 'faster design to development handoff']
          ].map(([value, text]) => (
            <article className="lp-card lp-stat" key={value}><b>{value}</b><span>{text}</span></article>
          ))}
        </div>
        <article className="lp-card cs-block">
          <p className="lp-quote">“Using a design system will keep you on budget by keeping your design and code overhead low, while still allowing you to grow and evolve your application.”</p>
          <p>Design Systems Handbook, DesignBetter by InVision</p>
        </article>
      </Section>
    </CaseStudyPage>
  );
}

const bikerInsights = [
  ['Profile', 'Usually keep one biking-related profile image. Many are photographers and food lovers.', 'Each rider has a role and responsibility within the group.', 'Let riders sign up for a role, such as mechanic or doctor, so that others can reach them.'],
  ['Achievement', 'Take pride in reaching as many destinations as possible, and compare speed with distance on every ride.', 'Value returning safely with everyone. Many see measuring speed as a risk.', 'Measure achievements by destinations visited.'],
  ['Planning', 'Like exploring offbeat places and new routes, and use ratings to plan the next ride.', 'Know what others ride, and take their suggestions when planning.', 'Rate a rider and their trips, to build trust before joining a group.'],
  ['Community', 'Reviews and shared hobbies help them welcome and connect with new riders.', 'Welcome new riders, usually through existing members.', 'Support invitations through friends, and show each rider’s level.'],
  ['Safety', 'Train themselves to fix a bike that breaks down mid-ride.', 'Some take care of medical emergencies during the ride.', 'Offer a safety check once everyone is back from a ride.']
];

function NavApp() {
  return (
    <CaseStudyPage
      theme="moto"
      eyebrow="KPIT · MaximusPro · IoT and mobility · 2019"
      title="A navigation app built around bikers"
      lede="MaximusPro is an app and connected device that helps bikers plan, navigate and ride together. We interviewed bikers and tested the redesigned app with them, to build the most suitable navigation app for serious riders."
      stats={[
        ['95%', 'direct success in task testing'],
        ['14', 'mid-level to pro bikers interviewed'],
        ['0%', 'bounce rate'],
        ['41%', 'misclick rate']
      ]}
      hero={(
        <Photos items={[
          [NavBikers1, 430 / 572, 'Solo biker setting out on a ride', 'A pro biker, about to set off for Kerala.'],
          [NavBikers2, 488 / 303, 'Group of pro bikers with the research team', 'Pro bikers who helped shape the Rides section.']
        ]} />
      )}
    >
      <Section
        eyebrow="Goals"
        title="Understand the ride before the interface"
        lede="We wanted to understand the challenges bikers face on long rides, how they measure performance, the profile they keep within their groups and the digital support they look for."
      >
        <Cards items={[
          { title: 'What we wanted to learn', points: ['Challenges faced during the ride', 'How bikers interact with the new app screens', 'What makes up a biker’s profile', 'The overall experience and its pain points', 'How they respond to new design ideas'] },
          { title: 'How we ran it', points: ['User interviews and Maze testing', 'Bangalore, February to March 2019', 'Two hours per group', '14 bikers, mid to high level', 'Handwritten notes, photographs and prototype tests'] }
        ]} />
      </Section>

      <Section eyebrow="Research process" title="From script to observations">
        <Flow steps={[
          ['1', 'Script', 'Outline the topics to cover'],
          ['2', 'Persona', 'Define who to interview, by goals and pain points'],
          ['3', 'Questionnaire', 'Prepare a short set of questions'],
          ['4', 'Interview', 'Meet shortlisted bikers'],
          ['5', 'Observations', 'Note responses, emotions and pain points']
        ]} />
        <Cards items={[
          { title: 'Interview script', points: ['Recent rides, and the challenges of planning and riding', 'How they celebrate and measure achievements', 'What they do with past rides', 'How they follow other bikers’ rides and itineraries', 'How trust is built between bikers', 'The information they need at hand while riding'] },
          { title: 'Testing script', points: ['Test the prototype on Maze', 'How did it feel to use the screens?', 'How easy was it to complete the task?', 'Feedback on the visuals'] }
        ]} />
      </Section>

      <Section eyebrow="Empathy maps" title="What bikers say, think, feel and do">
        <Figure src={NavEmpathy} alt="Handwritten empathy maps for a mid-level biker and a pro biker" caption="Empathy maps for mid-level and pro bikers." />
      </Section>

      <Section
        eyebrow="Persona"
        title="Darney, pro biker and group rider"
        lede="Personas helped us understand bikers’ behaviour, and the pain points to consider carefully while designing their biking experience."
      >
        <div className="cs-persona cs-block">
          <Figure src={NavPersona} alt="Biker in riding gear on a motorcycle" />
          <article className="lp-card">
            <p className="lp-quote">“I want to explore places in the most reliable and convenient way.”</p>
            <p>55, married, works in finance. Enjoys photography, exploring and biking.</p>
          </article>
        </div>
        <Cards items={[
          { title: 'Characteristics and behaviour', points: ['Manages and leads a group of bikers', 'Patient, and always plans well before a ride', 'Likes long-distance destinations', 'Worries when he loses touch with co-bikers'] },
          { title: 'Goals', points: ['Plan a long group trip seamlessly', 'Track co-bikers throughout the trip', 'Reach a mechanic quickly in an emergency'] },
          { title: 'Frustrations', points: ['Hard to follow weather conditions during the ride', 'Cannot find nearby service centres or mechanics', 'Loses navigation in low-network areas', 'Difficult to manage expenses within the group'] },
          { title: 'We must', points: ['Give relevant information to plan a trip with ease', 'Provide mechanic, medical and emergency contacts', 'Record and display information when it is needed', 'Keep group members in touch'] }
        ]} />
      </Section>

      <Section
        eyebrow="Research analysis"
        title="Two kinds of biker, different motivations"
        lede="Insights from the interviews helped us narrow down the use cases for the app."
      >
        <div className="cs-table cs-block">
          <table>
            <thead><tr><th>Theme</th><th>Mid-level group bikers</th><th>Pro group and solo bikers</th><th>Insight</th></tr></thead>
            <tbody>
              {bikerInsights.map(([theme, ...cells]) => (
                <tr key={theme}><th scope="row">{theme}</th>{cells.map(cell => <td key={cell}>{cell}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section eyebrow="Key areas" title="Where the app could help most">
        <Tags items={['Types of destination', 'Mechanics and doctors on call', 'Buying and selling rides', 'Biker-friendly stopovers', 'Rating a biker by trips covered', 'Performance by speed', 'Destination recommendations', 'Safety check between bikers', 'Weather conditions', 'Refer a biker']} />
      </Section>

      <Section
        eyebrow="Initial wireframes"
        title="Sketched, then tested straight away"
        lede="We shortlisted the use cases, defined the feature list and sketched it, so that we could check our understanding with bikers immediately."
      >
        <Figure src={NavWireframes} alt="Paper sketches of route, ride statistics and biker list screens" />
      </Section>

      <Section
        eyebrow="User testing"
        title="Results from Maze"
        lede="Bikers paired a device, browsed their ride log and planned a ride using the new design. Average task times ranged from 16 to 61 seconds."
      >
        <Figure src={NavTesting} alt="Maze results with success rate, time and heat maps for each task" />
      </Section>

      <Section eyebrow="Takeaways" title="What we learnt on the road">
        <Cards items={[
          { title: 'Research set the direction', text: 'Early research defined the exact requirements, and testing at every interval validated our understanding.' },
          { title: 'One platform for the group', text: 'We aimed to build a navigation ecosystem where bikers can track, communicate and collaborate.' },
          { title: 'Room to grow', text: 'The journey could scale to larger groups across the country, helping bikers make new connections.' },
          { title: 'Price mattered', text: 'Bikers appreciated the experience, but the cost of the device (₹9,999) was not acceptable to them.' }
        ]} />
        <Photos items={[
          [NavBikers3, 548 / 411, 'Research team with an existing user and a motorcycle', 'An existing user who tested the new ride log.'],
          [NavBikers4, 530 / 418, 'Mid-level bikers around a table', 'Mid-level bikers, who focused us on new riders.']
        ]} />
      </Section>
    </CaseStudyPage>
  );
}

function Timesheet() {
  return (
    <CaseStudyPage
      theme="timesheet"
      eyebrow="Enterprise software · Timesheets · 2017"
      title="Enterprise timesheet application"
      lede="One application where employees and managers track time every day, so that managers can map billable work and record attendance in the same place."
      hero={<Figure src={TimesheetHero} alt="Weekly timesheet with hours and approval status by project" />}
    >
      <Section
        eyebrow="My role"
        title="UX expert in a team of two"
        lede="I worked with a visual specialist to design this desktop application from scratch, with help from a business analyst, engineering and internal stakeholders who supported testing."
      />

      <Section eyebrow="Objective" title="Four goals for the application">
        <Cards items={[
          { title: 'Track employee productivity', text: 'Track working hours with flexible timesheet approvals, and make payroll easier by tracking costs across projects.' },
          { title: 'Simplify absence management', text: 'Help employees follow company policy by customising leave entitlements, approvals and required working hours.' },
          { title: 'Streamline employee attendance', text: 'Record accurate time to assess overtime costs, with simple workflows for special cases, such as automatically checking employees out for the day.' },
          { title: 'Synchronise with attendance devices', text: 'Save time by integrating with biometric or RFID devices, and manage all attendance data in one central place.' }
        ]} />
      </Section>

      <Section eyebrow="What we did" title="From requirements to testing">
        <Tags items={['Requirement gathering', 'Mind mapping', 'Defining features and use cases', 'Drawing user journeys', 'Visual design', 'Testing with real users']} />
        <h3 className="cs-subhead">Screen flow for employees</h3>
        <Flow steps={[
          ['1', 'Log in', ''],
          ['2', 'App home', ''],
          ['3', 'Timesheet home', ''],
          ['4', 'Add or edit', ''],
          ['5', 'Submit for approval', '']
        ]} />
        <h3 className="cs-subhead">Screen flow for managers</h3>
        <Cards columns={3} items={[
          { title: 'Timesheet', text: 'List of employees down the hierarchy, then view a timesheet.' },
          { title: 'Approval', text: 'Approval list of direct employees, then view a timesheet.' },
          { title: 'Task master', text: 'Add or edit the global task list, then save tasks for every project.' }
        ]} />
        <div className="lp-grid lp-g2 cs-block">
          <Figure src={TimesheetWireframe1} alt="Wireframe of the weekly timesheet" caption="Wireframe: weekly timesheet." />
          <Figure src={TimesheetWireframe2} alt="Wireframe of project approval for managers" caption="Wireframe: project approval for managers." />
        </div>
      </Section>

      <Section eyebrow="Final designs" title="One portal for time, tasks and approvals">
        <Figure src={TimesheetFinal} alt="Final screens for daily entry, the global task list, project setup and the weekly view" />
      </Section>

      <Section
        eyebrow="Impact and result"
        title="Live on the internal company portal"
        lede="The application considered every likely scenario, including edge cases. Employees could record their time, and managers could track and maintain records in one portal. It removed the errors and tedious tasks people faced before, and earned great feedback from stakeholders."
      />
    </CaseStudyPage>
  );
}

const studies = { ekyc: EKYC, dss: DSS, wuds: WUDS, navApp: NavApp, timesheet: Timesheet };

export default studies;
