import { COLORS } from "@/lib/site";
import AsciiPicture from "./AsciiPicture";
import Prism from "./Prism";

const { deep, purple, yellow, crimson, lavender, sand, cream } = COLORS;

/** A close-up of the logo's own cables, jacks and meters. */
function OdyssyArt() {
  const thick = (d: string, color: string) => <path d={d} fill="none" stroke={color} strokeWidth={62} />;
  return (
    <svg viewBox="0 0 1000 750" preserveAspectRatio="xMidYMid slice">
      <rect width={1000} height={750} fill={deep} />
      {thick("M150-40V270a130 130 0 0 0 130 130H470", yellow)}
      {thick("M830 790V590a130 130 0 0 0-130-130H510", purple)}
      <g fill="none" stroke={crimson} strokeWidth={15}>
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M-20 ${70 + i * 34}H590a${190 - i * 34} ${190 - i * 34} 0 0 1 ${190 - i * 34} ${190 - i * 34}V300`} />
        ))}
      </g>
      {thick("M-40 610H1040", lavender)}
      <path d="M-20 505H250" stroke={sand} strokeWidth={15} />
      <circle cx={294} cy={505} r={44} fill={deep} stroke={sand} strokeWidth={15} />
      {[0, 1, 2].map((c) =>
        Array.from({ length: [6, 8, 4][c] }, (_, i) => (
          <rect key={`${c}${i}`} x={820 + c * 104 - 20} y={270 - i * 32} width={80} height={14} fill={[yellow, lavender, sand][(c + (i > 3 ? 1 : 0)) % 3]} />
        )),
      )}
      <circle cx={510} cy={450} r={150} fill={deep} stroke={cream} strokeWidth={76} />
    </svg>
  );
}

/** Bauhaus forms: primary colors, quarter circles, hard bars. */
function DaohausArt() {
  const blue = "#1b4fd8", red = "#e5312b", gold = "#f6c21c", paper = "#f2ead8", ink = "#17151c";
  return (
    <svg viewBox="0 0 1000 750" preserveAspectRatio="xMidYMid slice">
      <rect width={1000} height={750} fill={paper} />
      <rect width={250} height={250} fill={ink} />
      <circle cx={125} cy={125} r={125} fill={gold} />
      <circle cx={125} cy={125} r={52} fill={ink} />
      <path d="M250 0H750V500A500 500 0 0 1 250 0Z" fill={red} />
      <path d="M750 0V250H1000A250 250 0 0 0 750 0Z" fill={blue} />
      <rect x={750} y={250} width={250} height={250} fill={gold} />
      <path d="M750 500A250 250 0 0 1 1000 250V500Z" fill={ink} />
      <g fill={ink}>{[0, 1, 2, 3, 4].map((i) => <rect key={i} y={250 + i * 50} width={250} height={25} />)}</g>
      <path d="M0 500H250V750A250 250 0 0 1 0 500Z" fill={blue} />
      <path d="M250 750A250 250 0 0 1 500 500V750Z" fill={ink} />
      <path d="M250 500V250A250 250 0 0 1 500 500Z" fill={blue} />
      <rect x={500} y={500} width={250} height={250} fill={paper} />
      <circle cx={625} cy={625} r={88} fill="none" stroke={red} strokeWidth={42} />
      <g fill={red}>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={750 + i * 50} y={500} width={25} height={250} />)}</g>
      <path d="M430-60L1060 570" stroke={ink} strokeWidth={26} />
    </svg>
  );
}

function RaidGuildArt() {
  return (
    <>
      <img src="/history/raid-guild.webp" alt="" loading="lazy" />
      <svg viewBox="0 0 1000 750" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(500 372) scale(36) translate(-23 -22.4)">
          <path
            fill="#EE3C78"
            d="M33.6666 32.5247L29.7207 28.3874C31.0017 26.7885 31.773 24.7268 31.773 22.4756V22.4718H30.233V22.4756C30.233 23.7944 29.63 25.5356 29.0656 26.6157L25.2302 22.4984L31.9922 15.1893L33.1655 12.3333L30.0412 13.3287L23.2793 20.6377L16.2367 13.1508L13.6877 12.3333L14.4929 15.1893L21.1088 22.677L17.2116 26.794C16.277 25.6227 15.7633 23.7944 15.7633 22.4752V22.4715H14.2233V22.4752C14.2233 24.7275 14.9956 26.7904 16.277 28.3889L12.3333 32.5247L13.4223 33.6667L17.3678 29.5298C18.825 30.8083 20.6839 31.6012 22.717 31.6687V30.0538C21.5656 30.0079 20.1166 29.1988 19.164 28.6531L23.0598 24.5377L26.8938 28.6535C25.9415 29.1992 24.4307 30.0079 23.2793 30.0538V31.6687C25.3135 31.6016 27.1727 30.8079 28.6299 29.5283L32.5765 33.6667L33.6659 32.5247H33.6666Z"
          />
        </g>
      </svg>
    </>
  );
}

const photo = (file: string, className?: string) => <img src={`/history/${file}`} alt="" loading="lazy" className={className} />;

export default function HistoryArt({ id, name }: { id: string; name: string }) {
  const art: Record<string, React.ReactNode> = {
    odyssy: <OdyssyArt />,
    gittron: photo("gittron.webp"),
    metacartel: photo("metacartel.webp"),
    daohaus: <DaohausArt />,
    raidguild: RaidGuildArt(),
    moloch3: photo("moloch-v3.webp"),
    publicnouns: photo("public-nouns.png", "pixels"),
    openmachine: photo("open-machine.webp"),
    guildguild: photo("guild-guild.webp"),
    superprism: <Prism />,
  };
  return <AsciiPicture word={name} live={id === "superprism"} focus={id === "openmachine" ? [0.45, 0.33, 3] : undefined}>{art[id]}</AsciiPicture>;
}
