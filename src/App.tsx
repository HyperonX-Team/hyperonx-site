import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

const GITHUB = "https://github.com/HyperonX-Team";
const DISCORD = "https://discord.gg/qtS7NvaZc2";

type ProjectId = "blackbox" | "fairwave" | "probatum" | "nightjar" | "rescue";

type Project = {
  id: ProjectId;
  number: string;
  name: string;
  category: string;
  language: string;
  headline: string;
  description: string;
  figure: string;
  specs: string[];
  url: string;
};

const projects: Project[] = [
  {
    id: "blackbox",
    number: "01",
    name: "BLACKBOX",
    category: "SOFTWARE DISTRIBUTION",
    language: "RUST / PORTABLE SOFTWARE",
    headline: "Download a machine.",
    description:
      "A program, its runtime, and its dependencies packaged into one portable .blackbox file.",
    figure: "A PORTABLE PACKAGE",
    specs: ["SINGLE STATIC BINARY", "SHA-256 LAYERS", "DEFAULT-DENY PERMISSIONS"],
    url: `${GITHUB}/blackbox`,
  },
  {
    id: "fairwave",
    number: "02",
    name: "FAIRWAVE",
    category: "COMMUNITY CONNECTIVITY",
    language: "GO / PRIVATE NETWORKS",
    headline: "A community carrier.",
    description:
      "Open-source tools for locally run private LTE and 5G networks, with an RF-silent lab mode.",
    figure: "A NETWORK, LOCALLY OWNED",
    specs: ["OPEN5GS + SRSRAN", "ZERO-RF LAB MODE", "REGULATORY GATES IN CODE"],
    url: `${GITHUB}/Fairwave-Sim`,
  },
  {
    id: "probatum",
    number: "03",
    name: "PROBATUM",
    category: "PROGRAM VERIFICATION",
    language: "RUST / DEVELOPER TOOLS",
    headline: "Write the contract. Prove the code.",
    description:
      "A tool for turning behavioral contracts into programs with machine-checkable proof certificates.",
    figure: "FROM INTENT TO PROOF",
    specs: ["ZERO DEPENDENCIES", "CROSS-VALIDATED PROOFS", "PROBATUM EST"],
    url: `${GITHUB}/probatum`,
  },
  {
    id: "nightjar",
    number: "04",
    name: "NIGHTJAR",
    category: "PERSONAL SAFETY",
    language: "DART / ANDROID",
    headline: "A quiet way to reach help.",
    description:
      "An Android safety utility designed to look and work like a calculator.",
    figure: "A DISCREET SAFETY UTILITY",
    specs: ["CALCULATOR COVER", "24 H DATA EXPIRY", "NO IN-APP HISTORY"],
    url: `${GITHUB}/nightjar`,
  },
  {
    id: "rescue",
    number: "05",
    name: "RESCUE",
    category: "LEGACY CODE ANALYSIS",
    language: "C++17 / STATIC ANALYSIS",
    headline: "Make abandoned software maintainable again.",
    description:
      "Point it at an inherited C/C++ codebase and get back an interactive architecture map, characterization tests that pin current behavior, and a small, reviewable migration plan. It never pretends an automated change is safe.",
    figure: "AN UNKNOWN SYSTEM, MAPPED",
    specs: ["HAND-WRITTEN C/C++ LEXER", "DIFF GATE ON REGRESSION", "SARIF FOR CODE SCANNING"],
    url: `${GITHUB}/hyperonx-rescue`,
  },
];

const refusals = [
  "CLOSED ECOSYSTEMS",
  "PROPRIETARY LOCK-IN",
  "ARTIFICIAL SCARCITY",
  "CENTRALIZED CONTROL",
  "UNNECESSARY COMPLEXITY",
  "INFRASTRUCTURE RENT",
];

const builds = [
  "LOCAL-FIRST SYSTEMS",
  "OPEN INTERFACES",
  "USER-OWNED DATA",
  "VERIFIABLE SOFTWARE",
  "REPAIRABLE TOOLS",
  "OFFLINE CAPABILITY",
];

const brandLetters = ["H", "Y", "P", "E", "R", "O", "N", "X"];
const manifestoWords = ["SOFTWARE", "FOR", "THE", "USER.", "NOT", "THE", "MASSES."];
const stripWords = ["OPEN SOURCE", "USER OWNED", "NO PLATFORMS", "OPEN SOURCE", "USER OWNED", "NO PLATFORMS"];

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

const DECODE_CHARS = "#/\\<>[]{}*+=:;";

function Decode({ text }: { text: string }) {
  const [display, setDisplay] = useState(text);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
    };
  }, []);

  function play() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (intervalRef.current !== null) window.clearInterval(intervalRef.current);

    let tick = 0;
    const totalTicks = text.length + 5;

    intervalRef.current = window.setInterval(() => {
      tick += 1;
      const resolved = Math.floor((tick / totalTicks) * text.length);
      let next = "";

      for (let i = 0; i < text.length; i++) {
        const char = text[i];
        next += i < resolved || char === " " ? char : DECODE_CHARS[Math.floor(Math.random() * DECODE_CHARS.length)];
      }

      if (resolved >= text.length) {
        if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
        intervalRef.current = null;
        setDisplay(text);
      } else {
        setDisplay(next);
      }
    }, 34);
  }

  return (
    <span onMouseEnter={play} onFocus={play}>
      {display}
    </span>
  );
}

function UtcClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const pad = (value: number) => String(value).padStart(2, "0");

  return (
    <span>
      {pad(now.getUTCHours())}:{pad(now.getUTCMinutes())}:{pad(now.getUTCSeconds())} UTC
    </span>
  );
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      className="arrow-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      {diagonal ? (
        <path d="M5 19 19 5M7 5h12v12" />
      ) : (
        <path d="M3 12h17M14 6l6 6-6 6" />
      )}
    </svg>
  );
}

function BrandMark() {
  return (
    <svg
      className="brand-mark"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M24 24 5 10 11 4 24 18 37 4 43 10 24 24 43 38 37 44 24 30 11 44 5 38 24 24Z" />
      <path d="m5 10 11 1 8 7m-13-14 1 11 12 9m19-14-11 1-8 7M37 4l-1 11-12 9M5 38l11-1 8-7m-13 14 1-11 12-9m19 14-11-1-8-7m13 14-1-11-12-9" />
      <path d="M16 11 12 15m20-4 4 4M16 37l-4-4m20 4 4-4" />
      <g fill="currentColor" stroke="none">
        <circle cx="24" cy="24" r="1.8" />
        <circle cx="5" cy="10" r="1.5" />
        <circle cx="11" cy="4" r="1.5" />
        <circle cx="37" cy="4" r="1.5" />
        <circle cx="43" cy="10" r="1.5" />
        <circle cx="5" cy="38" r="1.5" />
        <circle cx="11" cy="44" r="1.5" />
        <circle cx="37" cy="44" r="1.5" />
        <circle cx="43" cy="38" r="1.5" />
      </g>
    </svg>
  );
}

function ProjectDiagram({ id }: { id: ProjectId }) {
  if (id === "blackbox") {
    return (
      <svg className="diagram-svg" viewBox="0 0 600 220" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="m300 21 108 50-108 51-108-51 108-50Z" />
          <path d="M192 71v78l108 51 108-51V71M300 122v78" />
          <path d="m220 58 108 51m-80-64 108 51M192 96l108 51m-108-26 108 51" opacity=".45" />
          <path d="M42 65h109l41 16M42 109h105l45 2M42 153h106l44-12M408 110h130" opacity=".7" />
          <circle cx="42" cy="65" r="2" fill="currentColor" />
          <circle cx="42" cy="109" r="2" fill="currentColor" />
          <circle cx="42" cy="153" r="2" fill="currentColor" />
          <circle cx="538" cy="110" r="2" fill="currentColor" />
        </g>
        <text x="42" y="56">PROGRAM</text>
        <text x="42" y="100">RUNTIME</text>
        <text x="42" y="144">DEPENDENCIES</text>
        <text x="449" y="101">ONE FILE</text>
        <text x="325" y="153" className="diagram-key">.BLACKBOX</text>
      </svg>
    );
  }

  if (id === "fairwave") {
    return (
      <svg className="diagram-svg" viewBox="0 0 600 220" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M300 110 125 63M300 110l175-47M300 110l-175 53M300 110l175 53" />
          <circle cx="300" cy="110" r="29" />
          <circle cx="300" cy="110" r="50" opacity=".6" />
          <circle cx="300" cy="110" r="72" opacity=".3" />
          <circle cx="125" cy="63" r="9" />
          <circle cx="475" cy="63" r="9" />
          <circle cx="125" cy="163" r="9" />
          <circle cx="475" cy="163" r="9" />
          <path d="M291 117h18M296 112v5m8-5v5m-4-14v9" />
        </g>
        <text x="89" y="43">LOCAL NODE</text>
        <text x="440" y="43">LOCAL NODE</text>
        <text x="89" y="190">LOCAL NODE</text>
        <text x="440" y="190">LOCAL NODE</text>
        <text x="268" y="205">FAIRWAVE</text>
      </svg>
    );
  }

  if (id === "probatum") {
    return (
      <svg className="diagram-svg" viewBox="0 0 600 220" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="1.2">
          <rect x="234" y="28" width="132" height="164" />
          <path d="M254 56h92M254 72h70M254 88h92M254 104h57M254 130h92M254 146h69M254 162h92" opacity=".7" />
          <path d="M54 110h150m-9-8 9 8-9 8M396 110h150m-9-8 9 8-9 8" />
          <circle cx="54" cy="110" r="2" fill="currentColor" />
          <circle cx="546" cy="110" r="2" fill="currentColor" />
        </g>
        <text x="54" y="96">CONTRACT</text>
        <text x="468" y="96">PROOF</text>
        <text x="266" y="212">PROBATUM</text>
      </svg>
    );
  }

  if (id === "rescue") {
    return (
      <svg className="diagram-svg" viewBox="0 0 600 220" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="1.2">
          {/* Input code block on the left */}
          <rect x="40" y="60" width="120" height="100" />
          <path d="M56 82h88M56 98h64M56 114h88M56 130h50M56 146h72" opacity=".6" />
          {/* Arrow into analyzer */}
          <path d="M160 110h60m-8-7 8 7-8 7" />
          {/* Central analysis node */}
          <circle cx="300" cy="110" r="34" />
          <path d="M300 88v44M284 110h32" opacity=".5" />
          {/* Fan-out to four outputs */}
          <path d="M334 110h48M410 110h-28M410 110l40-46M410 110l40 46M410 110l40 0" opacity=".8" />
          <path d="M410 110 450 64M410 110l40 46M410 110h40" />
          {/* Output nodes */}
          <rect x="452" y="48" width="18" height="18" />
          <rect x="452" y="101" width="18" height="18" />
          <rect x="452" y="154" width="18" height="18" />
          <circle cx="500" cy="57" r="2" fill="currentColor" />
          <circle cx="500" cy="110" r="2" fill="currentColor" />
          <circle cx="500" cy="163" r="2" fill="currentColor" />
        </g>
        <text x="40" y="50">INHERITED CODE</text>
        <text x="270" y="115">LEXER</text>
        <text x="480" y="61">MAP</text>
        <text x="480" y="114">TESTS</text>
        <text x="480" y="167">PLAN</text>
        <text x="40" y="182">FIG. 05 — .C / .CPP / .H</text>
      </svg>
    );
  }

  return (
    <svg className="diagram-svg" viewBox="0 0 600 220" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.2">
        <rect x="230" y="14" width="140" height="192" rx="2" />
        <rect x="247" y="31" width="106" height="38" />
        <path d="M247 86h106M247 116h106M247 146h106M247 176h106M274 86v90m27-90v90m26-90v90" />
        <path d="M96 110h103m-8-7 8 7-8 7M401 110h103" />
        <circle cx="96" cy="110" r="2" fill="currentColor" />
        <circle cx="504" cy="110" r="2" fill="currentColor" />
      </g>
      <text x="96" y="98">EVERYDAY</text>
      <text x="414" y="98">WHEN NEEDED</text>
      <text x="333" y="56">0</text>
    </svg>
  );
}

function App() {
  const [activeProject, setActiveProject] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const menuButton = useRef<HTMLButtonElement>(null);
  const readoutRef = useRef<HTMLSpanElement>(null);
  const project = projects[activeProject];

  useEffect(() => {
    const heroStage = document.querySelector<HTMLElement>(".hero-stage");
    const manifesto = document.querySelector<HTMLElement>(".manifesto");
    const manifestoStage = document.querySelector<HTMLElement>(".manifesto-stage");
    const workSection = document.querySelector<HTMLElement>(".work-section");
    const principlesSection = document.querySelector<HTMLElement>(".principles-section");
    const approachSection = document.querySelector<HTMLElement>(".approach-section");
    const outroSection = document.querySelector<HTMLElement>(".outro-section");
    const stripTrack = document.querySelector<HTMLElement>(".kinetic-strip-track");
    const progressBar = document.querySelector<HTMLElement>(".scroll-progress-bar");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const setProgress = (element: HTMLElement | null, property: string, value: number) => {
      element?.style.setProperty(property, clamp(value).toFixed(4));
    };

    const setFinalState = () => {
      setProgress(heroStage, "--hero-progress", 1);
      setProgress(manifesto, "--manifesto-progress", 1);
      setProgress(workSection, "--work-progress", 1);
      setProgress(principlesSection, "--principles-progress", 1);
      setProgress(approachSection, "--approach-progress", 1);
      setProgress(outroSection, "--outro-progress", 1);
      setProgress(progressBar, "--scroll-progress", 1);
      if (readoutRef.current) readoutRef.current.textContent = "100";
    };

    const update = () => {
      frame = 0;
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - viewportHeight;
      const scrollProgress = documentHeight > 0 ? scrollY / documentHeight : 0;

      setProgress(progressBar, "--scroll-progress", scrollProgress);
      if (readoutRef.current) {
        readoutRef.current.textContent = String(Math.round(scrollProgress * 100)).padStart(3, "0");
      }

      if (heroStage) {
        const total = heroStage.offsetHeight - viewportHeight;
        const progress = total > 0 ? clamp(-heroStage.getBoundingClientRect().top / total) : 0;
        setProgress(heroStage, "--hero-progress", progress);
      }

      if (manifesto && manifestoStage) {
        const total = manifestoStage.offsetHeight - viewportHeight;
        const progress = total > 0 ? clamp(-manifestoStage.getBoundingClientRect().top / total) : 0;
        setProgress(manifesto, "--manifesto-progress", progress);
      }

      if (workSection) {
        const rect = workSection.getBoundingClientRect();
        setProgress(workSection, "--work-progress", (viewportHeight - rect.top) / viewportHeight);
      }

      if (principlesSection) {
        const rect = principlesSection.getBoundingClientRect();
        setProgress(principlesSection, "--principles-progress", (viewportHeight - rect.top) / viewportHeight);
      }

      if (approachSection) {
        const rect = approachSection.getBoundingClientRect();
        setProgress(approachSection, "--approach-progress", (viewportHeight - rect.top) / (viewportHeight + rect.height));
      }

      if (outroSection) {
        const rect = outroSection.getBoundingClientRect();
        setProgress(outroSection, "--outro-progress", (viewportHeight - rect.top) / (viewportHeight * 0.85));
      }

      if (stripTrack) {
        const halfWidth = stripTrack.scrollWidth / 2;
        if (halfWidth > 0) {
          const shift = (scrollY * 0.22) % halfWidth;
          stripTrack.style.transform = `translate3d(${-shift}px, 0, 0)`;
        }
      }
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    if (reducedMotion) {
      setFinalState();
      return;
    }

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (index + 1) % projects.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (index - 1 + projects.length) % projects.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = projects.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveProject(next);
    tabs.current[next]?.focus();
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true"><span className="scroll-progress-bar" /></div>
      <div className="grain" aria-hidden="true" />
      <div className="side-rail" aria-hidden="true">SOFTWARE FOR THE USER — NOT THE MASSES — HYPERONX</div>
      <div className="scroll-readout" aria-hidden="true">
        SCR <span ref={readoutRef}>000</span>%
      </div>

      <main id="main" tabIndex={-1}>
        <div className="hero-stage">
          <section className="hero" id="top" aria-label="HyperonX introduction">
            <img className="hero-photo" src="./images/circuit-board.jpg" alt="" />
            <div className="hero-shade" aria-hidden="true" />
            <div className="hero-shell">
              <header
                className="site-header container"
                onKeyDown={(event) => {
                  if (event.key === "Escape" && menuOpen) {
                    setMenuOpen(false);
                    menuButton.current?.focus();
                  }
                }}
              >
                <a className="header-brand" href="#top" aria-label="HyperonX home">
                  <BrandMark />
                  <span>Hyperon<span className="brand-x">X</span></span>
                </a>

                <nav className="desktop-nav" aria-label="Main navigation">
                  <a href="#work"><Decode text="Projects" /></a>
                  <a href="#approach"><Decode text="Our thinking" /></a>
                  <a className="nav-discord" href={DISCORD} target="_blank" rel="noreferrer">
                    <Decode text="Discord" /> <Arrow diagonal />
                  </a>
                  <a className="nav-github" href={GITHUB} target="_blank" rel="noreferrer">
                    <Decode text="GitHub" /> <Arrow diagonal />
                  </a>
                </nav>

                <button
                  className="menu-toggle"
                  type="button"
                  ref={menuButton}
                  aria-expanded={menuOpen}
                  aria-controls="mobile-navigation"
                  onClick={() => setMenuOpen(!menuOpen)}
                >
                  {menuOpen ? "CLOSE" : "MENU"}
                  <span className={menuOpen ? "menu-symbol is-open" : "menu-symbol"} aria-hidden="true">
                    <span />
                    <span />
                  </span>
                </button>

                <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation" hidden={!menuOpen}>
                  <a href="#work" onClick={() => setMenuOpen(false)}>Projects <Arrow /></a>
                  <a href="#approach" onClick={() => setMenuOpen(false)}>Our thinking <Arrow /></a>
                  <a href={DISCORD} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>
                    Discord <Arrow diagonal />
                  </a>
                  <a href={GITHUB} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>
                    GitHub <Arrow diagonal />
                  </a>
                </nav>
              </header>

              <div className="hero-content container">
                <p className="hero-kicker"><span>INDEPENDENT</span><span>OPEN SOURCE</span><span>USER-FIRST</span></p>
                <h1 className="hero-brand" aria-label="HyperonX">
                  {brandLetters.map((letter, index) => (
                    <span
                      key={`${letter}-${index}`}
                      className={index === brandLetters.length - 1 ? "hero-letter hero-letter-x" : "hero-letter"}
                      style={{ "--letter-index": index } as CSSProperties}
                      aria-hidden="true"
                    >
                      {letter}
                    </span>
                  ))}
                </h1>
                <p className="hero-statement">
                  <span className="hero-statement-line">Software for the user.</span>
                  <span className="hero-statement-line hero-statement-muted">Not the masses.</span>
                </p>
                <div className="hero-bottom-row">
                  <p className="hero-description">
                    Independent software that puts people, not platforms, in control.
                  </p>
                  <a className="button button-light" href="#work">
                    <Decode text="EXPLORE THE WORK" />
                    <Arrow />
                  </a>
                </div>
                <div className="hero-scroll-cue" aria-hidden="true">
                  <span>SCROLL</span>
                  <span className="scroll-cue-line"><span /></span>
                  <span>001</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        <section className="manifesto-stage" aria-label="HyperonX manifesto">
          <div className="manifesto">
            <p className="manifesto-label"><Decode text="01 / THE POINT" /></p>
            <p className="manifesto-text">
              {manifestoWords.map((word, index) => (
                <span
                  key={`${word}-${index}`}
                  className={index >= 4 ? "manifesto-word manifesto-word-muted" : "manifesto-word"}
                  style={{ "--word-index": index } as CSSProperties}
                >
                  {word}
                </span>
              ))}
            </p>
            <p className="manifesto-note">People first. Platforms second. If at all.</p>
          </div>
        </section>

        <div className="kinetic-strip" aria-hidden="true">
          <div className="kinetic-strip-track">
            <div className="kinetic-strip-marquee">
              {stripWords.map((word, index) => <span key={`${word}-${index}`}>{word}</span>)}
            </div>
          </div>
        </div>

        <section className="work-section" id="work">
          <div className="container">
            <div className="section-topline">
              <p className="section-label"><Decode text="02 / SELECTED WORK" /></p>
              <a className="small-link" href={GITHUB} target="_blank" rel="noreferrer">
                <Decode text="ALL PROJECTS ON GITHUB" /> <Arrow diagonal />
              </a>
            </div>

            <div className="work-heading">
              <h2>
                <span className="work-line">THE WORK,</span>
                <span className="work-line">IN THE OPEN<span>.</span></span>
              </h2>
              <p>Tools and experiments for people who want more say in how their technology works.</p>
            </div>

            <div className="project-browser">
              <div className="project-list">
                <div role="tablist" aria-label="Select a project" aria-orientation="vertical">
                  {projects.map((item, index) => (
                    <button
                      className="project-tab"
                      type="button"
                      role="tab"
                      id={`tab-${item.id}`}
                      aria-controls="project-panel"
                      aria-selected={activeProject === index}
                      tabIndex={activeProject === index ? 0 : -1}
                      ref={(element) => { tabs.current[index] = element; }}
                      onClick={() => setActiveProject(index)}
                      onKeyDown={(event) => handleTabKeyDown(event, index)}
                      key={item.id}
                    >
                      <span className="project-number">{item.number}</span>
                      <span className="project-name">{item.name}</span>
                      <span className="project-tab-arrow"><Arrow /></span>
                    </button>
                  ))}
                </div>
                <p className="project-list-note">SELECT A PROJECT TO EXPLORE</p>
              </div>

              <div
                className="project-panel"
                role="tabpanel"
                id="project-panel"
                aria-labelledby={`tab-${project.id}`}
                tabIndex={0}
                key={project.id}
              >
                <div className="panel-meta">
                  <span>{project.number} / {project.category}</span>
                  <span>{project.language}</span>
                </div>
                <div className="project-diagram">
                  <ProjectDiagram id={project.id} />
                  <div className="diagram-caption">
                    <span>FIG. {project.number}</span>
                    <span>{project.figure}</span>
                  </div>
                </div>
                <ul className="project-specs">
                  {project.specs.map((spec) => <li key={spec}>{spec}</li>)}
                </ul>
                <div className="project-details">
                  <div>
                    <h3>{project.headline}</h3>
                    <p>{project.description}</p>
                  </div>
                  <a className="project-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`View the ${project.name} repository on GitHub`}>
                    <Decode text="VIEW REPOSITORY" />
                    <Arrow diagonal />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="principles-section" id="principles">
          <div className="container">
            <div className="section-topline">
              <p className="section-label"><Decode text="03 / WHAT WE REFUSE" /></p>
              <a className="small-link" href="#work">
                <Decode text="THE ALTERNATIVE, BUILT" /> <Arrow />
              </a>
            </div>

            <div className="principles-heading">
              <h2>
                <span className="work-line">REFUSE THE</span>
                <span className="work-line">DEFAULT<span>.</span></span>
              </h2>
              <p>
                Most software is designed around scarcity, centralized ownership, and
                unnecessary complexity. We look for systems where the architecture
                itself is the problem — and build the alternative.
              </p>
            </div>

            <div className="principles-columns">
              <div className="principles-col">
                <p className="principles-col-label">REFUSE —</p>
                <ul>
                  {refusals.map((item, index) => (
                    <li key={item} style={{ "--item-index": index } as CSSProperties}>
                      <span className="principles-index">{String(index + 1).padStart(2, "0")}</span>
                      <span className="strike">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="principles-col principles-col-build">
                <p className="principles-col-label">BUILD +</p>
                <ul>
                  {builds.map((item, index) => (
                    <li key={item} style={{ "--item-index": index + refusals.length } as CSSProperties}>
                      <span className="principles-index">+</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="approach-section" id="approach">
          <div className="approach-image">
            <img src="./images/hands-keyboard.jpg" alt="Hands using a keyboard" loading="lazy" />
          </div>
          <div className="approach-copy">
            <p className="section-label"><Decode text="04 / OUR POINT OF VIEW" /></p>
            <h2>
              <span className="approach-line">THE USER</span>
              <span className="approach-line">IS THE POINT<span>.</span></span>
            </h2>
            <p className="approach-description">
              Technology should answer to the person using it. We build open alternatives to systems that keep people locked in.
            </p>
            <dl className="registry">
              <div>
                <dt>PUBLIC REPOS</dt>
                <dd>08</dd>
              </div>
              <div>
                <dt>LANGUAGES</dt>
                <dd>06</dd>
              </div>
              <div>
                <dt>LICENSES</dt>
                <dd>APACHE · MIT</dd>
              </div>
            </dl>
            <a className="text-link" href="#work"><Decode text="MEET THE PROJECTS" /> <Arrow /></a>
          </div>
        </section>

        <section className="outro-section">
          <div className="container">
            <div className="section-topline outro-topline">
              <p className="section-label"><Decode text="05 / OPEN SOURCE" /></p>
              <BrandMark />
            </div>
            <div className="outro-content">
              <h2>
                <span className="outro-line">TAKE A LOOK</span>
                <span className="outro-line">UNDER THE HOOD<span>.</span></span>
              </h2>
              <div className="outro-action">
                <p>Our work lives in public. Explore the code, follow along, or talk to us directly.</p>
                <a className="button button-light" href={DISCORD} target="_blank" rel="noreferrer">
                  <Decode text="JOIN THE DISCORD" />
                  <Arrow diagonal />
                </a>
                <a className="button button-outline" href={GITHUB} target="_blank" rel="noreferrer">
                  <Decode text="FIND US ON GITHUB" />
                  <Arrow diagonal />
                </a>
              </div>
            </div>
            <div className="outro-wordmark" aria-hidden="true">
              {brandLetters.map((letter, index) => (
                <span
                  key={`${letter}-${index}`}
                  className={index === brandLetters.length - 1 ? "outro-letter outro-letter-x" : "outro-letter"}
                  style={{ "--letter-index": index } as CSSProperties}
                >
                  {letter}
                </span>
              ))}
            </div>
            <div className="footer-index">
              {projects.map((item) => (
                <a key={item.id} href={item.url} target="_blank" rel="noreferrer">
                  {item.name} <Arrow diagonal />
                </a>
              ))}
            </div>
            <footer className="site-footer">
              <span>&copy; {new Date().getFullYear()} HYPERONX</span>
              <span><UtcClock /> — BUILT FOR THE USER</span>
              <a href="#top">BACK TO TOP <span className="back-arrow"><Arrow /></span></a>
            </footer>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
