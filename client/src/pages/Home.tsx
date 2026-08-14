// Design philosophy: Neo-Editorial Kinetic — build the page as a moving editorial composition, not a stack of reusable cards.
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  CornerDownRight,
  ExternalLink,
  Github,
  Mail,
  Menu,
  MousePointer2,
  MoveUpRight,
  Send,
  X,
} from "lucide-react";

const asset = {
  hero: "/assets/boburjon-hero-mint.jpg",
};

const skills = [
  { name: "React", detail: "Component systems with a human rhythm." },
  { name: "TypeScript", detail: "Clear contracts for complex interfaces." },
  { name: "JavaScript", detail: "The material underneath the motion." },
  { name: "Tailwind CSS", detail: "Fast visual systems, carefully composed." },
  { name: "HTML / CSS", detail: "Structure, texture, and accessible detail." },
  { name: "Supabase", detail: "Useful data without losing the front-end point of view." },
  { name: "Git", detail: "Small commits, visible progress, fewer surprises." },
];

const projects = [
  {
    index: "01",
    name: "AURORA / 2026",
    type: "Product interface",
    description: "A calm control surface for complex information.",
    tech: "React · TypeScript · Motion",
    visual: "aurora-art",
    className: "project-aurora",
  },
  {
    index: "02",
    name: "CASCADE / 2025",
    type: "Brand system",
    description: "A responsive identity with editorial rhythm and movement.",
    tech: "Next.js · Tailwind · CMS",
    visual: "cascade-art",
    className: "project-cascade",
  },
  {
    index: "03",
    name: "MONO / 2025",
    type: "Experimental study",
    description: "A typographic study in clarity, rhythm, and restraint.",
    tech: "JavaScript · CSS · Web APIs",
    visual: "mono-art",
    className: "project-mono",
  },
];

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span className="brand-glyph">B<span>/</span></span>
    </span>
  );
}

function MagneticLink({
  href,
  children,
  className = "",
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      className={`magnetic-link ${className}`}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      data-cursor="link"
    >
      {children}
    </a>
  );
}

function Home() {
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
  const [cursorMode, setCursorMode] = useState("default");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSkill, setActiveSkill] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const musicFrame = useRef<HTMLIFrameElement>(null);
  const musicVideoId = "ES9oYbzYCh8";

  const postMusicCommand = (command: "playVideo" | "pauseVideo") => {
    musicFrame.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func: command, args: [] }),
      "https://www.youtube.com",
    );
  };

  const toggleMusic = () => {
    const nextState = !isPlaying;
    setIsPlaying(nextState);
    window.setTimeout(() => postMusicCommand(nextState ? "playVideo" : "pauseVideo"), 80);
  };

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (coarse) return;

    document.body.classList.add("has-custom-cursor");
    const handleMove = (event: MouseEvent) => {
      setCursor({ x: event.clientX, y: event.clientY });
      const target = event.target as HTMLElement;
      const interactive = target.closest("[data-cursor]");
      setCursorMode(interactive?.getAttribute("data-cursor") ?? "default");
    };
    window.addEventListener("mousemove", handleMove);
    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", handleMove);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell" id="top">
      <div className={`custom-cursor cursor-${cursorMode}`} style={{ left: cursor.x, top: cursor.y }}>
        <span className="cursor-ring" />
        <span className="cursor-label">{cursorMode === "link" ? "OPEN" : cursorMode === "view" ? "VIEW" : ""}</span>
      </div>

      <header className="mobile-header">
        <a href="#top" className="mobile-brand" aria-label="Back to top">
          <BrandMark />
          <span className="mobile-wordmark">BOBURJON<span>/</span></span>
        </a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen((value) => !value)}>
          {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </button>
      </header>
      <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`}>
        {[
          ["01", "About", "#about"],
          ["02", "Selected work", "#work"],
          ["03", "Skills", "#skills"],
          ["04", "Journey", "#journey"],
          ["05", "Contact", "#contact"],
        ].map(([number, label, href]) => (
          <a href={href} key={href} onClick={closeMenu}>
            <span>{number}</span>{label}
          </a>
        ))}
      </div>

      <aside className="index-rail" aria-label="Section navigation">
        <a className="rail-mark" href="#top" aria-label="Back to top">
          <BrandMark />
        </a>
        <nav>
          {[
            ["01", "About", "#about"],
            ["02", "Work", "#work"],
            ["03", "Skills", "#skills"],
            ["04", "Journey", "#journey"],
            ["05", "Contact", "#contact"],
          ].map(([number, label, href]) => (
            <a href={href} key={href} data-cursor="link">
              <span>{number}</span>
              <span>{label}</span>
            </a>
          ))}
        </nav>
        <div className="rail-foot">
          <span className="status-dot" />
          <span>Available<br />for projects</span>
        </div>
      </aside>

      <main>
        <section className="hero-section section-pad">
          <div className="hero-topline mono-label">
            <span><b className="topline-brand">B/</b> BOBURJON / FRONTEND DEVELOPER</span>
            <span className="hero-year">2026</span>
          </div>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow reveal-in">Frontend developer <span>—</span> Uzbekistan</p>
              <h1 className="hero-title">
                <span className="title-line reveal-in reveal-delay-1">BOBURJON</span>
                <span className="title-line title-line-outline reveal-in reveal-delay-2">FRONTEND</span>
                <span className="title-line title-line-offset reveal-in reveal-delay-3">DEVELOPER</span>
              </h1>
              <p className="hero-statement reveal-in reveal-delay-4">I turn ideas into clear, expressive interfaces.</p>
              <div className="hero-actions reveal-in reveal-delay-5">
                <MagneticLink href="#work" className="ink-button">
                  View selected work <ArrowDown size={16} strokeWidth={1.5} />
                </MagneticLink>
              </div>
            </div>

            <div className="workspace-wrap" data-cursor="view">
              <div className="workspace-index mono-label">VISUAL STUDY / 001</div>
              <div className="workspace-stage">
                <img className="workspace-image hero-image" src={asset.hero} alt="Anime-style illustration of a woman in a mint-green outfit" />
              </div>
              <div className="workspace-caption">
                <span className="accent-slash">/</span>
                <span>Interfaces with a point of view.</span>
                <span className="caption-rule" />
              </div>
            </div>
          </div>
          <div className="hero-bottomline">
            <span className="mono-label">SCROLL TO EXPLORE ↓</span>
          </div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="section-marker mono-label"><span>01</span><i className="marker-rule" /><span>ABOUT THE MAKER</span></div>
          <div className="about-layout">
            <div className="about-lead">
              <p className="section-kicker">A frontend developer with an editorial eye.</p>
              <h2>I make room for<br /><em>the right detail.</em></h2>
            </div>
            <div className="about-copy">
              <p>I’m Boburjon, a frontend developer focused on building modern, responsive and meaningful digital experiences.</p>
            </div>
          </div>
          <div className="about-metrics">
            <div className="metric metric-large"><strong>04</strong><span>years turning<br />ideas into UI</span></div>
            <div className="metric"><strong>18</strong><span>interfaces<br />shipped</span></div>
            <div className="metric metric-wide"><strong>∞</strong><span>curiosity left<br />to spend</span></div>
            <span className="metric-annotation"><i className="annotation-circle" /> NOT A RESUME<br />A WORKING METHOD <ArrowUpRight size={18} strokeWidth={1.2} /></span>
          </div>
        </section>

        <section className="work-section section-pad" id="work">
          <div className="section-marker mono-label"><span>02</span><i className="marker-rule" /><span>SELECTED WORK</span></div>
          <div className="work-heading">
            <h2>Projects with<br /><em>a point of view.</em></h2>
            <p>Selected builds, shaped with care.</p>
          </div>
          <div className="project-stack">
            {projects.map((project) => (
              <article className={`project-scene ${project.className}`} key={project.name}>
                <div className="project-image-wrap" data-cursor="view">
                  <div className={`project-art ${project.visual}`} aria-label={`${project.name} abstract project visual`} role="img">
                    <span className="art-frame" />
                    <span className="art-frame art-frame-two" />
                    <span className="art-cursor">↗</span>
                    <span className="art-code mono-label">{project.visual === "aurora-art" ? "signal / 01" : project.visual === "cascade-art" ? "shape / 02" : "type / 03"}</span>
                    <span className="art-accent" />
                  </div>
                  <div className="project-image-mark mono-label">{project.index} / 03</div>
                  <div className="project-hover-note">Move through<br />the composition <MoveUpRight size={18} strokeWidth={1.2} /></div>
                </div>
                <div className="project-copy">
                  <div className="project-copy-top">
                    <span className="project-type mono-label">{project.type}</span>
                    <span className="project-year mono-label">{project.index}</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-footer">
                    <span className="project-tech mono-label">{project.tech}</span>
                    <div className="project-links">
                      <a href="https://example.com" target="_blank" rel="noreferrer" data-cursor="link">Live demo <ExternalLink size={14} strokeWidth={1.4} /></a>
                      <a href="https://github.com/" target="_blank" rel="noreferrer" data-cursor="link">GitHub <Github size={14} strokeWidth={1.4} /></a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="skills-section section-pad" id="skills">
          <div className="section-marker mono-label"><span>03</span><i className="marker-rule" /><span>THE TOOLKIT</span></div>
          <div className="skills-header">
            <h2>What the work<br /><em>is made of.</em></h2>
            <p>A small, reliable set of tools for expressive interfaces.</p>
          </div>
          <div className="skills-field">
            <div className="skills-orbit orbit-one" />
            <div className="skills-orbit orbit-two" />
            <div className="skills-pointer"><MousePointer2 size={22} strokeWidth={1.2} /><span className="mono-label">TRY ONE</span></div>
            <div className="skills-list">
              {skills.map((skill, index) => (
                <button
                  type="button"
                  className={`skill-name ${activeSkill === index ? "is-active" : ""}`}
                  key={skill.name}
                  onMouseEnter={() => setActiveSkill(index)}
                  onFocus={() => setActiveSkill(index)}
                  onClick={() => setActiveSkill(index)}
                  data-cursor="link"
                >
                  <span>{skill.name}</span><sup>0{index + 1}</sup>
                </button>
              ))}
            </div>
            <div className="skill-detail"><span className="accent-slash">/</span>{skills[activeSkill].detail}</div>
          </div>
        </section>

        <section className="journey-section section-pad" id="journey">
          <div className="section-marker mono-label"><span>04</span><i className="marker-rule" /><span>THE JOURNEY</span></div>
          <div className="journey-layout">
            <div className="journey-intro">
              <h2>A few steps<br /><em>in the right direction.</em></h2>
              <p>Learning by building and looking closer.</p>
            </div>
            <div className="journey-timeline">
              <div className="timeline-line" />
              {[
                ["2022", "First interface", "A first landing page and the feeling that code could have a point of view."],
                ["2023", "Systems over screens", "React and TypeScript made ideas repeatable."],
                ["2025", "The editorial shift", "More space, better questions, clearer products."],
                ["2026", "Open for the next shape", "Available for thoughtful digital work."],
              ].map(([year, title, description], index) => (
                <div className={`timeline-item ${index === 3 ? "timeline-current" : ""}`} key={year}>
                  <span className="timeline-year mono-label">{year}</span>
                  <span className="timeline-node" />
                  <div><h3>{title}</h3><p>{description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="contact-topline"><span className="mono-label">05 / SAY HELLO</span><span className="status-copy"><span className="status-dot" /> currently available for selected projects</span></div>
          <div className="contact-visual-row">
            <div className="contact-title-wrap">
              <span className="contact-label mono-label">NO BRIEF TOO ROUGH</span>
              <h2>LET’S BUILD<br /><em>SOMETHING.</em></h2>
            </div>
            <div className={`music-player ${isPlaying ? "is-playing" : ""}`}>
              <button
                type="button"
                className="vinyl-button"
                aria-label={isPlaying ? "Pause Not cute anymore" : "Play Not cute anymore"}
                aria-pressed={isPlaying}
                onClick={toggleMusic}
                data-cursor="link"
              >
                <span className="vinyl-disc"><span className="vinyl-label">NC</span><span className="vinyl-hole" /></span>
              </button>
              <div className="music-meta">
                <span className="music-kicker mono-label">{isPlaying ? "NOW PLAYING" : "PLAY / PAUSE"}</span>
                <strong>Not cute anymore</strong>
                <span>{isPlaying ? "Looping from YouTube" : "Press the record"}</span>
              </div>
            </div>
          </div>
          <div className="music-embed" aria-hidden="true">
            <iframe
              ref={musicFrame}
              title="Not cute anymore music player"
              src={`https://www.youtube.com/embed/${musicVideoId}?enablejsapi=1&playsinline=1&controls=0&rel=0&loop=1&playlist=${musicVideoId}&modestbranding=1`}
              allow="autoplay; encrypted-media; picture-in-picture"
            />
          </div>
          <div className="contact-footer">
            <p>Bring the rough idea.<br />I’ll shape the interface.</p>
            <div className="contact-links">
              <MagneticLink href="https://github.com/" external><Github size={16} strokeWidth={1.4} /> GitHub</MagneticLink>
              <MagneticLink href="https://t.me/" external><Send size={16} strokeWidth={1.4} /> Telegram</MagneticLink>
              <MagneticLink href="mailto:hello@boburjon.dev"><Mail size={16} strokeWidth={1.4} /> Email</MagneticLink>
            </div>
          </div>
          <div className="site-footer"><span>© 2026 BOBURJON</span><span>MADE WITH INTENT / FROM UZBEKISTAN</span><a href="#top" data-cursor="link">Back to top ↑</a></div>
        </section>
      </main>
    </div>
  );
}

export default Home;
