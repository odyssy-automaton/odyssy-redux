const C = ({ c, children }: { c: string; children: React.ReactNode }) => <b style={{ color: `var(--${c})` }}>{children}</b>;

function RefactoryArt() {
  return (
    <pre className="diagram" role="img" aria-label="Chat, meetings, documents and code flow into one shared context">
      {"     chat "}<C c="gold">○────────╮</C>{"\n"}
      {"          "}<C c="gold">{"         │"}</C>{"  ╭───────────╮\n"}
      {" meetings "}<C c="crimson">○────────┤</C>{"  │           │\n"}
      {"          "}<C c="crimson">{"         │"}</C>{"  │  shared   │\n"}
      {"          "}{"         "}<C c="ink">├──▸  context  │</C>{"\n"}
      {"          "}<C c="lavender-ink">{"         │"}</C>{"  │           │\n"}
      {"documents "}<C c="lavender-ink">○────────┤</C>{"  ╰───────────╯\n"}
      {"          "}<C c="sand-ink">{"         │"}</C>{"\n"}
      {"     code "}<C c="sand-ink">○────────╯</C>
    </pre>
  );
}

const WorkspaceArt = () => (
  <pre className="diagram" aria-hidden="true">
    <C c="violet">{"╭─ space ─╮"}</C>{"   "}<C c="crimson">{"╭─ space ─╮\n"}</C>
    <C c="violet">{"│ · · · · │"}</C>{"   "}<C c="crimson">{"│ · · · · │\n"}</C>
    <C c="violet">{"╰────┬────╯"}</C>{"   "}<C c="crimson">{"╰────┬────╯\n"}</C>
    <C c="violet">{"     ╰──────"}</C><C c="gold">●</C><C c="crimson">{"──────╯\n"}</C>
    <C c="gold">{"          project"}</C>
  </pre>
);

const StudyArt = () => (
  <pre className="diagram" aria-hidden="true">
    <C c="crimson">{" ╭───────╮   ╭───────╮\n │       │   │       │\n"}</C>
    <C c="gold">{"─┼───────"}</C>●<C c="gold">{"───┼───────"}</C>●<C c="gold">{"───▸\n"}</C>
    <C c="violet">{" │       │   │       │\n ╰───────╯   ╰───────╯"}</C>
  </pre>
);

export default function Projects() {
  return (
    <div className="projects">
      <article className="project wide">
        <div>
          <p className="state"><i style={{ background: "var(--green)" }} aria-hidden="true" />In use at Raid Guild and DAOhaus</p>
          <h3>The Refactory</h3>
          <p>
            A community&rsquo;s knowledge is scattered across chat, meetings, documents and code. The Refactory brings it into one place a group can search and own. AI agents help with requests and drafts, and people approve anything that matters.
          </p>
          <p>Open source, and communities can host it themselves.</p>
          <p className="links">
            <a href="https://refactory.superprism.io/">Visit The Refactory</a>
            <a href="https://superprism.io/research/building-the-ai-enabled-guild">Read how Raid Guild uses it</a>
          </p>
        </div>
        <RefactoryArt />
      </article>
      <article className="project">
        <WorkspaceArt />
        <div>
          <p className="state"><i style={{ background: "var(--gold)" }} aria-hidden="true" />In development</p>
          <h3>Superprism workspace</h3>
          <p>
            A place for distributed teams to work with AI together. Separate spaces keep unrelated work from mixing, and the group chooses what to keep.
          </p>
          <p className="links"><a href="https://superprism.io/">Visit Superprism</a></p>
        </div>
      </article>
      <article className="project">
        <StudyArt />
        <div>
          <p className="state"><i style={{ background: "var(--violet)" }} aria-hidden="true" />Starts January 2027</p>
          <h3>A study of our own process</h3>
          <p>
            Can three people produce useful knowledge without a manager or a fixed plan? We&rsquo;re running the experiment on ourselves and releasing the process as we go.
          </p>
          <p className="links"><a href="#process">See how it works</a></p>
        </div>
      </article>
    </div>
  );
}
