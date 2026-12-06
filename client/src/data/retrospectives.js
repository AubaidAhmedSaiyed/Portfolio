export const RETROSPECTIVES_DATA = {
  homeSection: {
    heading: 'Retrospectives',
    subtext: 'What went wrong in my projects, what I learned, and what I do differently now.',
    lines: [
      'A metric that exports a fake 0 is worse than no metric. (NodeDB code review)',
      'Top 15 of 78, not Top 5. We built a strong model and told the story badly. (Harborline)'
    ],
    buttonText: 'Read all retrospectives',
    buttonLink: '/retrospectives'
  },
  pageTitle: 'Retrospectives',
  intro: 'Things I got wrong, what they taught me, and what I do differently now.',
  entries: [
    {
      id: 'nodedb-gauge',
      title: 'A gauge that always said 0',
      tag: 'Open source, Rust',
      whatHappened: 'I picked up an issue in NodeDB, a Rust database engine, where six per-database metrics had setters but no writers. I built a first version of a sampler to fill them (PR #386).',
      whatIGotWrong: 'I checked that the code compiled and that each setter had a caller. A maintainer showed me that several of the values I published were still constants, because the sources behind them were stubs or only tracked databases with a quota set. A metric can have a caller and still be fake.',
      whatIDoNow: "I don't call a metric done until a test shows its value moving under real input.",
      proof: [
        {
          label: 'NodeDB PR #386',
          url: 'https://github.com/NodeDB-Lab/nodedb/pull/386#event-35190576211'
        }
      ]
    },
    {
      id: 'nodedb-locks',
      title: "Don't take locks across planes",
      tag: 'Open source, systems design',
      whatHappened: 'My first version had a compaction code path on the Data Plane writing into a metrics registry that the Control Plane also locks while serving /metrics.',
      whatIGotWrong: 'I treated the registry as a plain shared object. The maintainer pointed out that a Data Plane core could stall behind a Prometheus scrape, and that only the bridge and event bus are meant to cross planes.',
      whatIDoNow: 'I ask who owns a piece of state and what thread or plane touches it before I wire anything to it. Hot-path code only updates its own counters, and a slower reader samples them.',
      proof: [
        {
          label: 'NodeDB PR #386',
          url: 'https://github.com/NodeDB-Lab/nodedb/pull/386'
        }
      ],
      outcomeNote: 'The PR was not merged. The maintainers completed the work themselves, and reading their version showed me how they split it.'
    },
    {
      id: 'harborline-story',
      title: 'We shipped a demo, not a story',
      tag: 'Hackathon, presentation',
      whatHappened: 'In the IBM BoB AI Innovation Hackathon we built Harborline, a port congestion forecasting and berth/crane optimisation tool for five Indian ports. We placed Top 15 of 78 shortlisted teams (from 200+ teams), and missed Top 5.',
      whatIGotWrong: 'This is my own view from comparing us with the winners. Our demo was rushed and had no narrative. We showed features in the order we built them, not the order a port operator would care about, and we never explained why the problem mattered.',
      whatIDoNow: 'I write the story first: who has the problem, what it costs them, and what changes with our tool. I build the demo around it and rehearse before the deadline.',
      proof: [
        {
          label: 'Harborline repo',
          url: 'https://github.com/AKNursumar/bob-ai-hackathon-BugHunters'
        }
      ]
    },
    {
      id: 'harborline-first-impressions',
      title: 'First impressions are part of the product',
      tag: 'Hackathon, UI',
      whatHappened: 'Same project, same event.',
      whatIGotWrong: 'The UI worked, but it didn\'t make a strong first impression. A judge sees the first screen for a few seconds before reading anything, and ours didn\'t say "serious tool for ports."',
      whatIDoNow: 'I decide what the first screen must communicate before building the rest, and I reserve time for UI polish instead of treating it as leftover work.',
      proof: [
        '[link to a 2-minute redo demo or a before/after screenshot, once you make one]'
      ]
    },
    {
      id: 'heed-opportunity',
      title: 'A real problem is not the same as a real opportunity',
      tag: 'Startup, product thinking',
      whatHappened: "I built HEED, a runtime enforcement layer for AI agents. A gateway intercepts each agent action, a policy engine decides to allow, block or ask for approval, and every decision is logged. It reached [exact stage] at InnoTech and went through the MakerFest'27 evaluation.",
      whatIGotWrong: "I got attached to the idea and kept building. The evaluators' questions showed that several companies already work on agent security, and I hadn't shown what made HEED different or which customer needed it.",
      whatIDoNow: 'I test assumptions before building more. I talk to potential users, run small experiments, and change direction when the evidence says so. I treat tough questions as more useful than praise.',
      proof: [
        {
          label: 'HEED repo',
          url: 'https://github.com/AubaidAhmedSaiyed/Heed'
        }
      ]
    }
  ]
};
