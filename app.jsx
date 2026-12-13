import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';

const stages = [
  {name:'Dispatch', icon:'phone', title:'Capture the crew update.', input:'Pickup location, incident type and crew notes', work:'Open a case and turn the crew update into a shared record for the other bots.', output:'Case record and ambulance assignment'},
  {name:'Hospital match', icon:'hospital', title:'Check who can receive the patient.', input:'Case requirements and hospital readiness', work:'Compare suitable hospitals by capacity and travel time. Request acceptance from the receiving team.', output:'Accepted destination and preparation requirements'},
  {name:'Routing', icon:'route', title:'Keep the arrival time current.', input:'Ambulance location, destination and road conditions', work:'Plan the route and share a revised arrival estimate when traffic or a road closure changes the journey.', output:'Route and estimated time of arrival'},
  {name:'Hospital alert', icon:'bell', title:'Give each team the update it needs.', input:'Accepted destination, crew update and arrival estimate', work:'Send separate updates to reception, critical care and the on-call specialist. Track their replies.', output:'Team acknowledgements and preparation tasks'},
  {name:'Resources', icon:'drop', title:'Follow up on outstanding resources.', input:'Preparation tasks and resource requests from the care team', work:'Check room, equipment and blood availability. Route shortages to approved partners and record their replies.', output:'Readiness confirmations or open issues'},
  {name:'Handover', icon:'check', title:'Close the loop at arrival.', input:'Arrival, team acknowledgements and resource status', work:'Summarize the handover for the receiving team and share an arrival update with the family.', output:'Handover record and arrival update'}
];

const paths = {
  phone:'M22 16.9v3a2 2 0 0 1-2.2 2A18 18 0 0 1 4 6.2 2 2 0 0 1 6 4h3l2 5-2 1.8a13 13 0 0 0 4.2 4.2L15 13l5 2z',
  hospital:'M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16M2 21h20M9 21v-5h6v5M12 6v6m-3-3h6',
  route:'M7 6h10a4 4 0 0 1 0 8H7a3 3 0 0 0 0 6h9M7 6l3-3M7 6l3 3m6 8 3 3-3 3',
  bell:'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4',
  drop:'M12 2c4 5 7 8 7 13a7 7 0 0 1-14 0c0-5 3-8 7-13zM9 16a3 3 0 0 0 3 3',
  check:'M20 6 9 17l-5-5',
  arrow:'M4 12h15m-6-6 6 6-6 6',
  cross:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z'
};

function Icon({name, size=22}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}

function HeroArt() {
  return <div className="hero-art" aria-hidden="true">
    <div className="orbit orbit-outer"/><div className="orbit orbit-inner"/>
    <div className="scene">
      <div className="platform">
        <div className="route-segment route-first"/><div className="route-segment route-second"/><div className="route-segment route-third"/>
        <div className="map-pin pickup"><Icon name="phone"/></div><div className="map-pin destination"><Icon name="hospital" size={33}/></div>
        <div className="map-pin progress-pin"><Icon name="arrow" size={17}/></div>
      </div>
    </div>
    <div className="art-label art-top"><Icon name="hospital" size={19}/><span>Receiving team<small>Hospital pre-alert</small></span></div>
    <div className="art-label art-bottom"><Icon name="route" size={19}/><span>Ambulance route<small>Shared arrival estimate</small></span></div>
  </div>;
}

const completedTasks = [
  ['Recorded the Bandra West pickup and the crew update.', 'Assigned the ambulance and shared the case with the hospital-matching bot.'],
  ['Checked facilities against the critical care request.', 'Ruled out a closer facility with no receiving capacity.', 'Recorded acceptance from Harbour Medical Centre.'],
  ['Compared travel times to the accepted hospital.', 'Shared the selected route with the ambulance crew.', 'Sent the 12-minute ETA to the receiving team.'],
  ['Sent arrival and handover details to reception.', 'Asked critical care to prepare the room.', 'Alerted the on-call specialist and recorded team acknowledgements.'],
  ['Confirmed the critical care room was ready.', 'Recorded that the on-call specialist was ready.', 'Confirmed blood availability with the blood bank.'],
  ['Recorded the ambulance arrival.', 'Received the hospital team’s handover acknowledgement.', 'Sent the family an arrival update.']
];

const caseChanges = [
  ['Crew update received', 'Ambulance assigned', 'Dispatch opened the case.'],
  ['Hospital accepted', 'Harbour Medical Centre', 'The receiving team accepted the case.'],
  ['Route shared', '12 min to arrival', 'The ambulance and hospital have the same ETA.'],
  ['Teams notified', 'Reception · Critical care · Specialist', 'Each team received its own preparation request.'],
  ['Readiness confirmed', 'Room · Specialist · Blood availability', 'The receiving team can see which resources are ready.'],
  ['Handover acknowledged', 'Arrival recorded', 'The receiving team and family have the arrival update.']
];

function CaseCard({active}) {
  const [label, value, description] = caseChanges[active];
  return <aside className="case-card" aria-label="Example shared case">
    <div className="case-card-head"><span><Icon name="cross" size={17}/> Shared case</span><small>Example</small></div>
    <div className="case-update" key={active}><span className="case-status"><i/>{label}</span><strong>{value}</strong><p>{description}</p></div>
    <div className="case-task-list" key={`tasks-${active}`}>
      <h4>Completed in this example</h4>
      <ul>{completedTasks[active].map(task => <li key={task}><span><Icon name="check" size={14}/></span>{task}</li>)}</ul>
    </div>
    <div className="case-card-foot"><span>Pickup</span><strong>Bandra West</strong></div>
  </aside>;
}
function Workflow() {
  const [active, setActive] = useState(0);
  const stage = stages[active];

  return <section className="workflow wrap" id="workflow">
    <div className="section-intro"><p className="eyebrow">BOT WORKFLOW</p><h2>One update sets six bots in motion.</h2><p>Choose any bot to see what it gets, what it does and what it passes on.</p></div>
    <div className="flow-layout">
      <div className="crew-source"><span className="stage-icon"><Icon name="phone" size={19}/></span><div><strong>One crew update</strong><p>Pickup in Bandra West. Critical care team requested.</p></div></div>
      <ol className="stage-list" aria-label="Bot workflow steps">
        {stages.map((item, index) => <li key={item.name} className={index <= active ? 'reached' : ''}>
          <button type="button" className={index === active ? 'current' : ''} aria-pressed={index === active} onClick={() => setActive(index)}><span className="stage-icon"><Icon name={item.icon} size={19}/></span><span className="step-name">{item.name}</span></button>
        </li>)}
      </ol>
      <div className="detail"><div className="handoff-content">
        <div aria-live="polite" aria-atomic="true"><div className="slide" key={stage.name}><span className="detail-icon"><Icon name={stage.icon} size={26}/></span><p className="eyebrow">{stage.name} bot</p><h3>{stage.title}</h3><p>{stage.work}</p>
          <dl><div><dt>Input</dt><dd>{stage.input}</dd></div><div><dt>Passes on</dt><dd>{stage.output}</dd></div></dl></div>
        </div>
        <CaseCard active={active}/></div><div className="slide-nav"><span>Step {active + 1} of {stages.length}</span><div className="step-meter" aria-hidden="true">{stages.map((item, index) => <i key={item.name} className={index <= active ? "filled" : ""}/>)}</div><div><button type="button" aria-label="Previous bot" disabled={active === 0} onClick={() => setActive(active - 1)}><span className="back"><Icon name="arrow" size={18}/></span></button><button type="button" aria-label="Next bot" disabled={active === stages.length - 1} onClick={() => setActive(active + 1)}><Icon name="arrow" size={18}/></button></div></div>
      </div>
    </div>
  </section>;
}

function App() {
  return <>
    <header><nav className="wrap" aria-label="Main navigation"><a className="brand" href="#home"><img src="logo.svg" width={38} height={38} alt=""/> Golden Hour</a><div className="links"><a href="#home">Overview</a><a href="#coordination">What it does</a><a href="#workflow">Bot workflow</a></div><a className="nav-action" href="#workflow">Explore the bots <Icon name="arrow" size={16}/></a></nav></header>
    <main id="home">
      <section className="hero wrap"><div className="hero-copy"><p className="eyebrow"><span className="dot"/> MUMBAI · EMERGENCY COORDINATION</p><h1>Care gets ready<br/><em>on the way.</em></h1><p className="hero-description">The ambulance crew sends one update. Six bots use it to find a hospital, alert the care team and check what is ready before arrival.</p><a className="primary" href="#workflow">Explore the bot workflow <Icon name="arrow" size={19}/></a></div><HeroArt/></section>
      <section className="coordination" id="coordination"><div className="wrap coordination-inner"><div><p className="eyebrow">BEFORE THE AMBULANCE ARRIVES</p><h2>What the bots coordinate</h2></div><div className="features">
        <article><Icon name="hospital"/><h3>Receiving capacity</h3><p>Check whether a hospital can accept the case and provide the requested care.</p></article>
        <article><Icon name="route"/><h3>Arrival updates</h3><p>Share the route and keep the receiving team informed when the ETA changes.</p></article>
        <article><Icon name="bell"/><h3>Team preparation</h3><p>Give each team its own tasks and follow up when a resource is unavailable.</p></article>
      </div></div></section>
      <Workflow/>
    </main>
    <footer className="wrap"><a className="brand" href="#home"><img src="logo.svg" width={38} height={38} alt=""/> Golden Hour</a><span>Emergency coordination · Mumbai</span><a href="https://github.com/DHRUV-SAVE21/Singularity">Project &amp; contact ↗</a></footer>
  </>;
}
createRoot(document.querySelector('#root')).render(<App />);
