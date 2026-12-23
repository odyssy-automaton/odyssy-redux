import { COLORS } from "./site";

/** One slide each. `id` picks the picture in components/HistoryArt.tsx; `color` marks the slide on the timeline. */
export type HistoryEntry = {
  id: string;
  date: string;
  name: string;
  text: string;
  figure?: { value: string; label: string };
  color: string;
};

export const HISTORY: HistoryEntry[] = [
  {
    id: "odyssy",
    date: "2016",
    name: "Odyssy",
    text: "We form a co-op around Ethereum and the future of work. Client income goes into one shared wallet and is split evenly. The trust that builds becomes the seed of everything after.",
    figure: { value: "10+", label: "years as a self-governing team" },
    color: COLORS.yellow,
  },
  {
    id: "gittron",
    date: "Feb 2019",
    name: "Gittron",
    text: "A playful way to fund open source, built in the week before ETHDenver. GitHub repositories become collectible robots, and the money goes to the people behind the code.",
    figure: { value: "$20K+", label: "to open source projects" },
    color: COLORS.sand,
  },
  {
    id: "metacartel",
    date: "Jul 2019",
    name: "MetaCartel",
    text: "The first fork of Moloch DAO, co-founded with many others. While most Ethereum funding goes to protocol research, MetaCartel backs the first apps, including Zapper, Gelato and Mintbase.",
    figure: { value: "$1M+", label: "in funding approved, to 2026" },
    color: COLORS.lavender,
  },
  {
    id: "pokemol",
    date: "2019",
    name: "PokéMol",
    text: "Short for “Pocket Moloch”: the first app for Moloch DAOs. We build it so MetaCartel can propose and vote from a phone, then open source it for every other Moloch DAO.",
    color: COLORS.crimson,
  },
  {
    id: "daohaus",
    date: "Aug 2019",
    name: "DAOhaus",
    text: "Everyone wants to launch a DAO, and few can. We build DAOhaus at ETHBerlin and win the community award. It becomes the main way to start a Moloch DAO and to run it afterwards. Open source, of course.",
    figure: { value: "4,000+", label: "DAOs launched, Dec 2026" },
    color: COLORS.yellow,
  },
  {
    id: "raidguild",
    date: "Late 2019",
    name: "Raid Guild",
    text: "The next evolution of Odyssy. Running on a Moloch DAO lets a small team grow into a much larger self-organized product agency. It builds its own ideas alongside client work, with a heavy focus on open source.",
    figure: { value: "141", label: "members, Apr 2022" },
    color: COLORS.crimson,
  },
  {
    id: "moloch3",
    date: "Feb 2022",
    name: "Moloch v3",
    text: "We help develop the third version of the open framework beneath DAOhaus. Groups can now change their own rules after launch and extend their DAO with add-ons.",
    figure: { value: "$416M", label: "moved through DAOhaus DAOs, to Sep 2022" },
    color: COLORS.lavender,
  },
  {
    id: "publicnouns",
    date: "Sep 2022",
    name: "Public Nouns",
    text: "A DAO that pays for public goods, the useful things everyone shares and few people fund. Seven communities join as founding members.",
    figure: { value: "225 ETH", label: "paid out by 2026, worth about $560,000 when paid" },
    color: COLORS.crimson,
  },
  {
    id: "openmachine",
    date: "2023",
    name: "The Open Machine",
    text: "A cultural research studio that invokes unlikely alliances across technology and culture to advance ethical, open forms of coordination. Its research becomes books, zines and gatherings, from Portland to Istanbul.",
    color: COLORS.sand,
  },
  {
    id: "guildguild",
    date: "2024",
    name: "Guild Guild",
    text: "A guild for guilding. It gathers and shares what makes guilds work, supports the people who build and organize them, and connects guilds across Ethereum so contributors can bargain and fund their work together.",
    color: COLORS.yellow,
  },
  {
    id: "superprism",
    date: "2026",
    name: "Superprism",
    text: "Our lab for collaborative AI publishes its first research, and its open source system, The Refactory, is in use at Raid Guild and DAOhaus.",
    color: COLORS.crimson,
  },
];
