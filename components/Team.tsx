import { COLORS } from "@/lib/site";

const { deep, purple, yellow, crimson, lavender, sand, cream } = COLORS;
const SKIN = "#ecdcc6";
const SHADE = "#d3bd9f";
const BROWN = "#7d5c3e";

const line = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Dekan() {
  return (
    <svg viewBox="0 8 448 448" aria-hidden="true">
      <rect width={448} height={507} fill={yellow} />
      <path d="M-20 120H20a40 40 0 0 1 40 40V520" stroke={crimson} strokeWidth={22} {...line} />
      <g stroke={purple} strokeWidth={5} {...line}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${372 + i * 14}-10V520`} />)}</g>
      <path d="M-10 520V408C40 374 95 352 138 306H300C350 350 420 362 458 402V520Z" fill={purple} />
      <path d="M108 520L116 350L152 312H298L326 350L334 520Z" fill={lavender} />
      <g stroke={deep} strokeWidth={4} opacity={0.35} {...line}><path d="M142 430V507M182 452V507M268 452V507M304 430V507M112 470H330" /></g>
      <path d="M160 285V345L226 424L294 345V280Z" fill={SHADE} />
      <path d="M152 312L226 424L186 462L122 356ZM298 312L226 424L268 462L330 356Z" fill={cream} />
      <path d="M226 424V507" stroke={deep} strokeWidth={5} {...line} />
      <ellipse cx={117} cy={222} rx={15} ry={28} fill={SHADE} /><ellipse cx={326} cy={214} rx={15} ry={28} fill={SHADE} />
      <path d="M122 150C116 230 126 290 160 326C184 351 208 356 228 356C250 356 276 347 298 318C322 285 328 225 322 150C310 90 140 90 122 150Z" fill={SKIN} />
      <path d="M112 208C90 150 94 92 134 62C170 28 250 22 290 54C328 82 332 142 320 202L311 166C306 142 300 126 290 116C297 134 299 148 296 160C280 132 262 119 244 112C258 128 263 142 262 154C236 124 206 111 184 108C195 126 198 142 196 162C180 142 166 133 151 130C156 146 150 160 140 169C128 177 122 192 120 208Z" fill={deep} />
      <g transform="rotate(-3 226 200)">
        <circle cx={180} cy={202} r={8} fill={deep} /><circle cx={274} cy={202} r={8} fill={deep} />
        <g stroke={deep} strokeWidth={9} {...line}>
          <rect x={141} y={179} width={76} height={48} rx={11} /><rect x={237} y={179} width={76} height={48} rx={11} />
          <path d="M217 194Q227 187 237 194M141 192L118 190M313 192L330 194" />
        </g>
      </g>
      <path d="M228 214C234 236 240 246 228 251C221 254 214 252 210 247" stroke={SHADE} strokeWidth={7} {...line} />
      <path d="M182 275Q228 292 274 270Q262 306 228 306Q194 305 182 275Z" fill={deep} />
      <path d="M191 280Q228 293 267 275Q262 293 228 296Q198 295 191 280Z" fill={cream} />
      <path d="M214 334Q228 340 242 333" stroke={SHADE} strokeWidth={6} {...line} />
    </svg>
  );
}

function Sam() {
  return (
    <svg viewBox="0 8 448 448" aria-hidden="true">
      <rect width={448} height={507} fill={lavender} />
      <path d="M-20 330L90 210L170 300L300 150L468 320V520H-20Z" fill={purple} />
      <path d="M468 70H410a40 40 0 0 0-40 40V520" stroke={yellow} strokeWidth={22} {...line} />
      <path d="M-10 520V442C20 406 80 386 142 362H318C372 392 430 410 458 452V520Z" fill={crimson} />
      <path d="M168 285V368Q226 424 294 368V285Z" fill={SHADE} />
      <path d="M164 364Q226 436 298 364" stroke={deep} strokeWidth={9} {...line} />
      <ellipse cx={130} cy={222} rx={14} ry={28} fill={SHADE} /><ellipse cx={325} cy={214} rx={14} ry={28} fill={SHADE} />
      <path d="M136 140C130 215 138 275 172 311C195 335 215 342 234 342C256 342 281 329 300 303C324 268 326 210 318 140C300 66 155 66 136 140Z" fill={SKIN} />
      <path d="M141 238C146 275 158 297 174 312C195 335 215 342 234 342C256 342 281 329 300 303C311 287 317 266 320 238C308 262 296 270 280 262C262 252 214 252 198 264C180 274 156 264 141 238Z" fill={SHADE} opacity={0.65} />
      <path d="M133 208C112 166 104 126 128 100C150 62 205 40 250 47C258 39 268 33 281 31C276 38 275 44 277 51C318 62 336 106 327 160C325 180 322 196 318 206C314 176 312 150 303 128C286 106 262 93 240 89C206 101 176 108 160 119C148 140 142 172 140 208Z" fill={BROWN} />
      <g stroke={BROWN} strokeWidth={10} {...line}><path d="M168 183Q192 171 217 184M254 183Q278 170 301 180" /></g>
      <circle cx={195} cy={203} r={8} fill={deep} /><circle cx={277} cy={201} r={8} fill={deep} />
      <path d="M239 206C243 228 252 240 240 247C232 251 224 249 219 244" stroke={SHADE} strokeWidth={7} {...line} />
      <path d="M201 269Q239 285 277 265Q268 301 239 301Q210 299 201 269Z" fill={deep} />
      <path d="M209 274Q239 285 269 271Q263 286 239 288Q216 287 209 274Z" fill={cream} />
    </svg>
  );
}

function Ven() {
  return (
    <svg viewBox="0 8 448 448" aria-hidden="true">
      <rect width={448} height={507} fill={crimson} />
      <circle cx={368} cy={92} r={46} fill={deep} stroke={yellow} strokeWidth={14} />
      <path d="M-20 330C60 290 120 330 200 320C290 310 350 250 468 230V520H-20Z" fill={sand} />
      <path d="M-10 520V404C30 352 80 332 122 308H254C322 334 374 366 408 520Z" fill={deep} />
      <path d="M126 228L118 314Q188 378 258 314L252 232Z" fill={SHADE} />
      <path d="M118 312Q188 382 258 312" stroke={purple} strokeWidth={9} {...line} />
      <g transform="translate(0 -42)">
      <path d="M100 455L212 425" stroke={cream} strokeWidth={6} {...line} />
      {[yellow, crimson, lavender].map((c, i) => <path key={c} d={`M${252 + i * 7} ${432 + i * 13}L${385 + i * 5} ${452 + i * 13}`} stroke={c} strokeWidth={13} fill="none" />)}
      <path d="M233 396L168 520H318Z" fill={purple} stroke={cream} strokeWidth={7} strokeLinejoin="round" />
      </g>
      <path d="M100 120C95 180 105 225 140 245C170 262 215 264 245 252C265 242 274 226 274 206C280 197 277 189 272 183C283 177 286 169 281 160L262 112C250 66 110 60 100 120Z" fill={SKIN} />
      <path d="M110 160C108 215 128 246 160 255C195 265 242 262 264 248C278 236 280 214 274 194C262 184 242 178 226 183C212 189 206 204 194 207C170 204 146 194 132 158Z" fill={deep} />
      <path d="M224 207Q243 199 260 207" stroke={SHADE} strokeWidth={7} {...line} />
      <path d="M92 206C74 166 80 110 110 82C120 50 160 28 190 38C215 22 246 36 251 55C265 64 264 82 250 92C226 83 200 85 178 97C150 111 138 130 134 162L118 166C112 181 105 196 92 206Z" fill={deep} />
      <ellipse cx={112} cy={188} rx={14} ry={25} transform="rotate(-14 112 188)" fill={SHADE} />
      <path d="M104 164L144 116L284 108L287 146L262 152L236 140L214 156L154 160L146 146L112 176Z" fill={purple} stroke={deep} strokeWidth={5} strokeLinejoin="round" />
      <path d="M163 124L213 121L209 147L165 149ZM236 119L276 117L277 139L262 142L238 132Z" fill={yellow} />
      <path d="M244 146C252 154 260 160 254 168C248 174 240 173 234 170" stroke={SHADE} strokeWidth={7} {...line} />
    </svg>
  );
}

const TEAM = [
  {
    name: "Dekan Brown",
    role: "Systems + smart contracts",
    bio: "Leads on system design, backend and smart contracts. Colorado native, adventurer and technophile, with more than 20 years as a developer.",
    art: <Dekan />,
  },
  {
    name: "Sam Kuhlmann",
    role: "Frontend + middleware",
    bio: "Connects complex systems to interfaces that work. Took the long way around to Odyssy: an art degree in film, cartoon production, magazine publishing and software management.",
    art: <Sam />,
  },
  {
    name: "Ven Gist",
    role: "Design + philosophy",
    bio: "Leads on design, brand and facilitation. Started out designing for brands like Adobe, Nike and Uniqlo, and later initiated Public Nouns, The Open Machine and Guild Guild.",
    art: <Ven />,
  },
];

export default function Team() {
  return (
    <ul className="team">
      {TEAM.map((p) => (
        <li key={p.name}>
          {p.art}
          <h3>{p.name}</h3>
          <p className="state">{p.role}</p>
          <p>{p.bio}</p>
        </li>
      ))}
    </ul>
  );
}
