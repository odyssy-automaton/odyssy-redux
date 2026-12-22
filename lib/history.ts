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
    text: "Dekan Brown, Sam Kuhlmann and Ven Gist form a co-op. Client income goes into a shared wallet and is split evenly, whatever each person’s role.",
    figure: { value: "3", label: "people, no boss" },
    color: COLORS.yellow,
  },
  {
    id: "gittron",
    date: "Feb 2019",
    name: "Gittron",
    text: "A playful way to fund open source. GitHub repositories become collectible robots, and the money goes to the people who maintain the code.",
    color: COLORS.sand,
  },
  {
    id: "metacartel",
    date: "Jul 2019",
    name: "MetaCartel",
    text: "With many others, we co-found a community that pools money to back early Ethereum apps. Zapper, Gelato and Mintbase are among its first grantees.",
    figure: { value: "$1M+", label: "in funding approved, to 2026" },
    color: COLORS.lavender,
  },
  {
    id: "daohaus",
    date: "Aug 2019",
    name: "DAOhaus",
    text: "MetaCartel needed a better way to use its DAO, a group that manages shared money and decisions through rules in code. So we built one, then opened it up so anyone could launch their own.",
    figure: { value: "4,000+", label: "DAOs launched, Dec 2026" },
    color: COLORS.yellow,
  },
  {
    id: "raidguild",
    date: "Late 2019",
    name: "Raid Guild",
    text: "Leftover grant money helps start an agency owned and run by its members. Self-organization becomes a daily way of doing client work.",
    figure: { value: "141", label: "members, Apr 2022" },
    color: COLORS.crimson,
  },
  {
    id: "moloch3",
    date: "Feb 2022",
    name: "Moloch v3",
    text: "We help develop the third version of the open framework beneath DAOhaus. Groups can now change their own rules after launch.",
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
    text: "A non-profit studio for essays, books, zines and events on open protocols and culture, from Boulder to Istanbul to Buenos Aires.",
    color: COLORS.sand,
  },
  {
    id: "guildguild",
    date: "2024",
    name: "Guild Guild",
    text: "A hub for creating and studying guilds. The same year, MetaCartel winds down its grants after spending nearly all of its capital.",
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
