/**
 * Everything Odyssy has made, in one list. The archive page, the command bar's search and
 * "Current projects" on the homepage all read from here. Journal posts are added automatically.
 */
export type Entry = {
  id: string;
  kind: "project" | "research";
  /** Shown beside the title, e.g. "Platform" or "Essay". */
  type: string;
  title: string;
  /** Used for sorting: 2026, 2026-07 or 2026-07-14. Leave out when the year isn't confirmed. */
  date?: string;
  /** Shown instead of the year in `date`. */
  when?: string;
  text: string;
  by?: string;
  links?: { href: string; label: string }[];
  /** Extra words that search should find. */
  keywords?: string;
  sample?: boolean;
  /** Set this to put a project under "Current projects" on the homepage. Give it a picture in components/Projects.tsx. */
  underway?: { state: string; body: string[]; links: { href: string; label: string }[] };
};

const medium = (slug: string) => [{ href: `https://medium.com/odyssy/${slug}`, label: "Read on Medium" }];
const past = (id: string) => ({ href: `/#history-${id}`, label: "See it in our history" });

const PROJECTS: Omit<Entry, "kind">[] = [
  {
    id: "refactory",
    type: "Collaborative AI",
    title: "The Refactory",
    date: "2026",
    text: "An open source system that turns a community’s chat, meetings, documents and code into shared context it can search and own.",
    links: [{ href: "https://refactory.superprism.io/", label: "Visit The Refactory" }],
    keywords: "superprism prism agents knowledge memory discord self-host",
    underway: {
      state: "In use at Raid Guild and DAOhaus",
      body: [
        "A community’s knowledge is scattered across chat, meetings, documents and code. The Refactory brings it into one place a group can search and own. AI agents help with requests and drafts, and people approve anything that matters.",
        "Open source, and communities can host it themselves.",
      ],
      links: [
        { href: "https://refactory.superprism.io/", label: "Visit The Refactory" },
        { href: "https://superprism.io/research/building-the-ai-enabled-guild", label: "Read how Raid Guild uses it" },
      ],
    },
  },
  {
    id: "workspace",
    type: "Collaborative AI",
    title: "Superprism workspace",
    when: "Now",
    text: "A place for distributed teams to work with AI together, with separate spaces that keep unrelated work from mixing.",
    links: [{ href: "https://superprism.io/", label: "Visit Superprism" }],
    keywords: "agents knowledge mcp local-first spaces artifacts",
    underway: {
      state: "In development",
      body: ["A place for distributed teams to work with AI together. Separate spaces keep unrelated work from mixing, and the group chooses what to keep."],
      links: [{ href: "https://superprism.io/", label: "Visit Superprism" }],
    },
  },
  {
    id: "openmachine",
    type: "Research studio",
    title: "The Open Machine",
    date: "2023",
    when: "Since 2023",
    text: "A cultural research studio working across technology and culture on open, ethical ways to coordinate. It publishes books, zines and essays, and hosts gatherings.",
    links: [{ href: "https://theopenmachine.net/", label: "Visit The Open Machine" }, past("openmachine")],
    keywords: "culture events protocols philosophy nonprofit metagov localism",
    underway: {
      state: "Since 2023",
      body: ["A cultural research studio that brings technologists, theorists, artists and organizers into unlikely alliances. It studies open, ethical ways to coordinate, and turns what it finds into books, zines, essays and gatherings."],
      links: [{ href: "https://theopenmachine.net/", label: "Visit The Open Machine" }],
    },
  },
  {
    id: "mindgraphs",
    type: "Peer-to-peer",
    title: "Mindgraphs",
    when: "Now",
    text: "A peer-to-peer way to discover and exchange minds: the knowledge gardens people and groups tend.",
    keywords: "webgraphs webrings p2p knowledge garden network",
    underway: {
      state: "In development",
      body: ["A peer-to-peer way to discover and exchange minds: the knowledge gardens people and groups tend. It’s built on webgraphs, the successor to webrings, where everyone picks their own links and nobody owns the map."],
      links: [],
    },
  },
  {
    id: "study",
    type: "Research study",
    title: "A study of our own process",
    date: "2027-01",
    when: "Jan 2027",
    text: "How does a self-governing team turn separate paths into shared knowledge? We’re making our own process the experiment.",
    links: [{ href: "/#process", label: "See how it works" }],
    keywords: "extitutional method diverge converge publish open source",
    underway: {
      state: "Starts January 2027",
      body: ["How does a self-governing team turn separate paths into shared knowledge? We’re making our own process the experiment, and open sourcing it as we go."],
      links: [{ href: "/#process", label: "See how it works" }],
    },
  },
  {
    id: "superprism",
    type: "Research lab",
    title: "Superprism",
    date: "2026",
    text: "Our research and development lab for collaborative AI. It studies how people and AI agents can build shared knowledge without giving up privacy or control.",
    links: [{ href: "https://superprism.io/", label: "Visit Superprism" }, past("superprism")],
    keywords: "agents refactory workspace",
  },
  {
    id: "guildguild",
    type: "Organization",
    title: "Guild Guild",
    date: "2024",
    text: "A guild for guilding. It gathers and shares what makes guilds work, and connects guilds across Ethereum.",
    links: [{ href: "https://guildguild.org/", label: "Visit Guild Guild" }, past("guildguild")],
    keywords: "guilds contributors funding",
  },
  {
    id: "publicnouns",
    type: "Funding",
    title: "Public Nouns",
    date: "2022-09",
    text: "A DAO that pays for public goods. Seven communities joined as founding members, and it paid out about 225 ETH.",
    links: [{ href: "https://publicnouns.wtf/", label: "Visit Public Nouns" }, past("publicnouns")],
    keywords: "grants nft auction private nouns",
  },
  {
    id: "moloch3",
    type: "Framework",
    title: "Moloch v3",
    date: "2022-02",
    text: "The third version of the open framework beneath DAOhaus, also called Baal. We helped develop it with people from many communities.",
    links: [{ href: "https://daohaus.club/moloch", label: "Read about Moloch v3" }, past("moloch3")],
    keywords: "baal dao smart contracts governance shamans ragequit",
  },
  {
    id: "raidguild",
    type: "Organization",
    title: "Raid Guild",
    date: "2019",
    text: "A product agency owned and run by its members. It builds its own ideas alongside client work, with a heavy focus on open source.",
    links: [{ href: "https://www.raidguild.org/", label: "Visit Raid Guild" }, past("raidguild")],
    keywords: "raidguild dao agency guild cohort",
  },
  {
    id: "orochi",
    type: "Organization",
    title: "Orochi DAO",
    date: "2019",
    text: "A DAO we helped launch so that groups could pool funds and sponsor events together.",
    links: [{ href: "https://github.com/odyssy-automaton/orochi-dao", label: "See the code" }],
    keywords: "devcon sponsorship moloch",
  },
  {
    id: "lasso",
    type: "Experiment",
    title: "LASSO",
    date: "2019-09",
    text: "A hackathon project that gave Moloch DAOs a legal wrapper, using Wyoming’s company law.",
    links: [{ href: "https://github.com/odyssy-automaton/lasso-web", label: "See the code" }],
    keywords: "legal wyoming llc",
  },
  {
    id: "daohaus",
    type: "Platform",
    title: "DAOhaus",
    date: "2019-08",
    text: "The platform that made starting and running a DAO simple. Built at ETHBerlin, where it won the community award, and used to launch more than 4,000 DAOs.",
    links: [{ href: "https://daohaus.club/", label: "Visit DAOhaus" }, past("daohaus")],
    keywords: "moloch governance launch summon",
  },
  {
    id: "dailywallet",
    type: "Partner project",
    title: "Daily Wallet",
    date: "2019-07",
    text: "A phone wallet for people in Venezuela, made with the Open Money Initiative. Money travels as a link in any messaging app, and it runs on very old Android phones.",
    keywords: "xdai omi payments mobile app",
  },
  {
    id: "metacartel",
    type: "Funding",
    title: "MetaCartel",
    date: "2019-07",
    text: "The first fork of Moloch DAO, co-founded with many others to fund early Ethereum apps, including Zapper, Gelato and Mintbase.",
    links: [{ href: "https://metacartel.org/", label: "Visit MetaCartel" }, past("metacartel")],
    keywords: "grants dao moloch",
  },
  {
    id: "pokemol",
    type: "App",
    title: "PokéMol",
    date: "2019-07",
    text: "“Pocket Moloch”, the first app for Moloch DAOs. It let members propose and vote from a phone.",
    links: [{ href: "https://github.com/odyssy-automaton/pocket-moloch", label: "See the code" }, past("pokemol")],
    keywords: "pocket moloch mobile governance",
  },
  {
    id: "gittron",
    type: "Funding",
    title: "Gittron",
    date: "2019-02",
    text: "Collectible robots made from GitHub repositories. The money goes to the people behind the code.",
    links: [{ href: "https://github.com/odyssy-automaton/od-gittron-web", label: "See the code" }, past("gittron")],
    keywords: "nft robots bots open source ethdenver",
  },
  {
    id: "wandercoin",
    type: "Experiment",
    title: "Wander Coin",
    date: "2018",
    text: "One coin, passed from person to person. The goal was to get it around the world without touching the same wallet twice.",
    links: [{ href: "https://github.com/odyssy-automaton/od-wander-coin", label: "See the code" }],
    keywords: "nft erc721 game theory",
  },
  {
    id: "odyssy",
    type: "Co-op",
    title: "Odyssy",
    date: "2016",
    text: "Where it all starts: a co-op around Ethereum and the future of work, with one shared wallet and income split evenly.",
    links: [past("odyssy")],
    keywords: "organism multisig",
  },
  {
    id: "dolo",
    type: "Education",
    title: "DOLO",
    text: "A decentralized open learning organization we started with a community of educators, to share courses and issue certificates learners can prove.",
    keywords: "learning school teaching",
  },
  {
    id: "daointerface",
    type: "Internal tool",
    title: "Odyssy’s DAO interface",
    text: "The app we built to run ourselves: one place to see proposals, payments and the history of our shared wallet.",
    keywords: "multisig governance treasury",
  },
  {
    id: "native",
    type: "Client work",
    title: "Native",
    text: "Research, design and development for an app that helps digital communities organize, reward their members and earn together.",
    keywords: "community tokens",
  },
  {
    id: "apprentio",
    type: "Client work",
    title: "Apprentio",
    text: "Website and product design for a blockchain apprenticeship that gives young people another path to a career.",
    keywords: "education youth ethdenver",
  },
  {
    id: "civic",
    type: "Partner project",
    title: "Civic",
    text: "Brand, interface design and style guide for Hack Oregon’s open source platform, which turns public data into stories anyone can read.",
    links: [{ href: "https://civicsoftwarefoundation.org/", label: "Visit Civic" }],
    keywords: "open data civic software foundation",
  },
  {
    id: "landapart",
    type: "Client work",
    title: "LandApart",
    text: "Name, brand and full product for a way to camp on private wild land, with an exhibition at TEDx in Denver.",
    keywords: "nature camping outdoors",
  },
  {
    id: "bookbuilder",
    type: "Platform",
    title: "BookBuilder",
    text: "Self-publishing software for writing, designing and printing a book from start to finish. A larger publisher bought it and kept us on to develop it.",
    keywords: "books publishing",
  },
];

const RESEARCH: Omit<Entry, "kind">[] = [
  {
    id: "intelligence-is-immanent",
    type: "Essay",
    title: "Intelligence is Immanent",
    date: "2026-10-23",
    by: "Ven Gist, for The Open Machine",
    text: "A process model of how minds, intelligence and knowledge come into being.",
    links: [{ href: "https://theopenmachine.net/transmissions/intelligence-is-immanent", label: "Read the essay" }],
    keywords: "philosophy ai simondon deleuze",
  },
  {
    id: "ai-enabled-guild",
    type: "Field report",
    title: "Building the AI-Enabled Guild",
    date: "2026-07-14",
    by: "Superprism",
    text: "How Raid Guild uses The Refactory for shared memory, knowledge and workflows, with specialized agents and human review.",
    links: [{ href: "https://superprism.io/research/building-the-ai-enabled-guild", label: "Read the report" }],
    keywords: "raidguild refactory agents",
  },
  {
    id: "nomad-web",
    type: "Essay",
    title: "Toward a Nomad Web",
    date: "2026-07-09",
    by: "Ven Gist, for The Open Machine",
    text: "The internet’s history as a long swing between open territory and capture, and what a freer web could look like.",
    links: [{ href: "https://theopenmachine.net/transmissions/toward-a-nomad-web", label: "Read the essay" }],
    keywords: "philosophy commons protocols deleuze booklet",
  },
  {
    id: "prism-comparison",
    type: "Report",
    title: "Prism vs OpenClaw and Hermes",
    date: "2026-05-29",
    by: "Superprism",
    text: "Where a shared workspace for a team fits beside agent gateways and personal AI assistants.",
    links: [{ href: "https://superprism.io/research/prism-vs-openclaw-and-hermes", label: "Read the report" }],
    keywords: "agents comparison memory",
  },
  {
    id: "refactory-daohaus",
    type: "Case study",
    title: "Refactory as a Human-Governed Maintenance Control Plane",
    date: "2026-05-28",
    by: "Superprism",
    text: "How DAOhaus used The Refactory to maintain its software with AI, while people made the decisions.",
    links: [{ href: "https://superprism.io/research/refactory-daohaus", label: "Read the case study" }],
    keywords: "agents open source",
  },
  {
    id: "introducing-guild-guild",
    type: "Article",
    title: "Introducing Guild Guild",
    date: "2024-09-30",
    by: "Ven Gist with seven co-contributors",
    text: "Guilds as collective power: why contributors organize, and what a guild for guilds could do for them.",
    links: [{ href: "https://paragraph.com/@guildguild/guild-guild", label: "Read the article" }],
    keywords: "guilds bargaining ethereum",
  },
  {
    id: "friends-of-the-outside",
    type: "Booklet",
    title: "Friends of the Outside",
    date: "2024",
    by: "Exeunt and Ven Gist, for The Open Machine",
    text: "Control, substrates and the afterlife of DAOs. A gonzo-style look at how DAOs meet the world outside them.",
    links: [{ href: "https://media.theopenmachine.net/media/friends-of-the-outside", label: "Get the booklet" }],
    keywords: "philosophy book",
  },
  {
    id: "ethereum-localism",
    type: "Book",
    title: "Ethereum Localism: Grounding the Future of Coordination",
    date: "2023",
    by: "Various contributors, including Ven Gist, for The Open Machine",
    text: "Essays on bringing the tools of decentralized coordination down to the scale of a place.",
    links: [{ href: "https://media.theopenmachine.net/media/ethereum-localism", label: "Get the book" }],
    keywords: "local portland bioregional essays collection",
  },
  { id: "one-pokemol", type: "Article", title: "One Pokemol to rule them all!", date: "2019-12-10", by: "Cooper Turley, for Odyssy", text: "How PokéMol opened DAOs to more people in the year they took off.", links: medium("one-pokemol-to-rule-them-all-adb65129953e"), keywords: "moloch dao app" },
  { id: "moloch-primer", type: "Guide", title: "Moloch Primer for Humans", date: "2019-10-02", by: "Ven Gist", text: "What a Moloch DAO is, where it came from and why it’s special, in plain words.", links: medium("moloch-primer-for-humans-9e6a4f258f78"), keywords: "dao beginner explainer" },
  { id: "dao-experiment", type: "Essay", title: "The DAO Experiment", date: "2019-10-02", by: "Dekan Brown", text: "Could a decentralized organization really work? What it means to share decisions and value with nobody in the middle.", links: medium("the-dao-experiment-2f62e11a6312"), keywords: "governance" },
  { id: "daohaus-bauhaus", type: "Article", title: "DAOHaus Bauhaus", date: "2019-09-01", by: "pΞTH, for Odyssy", text: "The story of DAOhaus’s first build at ETHBerlin, from late-night idea to working product.", links: medium("daohaus-bauhaus-b855cd9db19e"), keywords: "hackathon peth" },
  { id: "parpolity", type: "Essay", title: "Parpolity for the People: with Ethereum", date: "2019-03-22", by: "Dekan Brown", text: "What participatory politics could offer Ethereum’s arguments over governance.", links: medium("parpolity-for-the-people-with-ethereum-7ce1dd72164c"), keywords: "governance democracy" },
  { id: "nested-multisigs", type: "Article", title: "Nested Multisigs: or turtles all the way down", date: "2019-03-19", by: "Dekan Brown", text: "How we use shared wallets to run Odyssy’s money together, and what happens when one wallet holds another.", links: medium("nested-multisigs-or-turtles-all-the-way-down-61b56368f9a0"), keywords: "treasury gnosis" },
  { id: "hail-gittron", type: "Article", title: "Hail Open Source, Hail Gittron", date: "2019-02-18", by: "Ven Gist", text: "How a week of building before ETHDenver turned into robots that raise money for open source.", links: medium("hail-open-source-hail-gittron-ae50db8e7031"), keywords: "nft funding" },
  { id: "decentralize-education", type: "Essay", title: "How can decentralization help education", date: "2019-01-31", by: "Dekan Brown", text: "What decentralization is, and how it might look inside the education system.", links: medium("how-can-decentralization-help-education-3820416030df"), keywords: "learning school dolo" },
  { id: "wander-coin-journey", type: "Article", title: "Wander Coin: an ERC721 Journey", date: "2019-01-11", by: "Dekan Brown", text: "Notes from building a coin meant to bring new people into web3.", links: medium("wandercoin-a-erc721-journey-8566de08827"), keywords: "nft onboarding" },
  { id: "introducing-odyssy", type: "Article", title: "Introducing Odyssy and The Future of Work", date: "2018-09-21", by: "Ven Gist", text: "Who we are, and how we want to build together while working toward a better future of work.", links: medium("introducing-odyssy-and-the-future-of-work-d02c33e99a19"), keywords: "co-op" },
];

export const ARCHIVE: Entry[] = [
  ...PROJECTS.map((p) => ({ ...p, kind: "project" as const })),
  ...RESEARCH.map((r) => ({ ...r, kind: "research" as const })),
];

export const UNDERWAY = ARCHIVE.filter((e) => e.underway);

export const whenOf = (e: Entry) => e.when ?? e.date?.slice(0, 4) ?? "Before 2020";

/** Work underway comes first, in the order written above. The rest is newest first, with unconfirmed years last. */
export const byDate = (a: Entry, b: Entry) =>
  Number(!!b.underway) - Number(!!a.underway) || (a.underway ? 0 : (b.date ?? "0").localeCompare(a.date ?? "0"));
