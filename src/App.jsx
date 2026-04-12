/*
  SHANZHAI MICROSITE
  ==================
  A single-page lesson microsite for Art History / Theory.
  
  HOW TO EDIT:
  - All lesson content lives in the LESSON_DATA object below.
  - Sections can be toggled on/off by setting "visible: false" in each section.
  - Replace image placeholders by setting the "image" property in artist cases.
  - Sorting activity statements can be added or changed in LESSON_DATA.activity.statements.
  - Constellation nodes and definitions are in LESSON_DATA.constellation.nodes.
*/

import { useState, useRef, useCallback } from "react";

/* ============================================================
   LESSON DATA — Edit all text content here
   ============================================================ */
const LESSON_DATA = {
  
  hero: {
    visible: true,
    title: "Shanzhai",
    titleChinese: "山寨",
    subtitle: "Originality, Copying, and the Contingency of the Art Market",
    framingSentence: "If value depends on originality, and originality is not universal, what happens to the whole system?",
    cta: "Enter Lesson",
  },

  openingQuestion: {
    visible: true,
    heading: "A Translation Problem",
    terms: ["fake", "copy", "knockoff", "forgery", "imitation"],
    question1: "What does it mean that there is no precise equivalent in English for 山寨?",
    question2: "What does that untranslatability reveal about the concepts we take for granted?",
    reflectionPrompt: "Write 2–3 sentences in response before continuing.",
    reflectionPlaceholder: "The gap between 山寨 and its nearest English equivalents suggests…",
  },

  han: {
    visible: true,
    heading: "Byung-Chul Han: Shanzhai as Transformation",
    intro: "In Shanzhai: Deconstruction in Chinese (2011), Byung-Chul Han argues that the Western concept of original authorship is not a universal truth but a historically and culturally specific construction.",
    excerpts: [
      {
        id: "han1",
        quote: "In Chinese thought, things do not have a fixed, stable identity. They are processes, transitions, transformations. The copy is not a degradation of an original — it is a continuation of a process.",
        attribution: "Byung-Chul Han, Shanzhai (paraphrase)",
        prompt: "What idea of originality is being challenged here?",
      },
      {
        id: "han2",
        quote: "Creativity in the Western sense presupposes a sovereign subject who creates ex nihilo — from nothing. Chinese aesthetics has no such concept. Creation is always a transformation of what already exists.",
        attribution: "Byung-Chul Han, Shanzhai (paraphrase)",
        prompt: "What does 'creation from nothing' assume about the artist?",
      },
      {
        id: "han3",
        quote: "Shanzhai is not a counterfeit. It is a flexible adaptation that takes what exists and makes it responsive to local conditions. The process itself is the work.",
        attribution: "Byung-Chul Han, Shanzhai (paraphrase)",
        prompt: "If the process is the work, what happens to the finished object as a commodity?",
      },
    ],
    glossary: [
      { term: "Originality", definition: "The quality of being the first instance of something; in Western aesthetics, often tied to individual creative genius and the idea of creation ex nihilo (from nothing)." },
      { term: "Authorship", definition: "The attribution of a work to a specific originating person or entity. Authorship anchors legal ownership, market value, and critical reputation." },
      { term: "Transformation", definition: "Han's term for shanzhai production: not mere copying but an adaptive, process-based form of making that modifies and extends an existing form." },
      { term: "Process", definition: "In Chinese aesthetic tradition, the emphasis on change, flow, and becoming over fixed, stable identity. The opposite of the Western 'finished object'." },
      { term: "Authenticity", definition: "The quality of being genuine, real, or true to origin. In art, often used to distinguish original works from copies — a distinction shanzhai philosophy complicates." },
    ],
  },

  benjamin: {
    visible: true,
    heading: "Two Frameworks: Benjamin and Han",
    intro: "Walter Benjamin's concept of aura and Byung-Chul Han's theory of shanzhai offer competing accounts of where value comes from.",
    benjaminPhrases: ["aura", "unique existence", "presence in place and time", "the here and now", "original object", "authenticity", "ritual value", "distance"],
    hanPhrases: ["transformation", "adaptation", "process over object", "flexibility", "local conditions", "no fixed identity", "continuation", "non-originalist creativity"],
    sortPrompt: "Sort these phrases under the thinker they belong to. Click a phrase to move it.",
    finalQuestion: "What changes in the value system of art when we move from one framework to the other?",
  },

  artists: {
    visible: true,
    heading: "Artist Cases",
    cases: [
      {
        id: "xu-zhen",
        artist: "Xu Zhen / MadeIn Company",
        dates: "est. 2009, Shanghai",
        // Replace with actual image path: image: "/images/xu-zhen.jpg"
        image: null,
        imageAlt: "Xu Zhen / MadeIn Company — image placeholder",
        text: "In 2009, artist Xu Zhen rebranded himself as MadeIn Company — a corporate entity that functions simultaneously as an artist, a brand, and a critique of both. The company produces artworks that absorb and repackage global art history, luxury aesthetics, and political iconography under a corporate structure. The question of where individual authorship ends and institutional production begins is deliberately left unresolved.",
        questions: [
          "What happens when the artist becomes a brand or corporation?",
          "Is this shanzhai, critique, or both — and can those positions coexist?",
          "Does individual authorship still matter when the 'author' is a company?",
        ],
      },
      {
        id: "guan-xiao",
        artist: "Guan Xiao",
        dates: "Action! (2017)",
        // Replace with actual image path: image: "/images/guan-xiao-action.jpg"
        image: null,
        imageAlt: "Guan Xiao, Action! (2017) — image placeholder",
        text: "Guan Xiao's video work Action! (2017) assembles found footage from the internet — product advertisements, nature documentaries, exercise videos, news broadcasts — into dense, rapid montages. The 'original' source material is always already secondary: the footage exists online as copies of copies. The work's meaning emerges entirely from the logic of assembly, juxtaposition, and rhythm rather than from any claim to original production.",
        questions: [
          "Where is the 'original' in a work made entirely from sampled internet footage?",
          "If authorship is the act of assembly, where does value come from?",
          "What happens to attribution and price when the raw material is freely available to anyone?",
        ],
      },
    ],
  },

  activity: {
    visible: true,
    heading: "Activity: Original / Copy / Transformation Sorter",
    instruction: "Sort each statement into the column that best describes it. Some may resist easy categorisation — that resistance is the point.",
    columns: ["Original", "Copy", "Transformation", "Unstable / Unclear"],
    statements: [
      { id: "s1", text: "A workshop reproduces an existing design but adapts it to local materials and conditions." },
      { id: "s2", text: "An artist samples found footage and edits it into a new formal structure." },
      { id: "s3", text: "A luxury brand logo is reproduced on an object with modifications." },
      { id: "s4", text: "A corporation presents itself as an artwork." },
      { id: "s5", text: "A hand-copied scroll changes slightly over generations of copying." },
      { id: "s6", text: "A musician records a new version of a folk song no one composed individually." },
      { id: "s7", text: "A factory produces an object identical in appearance to a museum piece but with no claim to being that piece." },
      { id: "s8", text: "An artist cites another artist's gesture so precisely the audience cannot tell the difference." },
    ],
    reflectionQ1: "Which category became the hardest to define?",
    reflectionQ2: "What does that difficulty reveal about the art market's value system?",
    reflectionPlaceholder1: "The hardest category was… because…",
    reflectionPlaceholder2: "This difficulty reveals that the market depends on…",
  },

  constellation: {
    visible: true,
    heading: "Concept Constellation",
    prompt1: "Which concepts depend on each other?",
    prompt2: "Which concepts does shanzhai destabilise?",
    nodes: [
      { id: "originality", label: "Originality", x: 50, y: 12, definition: "The condition of being first, unique, uncaught by any prior form. Western art markets treat originality as the primary source of value." },
      { id: "aura", label: "Aura", x: 18, y: 28, definition: "Benjamin's term for the quality of a unique original: its presence in a specific time and place. Aura is destroyed by mechanical reproduction." },
      { id: "authorship", label: "Authorship", x: 80, y: 28, definition: "Attribution of a work to a named individual. Grounds legal ownership, market valuation, and critical interpretation." },
      { id: "authenticity", label: "Authenticity", x: 35, y: 44, definition: "The quality of being the genuine article — traceable to its original source. Certificates of authenticity are the market's answer to doubt." },
      { id: "process", label: "Process", x: 65, y: 44, definition: "Han's emphasis: value resides in the act of making and transforming, not in a finished, fixed object." },
      { id: "copy", label: "Copy", x: 15, y: 60, definition: "A reproduction of an existing work. In Western law and aesthetics, the copy is defined by its secondary relationship to an original." },
      { id: "transformation", label: "Transformation", x: 50, y: 64, definition: "Han's concept of shanzhai production: adaptive, process-based making that extends and modifies existing forms without claiming a sovereign origin." },
      { id: "brand", label: "Brand", x: 82, y: 60, definition: "A system of marks, names, and associations that transfers value from producer identity to product. MadeIn Company exploits this transfer." },
      { id: "remix", label: "Remix", x: 28, y: 78, definition: "A recombination of existing material into a new form. Common in digital culture; legally and aesthetically ambiguous." },
      { id: "marketValue", label: "Market Value", x: 62, y: 82, definition: "The price an object commands in exchange. Depends on scarcity, attribution, authentication, and institutional prestige — all of which shanzhai unsettles." },
      { id: "contingency", label: "Contingency", x: 50, y: 92, definition: "The condition of being dependent on circumstances rather than necessary. If originality is culturally specific, the entire value system built on it is contingent — it could be otherwise." },
    ],
    connections: [
      ["originality", "aura"],
      ["originality", "authorship"],
      ["originality", "authenticity"],
      ["aura", "authenticity"],
      ["authorship", "brand"],
      ["authenticity", "copy"],
      ["authenticity", "marketValue"],
      ["process", "transformation"],
      ["transformation", "remix"],
      ["copy", "transformation"],
      ["marketValue", "contingency"],
      ["originality", "contingency"],
      ["brand", "marketValue"],
    ],
  },

  finalReflection: {
    visible: true,
    heading: "Is the System Contingent?",
    prompt: "If the art market depends on the unique, original, authored object — and that concept is culturally specific and philosophically contested — what does that mean for the whole system?",
    starters: [
      "The system depends on…",
      "Shanzhai challenges this by…",
      "This changes how we understand value because…",
    ],
    placeholder: "Write a paragraph-length response. Use one of the sentence starters above if helpful.",
  },
};

/* ============================================================
   STYLES — Inline CSS-in-JS variables for Swiss minimal palette
   ============================================================ */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #f7f5f0;
    --bg-card: #ffffff;
    --text: #1a1a1a;
    --text-muted: #6b6b6b;
    --text-faint: #9a9a9a;
    --accent: #c44a00;
    --border: rgba(26,26,26,0.10);
    --border-strong: rgba(26,26,26,0.22);
    --font: 'Inter', system-ui, sans-serif;
    --section-gap: 7rem;
    --max: 860px;
  }

  body, html, #root {
    background: var(--bg);
    color: var(--text);
    font-family: var(--font);
    font-size: 16px;
    line-height: 1.65;
    -webkit-font-smoothing: antialiased;
    text-align: left;
    display: block;
    width: auto;
    max-width: 100%;
    margin: 0;
    border: none;
  }

  .sr-only {
    position: absolute; width: 1px; height: 1px;
    padding: 0; margin: -1px; overflow: hidden;
    clip: rect(0,0,0,0); white-space: nowrap; border: 0;
  }

  ::selection { background: rgba(196,74,0,0.15); }

  textarea {
    width: 100%;
    font-family: var(--font);
    font-size: 14px;
    color: var(--text);
    background: var(--bg-card);
    border: 0.5px solid var(--border-strong);
    border-radius: 4px;
    padding: 12px 14px;
    resize: vertical;
    min-height: 90px;
    outline: none;
    transition: border-color 0.15s;
    line-height: 1.6;
  }
  textarea:focus { border-color: var(--accent); }
  textarea::placeholder { color: var(--text-faint); }

  button {
    cursor: pointer;
    font-family: var(--font);
  }

  a { color: var(--accent); }

  @media (max-width: 640px) {
    :root { --section-gap: 4rem; }
  }
`;

/* ============================================================
   LAYOUT UTILITIES
   ============================================================ */
const Section = ({ id, style, children }) => (
  <section id={id} style={{ padding: `var(--section-gap) 1.5rem`, borderBottom: "0.5px solid var(--border)", ...style }}>
    <div style={{ maxWidth: "var(--max)", margin: "0 auto" }}>
      {children}
    </div>
  </section>
);

const SectionLabel = ({ children }) => (
  <p style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-faint)", marginBottom: "1.5rem" }}>
    {children}
  </p>
);

const H2 = ({ children, style }) => (
  <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 400, lineHeight: 1.25, letterSpacing: "-0.01em", marginBottom: "1.5rem", ...style }}>
    {children}
  </h2>
);

const Body = ({ children, style }) => (
  <p style={{ fontSize: 15, color: "var(--text-muted)", lineHeight: 1.75, ...style }}>
    {children}
  </p>
);

const Divider = ({ style }) => (
  <div style={{ height: "0.5px", background: "var(--border)", margin: "2rem 0", ...style }} />
);

/* ============================================================
   NAV
   ============================================================ */
function Nav({ sections, activeSection }) {
  const scroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "rgba(247,245,240,0.92)", backdropFilter: "blur(8px)",
      borderBottom: "0.5px solid var(--border)",
      padding: "0 1.5rem", height: 52,
    }}>
      <div style={{
        maxWidth: "var(--max)", margin: "0 auto", height: "100%",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <span style={{ fontSize: 13, fontWeight: 500, letterSpacing: "0.04em" }}>
          Shanzhai <span style={{ color: "var(--text-faint)", fontWeight: 300 }}>山寨</span>
        </span>
        <div style={{ display: "flex", gap: 4 }}>
          {sections.map(s => (
            <button key={s.id} onClick={() => scroll(s.id)} style={{
              background: "none", border: "none", padding: "6px 10px",
              fontSize: 12, color: activeSection === s.id ? "var(--accent)" : "var(--text-faint)",
              fontWeight: activeSection === s.id ? 500 : 400,
              letterSpacing: "0.03em", borderRadius: 3,
              transition: "color 0.15s",
            }}>
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

/* ============================================================
   SECTION 1: HERO
   ============================================================ */
function HeroSection({ data }) {
  const scroll = () => document.getElementById("opening")?.scrollIntoView({ behavior: "smooth" });
  return (
    <section id="hero" style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      justifyContent: "flex-end", padding: "2rem 1.5rem 5rem",
      borderBottom: "0.5px solid var(--border)",
    }}>
      <div style={{ maxWidth: "var(--max)", margin: "0 auto", width: "100%" }}>
        <SectionLabel>Art History / Theory — Lesson</SectionLabel>
        <h1 style={{
          fontSize: "clamp(3rem, 8vw, 6.5rem)", fontWeight: 300,
          letterSpacing: "-0.03em", lineHeight: 0.95,
          marginBottom: "0.4em",
        }}>
          {data.title}<br />
          <span style={{ color: "var(--text-faint)" }}>{data.titleChinese}</span>
        </h1>
        <p style={{ fontSize: "clamp(1rem, 2.5vw, 1.35rem)", color: "var(--text-muted)", fontWeight: 300, maxWidth: 560, marginBottom: "1.5rem", lineHeight: 1.4 }}>
          {data.subtitle}
        </p>
        <div style={{ height: "0.5px", background: "var(--border-strong)", maxWidth: 560, marginBottom: "1.5rem" }} />
        <p style={{ fontSize: 14, color: "var(--text-faint)", fontStyle: "italic", maxWidth: 500, marginBottom: "2.5rem", lineHeight: 1.6 }}>
          {data.framingSentence}
        </p>
        <button onClick={scroll} style={{
          background: "var(--text)", color: "var(--bg)", border: "none",
          padding: "13px 28px", fontSize: 13, fontWeight: 500,
          letterSpacing: "0.06em", textTransform: "uppercase",
          borderRadius: 2, cursor: "pointer", transition: "opacity 0.15s",
        }}
          onMouseEnter={e => e.target.style.opacity = 0.8}
          onMouseLeave={e => e.target.style.opacity = 1}
        >
          {data.cta}
        </button>
      </div>
    </section>
  );
}

/* ============================================================
   SECTION 2: OPENING QUESTION
   ============================================================ */
function OpeningSection({ data }) {
  const [response, setResponse] = useState("");
  return (
    <Section id="opening">
      <SectionLabel>01 — Opening Question</SectionLabel>
      <H2>{data.heading}</H2>
      <Body style={{ marginBottom: "2.5rem" }}>
        Consider the English words we use when trying to translate 山寨:
      </Body>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: "2.5rem" }}>
        {data.terms.map(t => (
          <span key={t} style={{
            padding: "8px 18px", border: "0.5px solid var(--border-strong)",
            borderRadius: 2, fontSize: 14, fontWeight: 400,
            letterSpacing: "0.02em", background: "var(--bg-card)",
          }}>
            {t}
          </span>
        ))}
      </div>
      <div style={{
        borderLeft: "2px solid var(--accent)", paddingLeft: "1.25rem",
        marginBottom: "2.5rem",
      }}>
        <p style={{ fontSize: 16, lineHeight: 1.7, marginBottom: "1rem" }}>{data.question1}</p>
        <p style={{ fontSize: 16, lineHeight: 1.7, color: "var(--text-muted)" }}>{data.question2}</p>
      </div>
      <div style={{
        background: "var(--bg-card)", border: "0.5px solid var(--border)",
        borderRadius: 4, padding: "1.25rem",
      }}>
        <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-faint)", marginBottom: "0.75rem" }}>
          Your response — {data.reflectionPrompt}
        </p>
        <textarea
          value={response}
          onChange={e => setResponse(e.target.value)}
          placeholder={data.reflectionPlaceholder}
          rows={4}
        />
      </div>
    </Section>
  );
}

/* ============================================================
   SECTION 3: BYUNG-CHUL HAN
   ============================================================ */
function HanSection({ data }) {
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [glossaryTerm, setGlossaryTerm] = useState(null);
  const [responses, setResponses] = useState({});

  const openTerm = (term) => {
    setGlossaryTerm(term);
    setGlossaryOpen(true);
  };

  return (
    <Section id="han">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "2rem" }}>
        <div>
          <SectionLabel>02 — Byung-Chul Han</SectionLabel>
          <H2 style={{ marginBottom: "0.5rem" }}>{data.heading}</H2>
        </div>
        <button onClick={() => setGlossaryOpen(true)} style={{
          background: "none", border: "0.5px solid var(--border-strong)",
          padding: "7px 14px", fontSize: 12, fontWeight: 500,
          letterSpacing: "0.06em", textTransform: "uppercase",
          color: "var(--text-muted)", borderRadius: 2,
          transition: "all 0.15s", flexShrink: 0,
        }}
          onMouseEnter={e => { e.target.style.background = "var(--bg-card)"; }}
          onMouseLeave={e => { e.target.style.background = "none"; }}
        >
          Glossary
        </button>
      </div>

      <Body style={{ marginBottom: "2.5rem" }}>{data.intro}</Body>

      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        {data.excerpts.map((ex, i) => (
          <div key={ex.id} style={{
            background: "var(--bg-card)", border: "0.5px solid var(--border)",
            borderRadius: 4, overflow: "hidden",
          }}>
            <div style={{ padding: "1.5rem 1.5rem 1.25rem" }}>
              <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-faint)", marginBottom: "1rem" }}>
                Excerpt {i + 1}
              </p>
              <blockquote style={{
                fontSize: 16, lineHeight: 1.75, fontWeight: 300,
                borderLeft: "2px solid var(--accent)", paddingLeft: "1.25rem",
                marginBottom: "1rem", color: "var(--text)",
              }}>
                {ex.quote}
              </blockquote>
              <p style={{ fontSize: 12, color: "var(--text-faint)", marginBottom: "1.25rem" }}>— {ex.attribution}</p>
              <Divider style={{ margin: "0 0 1.25rem" }} />
              <p style={{ fontSize: 13, fontWeight: 500, color: "var(--text-muted)", marginBottom: "0.6rem", letterSpacing: "0.01em" }}>
                {ex.prompt}
              </p>
              <textarea
                value={responses[ex.id] || ""}
                onChange={e => setResponses(r => ({ ...r, [ex.id]: e.target.value }))}
                placeholder="Your response…"
                rows={2}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Glossary overlay */}
      {glossaryOpen && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(26,26,26,0.5)",
          zIndex: 200, display: "flex", justifyContent: "flex-end",
        }}
          onClick={() => { setGlossaryOpen(false); setGlossaryTerm(null); }}
        >
          <div style={{
            width: "min(380px, 90vw)", background: "var(--bg-card)",
            height: "100%", overflowY: "auto", padding: "2rem",
            borderLeft: "0.5px solid var(--border-strong)",
          }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.75rem" }}>
              <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-faint)" }}>Glossary</p>
              <button onClick={() => setGlossaryOpen(false)} style={{
                background: "none", border: "none", fontSize: 20, color: "var(--text-faint)", cursor: "pointer", lineHeight: 1,
              }}>×</button>
            </div>
            {data.glossary.map(g => (
              <div key={g.term} style={{ marginBottom: "1.5rem", paddingBottom: "1.5rem", borderBottom: "0.5px solid var(--border)" }}>
                <p style={{ fontSize: 14, fontWeight: 500, marginBottom: "0.4rem" }}>{g.term}</p>
                <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.65 }}>{g.definition}</p>
              </div>
            ))}
            <p style={{ fontSize: 12, color: "var(--text-faint)", fontStyle: "italic", marginTop: "1rem" }}>Click outside to close.</p>
          </div>
        </div>
      )}
    </Section>
  );
}

/* ============================================================
   SECTION 4: BENJAMIN vs HAN COMPARISON + SORTER
   ============================================================ */
function BenjaminSection({ data }) {
  // Each phrase starts unassigned; clicking toggles between ben/han/unassigned
  const allPhrases = [...data.benjaminPhrases.map(p => ({ text: p, origin: "ben" })), ...data.hanPhrases.map(p => ({ text: p, origin: "han" }))];
  const shuffled = useRef([...allPhrases].sort(() => Math.random() - 0.5));
  const [assignments, setAssignments] = useState({});
  const [checked, setChecked] = useState(false);
  const [finalResponse, setFinalResponse] = useState("");

  const assign = (text, side) => {
    if (checked) return;
    setAssignments(a => ({ ...a, [text]: a[text] === side ? null : side }));
  };

  const score = () => {
    let correct = 0, total = allPhrases.length;
    for (const p of allPhrases) {
      if (assignments[p.text] === p.origin) correct++;
    }
    return { correct, total };
  };

  const colStyle = (side) => ({
    flex: 1, minWidth: 0,
    background: "var(--bg-card)", border: "0.5px solid var(--border)",
    borderRadius: 4, padding: "1.25rem",
  });

  return (
    <Section id="benjamin">
      <SectionLabel>03 — Comparison</SectionLabel>
      <H2>{data.heading}</H2>
      <Body style={{ marginBottom: "2.5rem" }}>{data.intro}</Body>

      {/* Split columns — always visible */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "2.5rem" }}>
        <div style={colStyle("ben")}>
          <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-faint)", marginBottom: "1rem" }}>Walter Benjamin</p>
          <p style={{ fontSize: 13, lineHeight: 1.7, color: "var(--text-muted)", marginBottom: "1rem" }}>Benjamin argues that the artwork possesses an <em>aura</em> — a quality inseparable from its unique existence in a particular time and place. Mechanical reproduction destroys this aura by eliminating the singularity of the original object. Value, for Benjamin, resides in presence.</p>
          <p style={{ fontSize: 12, color: "var(--text-faint)", fontStyle: "italic" }}>Key terms: aura, uniqueness, presence, the here and now, ritual value</p>
        </div>
        <div style={colStyle("han")}>
          <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-faint)", marginBottom: "1rem" }}>Byung-Chul Han</p>
          <p style={{ fontSize: 13, lineHeight: 1.7, color: "var(--text-muted)", marginBottom: "1rem" }}>Han argues that the Western obsession with the original is culturally specific. Chinese aesthetics emphasises transformation, process, and flexibility rather than fixed identity. Shanzhai products are not degraded copies — they are continuations of a process of adaptation.</p>
          <p style={{ fontSize: 12, color: "var(--text-faint)", fontStyle: "italic" }}>Key terms: transformation, process, flexibility, adaptation, non-originalist creativity</p>
        </div>
      </div>

      {/* Phrase sorter */}
      <div style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)", borderRadius: 4, padding: "1.5rem", marginBottom: "1.5rem" }}>
        <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-faint)", marginBottom: "0.75rem" }}>Activity — Phrase Sorter</p>
        <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: "1.25rem" }}>{data.sortPrompt}</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem", marginBottom: "1.25rem" }}>
          {["ben", "han"].map(side => (
            <div key={side}>
              <p style={{ fontSize: 12, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.08em", color: side === "ben" ? "#1a1a1a" : "var(--accent)", marginBottom: "0.6rem" }}>
                {side === "ben" ? "Benjamin" : "Han"}
              </p>
              <div style={{ minHeight: 60, background: "var(--bg)", borderRadius: 3, padding: "0.5rem", display: "flex", flexWrap: "wrap", gap: 6 }}>
                {shuffled.current.filter(p => assignments[p.text] === side).map(p => {
                  const correct = checked ? p.origin === side : null;
                  return (
                    <span key={p.text} onClick={() => assign(p.text, side)} style={{
                      padding: "5px 12px", borderRadius: 2, fontSize: 12, cursor: checked ? "default" : "pointer",
                      border: `0.5px solid ${checked ? (correct ? "#2d7a2d" : "#c44a00") : "var(--border-strong)"}`,
                      background: checked ? (correct ? "#f0f9f0" : "#fdf3ef") : "var(--bg-card)",
                      color: checked ? (correct ? "#2d7a2d" : "#c44a00") : "var(--text)",
                    }}>
                      {p.text}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: "1rem" }}>
          <p style={{ fontSize: 12, color: "var(--text-faint)", width: "100%", marginBottom: "0.4rem" }}>Unsorted:</p>
          {shuffled.current.filter(p => !assignments[p.text]).map(p => (
            <span key={p.text} style={{ display: "flex", gap: 4 }}>
              <button onClick={() => assign(p.text, "ben")} style={{
                padding: "5px 10px", borderRadius: "2px 0 0 2px", fontSize: 12,
                background: "none", border: "0.5px solid var(--border-strong)", cursor: "pointer",
                color: "var(--text-muted)", transition: "background 0.1s",
              }} title="Assign to Benjamin">B</button>
              <span style={{ padding: "5px 12px", fontSize: 12, background: "var(--bg-card)", border: "0.5px solid var(--border-strong)", borderLeft: "none", borderRight: "none" }}>
                {p.text}
              </span>
              <button onClick={() => assign(p.text, "han")} style={{
                padding: "5px 10px", borderRadius: "0 2px 2px 0", fontSize: 12,
                background: "none", border: "0.5px solid var(--border-strong)", cursor: "pointer",
                color: "var(--accent)", transition: "background 0.1s",
              }} title="Assign to Han">H</button>
            </span>
          ))}
        </div>
        {!checked ? (
          <button onClick={() => setChecked(true)} style={{
            background: "var(--text)", color: "var(--bg)", border: "none",
            padding: "9px 20px", fontSize: 12, fontWeight: 500, letterSpacing: "0.06em",
            textTransform: "uppercase", borderRadius: 2, cursor: "pointer",
          }}>
            Check answers
          </button>
        ) : (
          <p style={{ fontSize: 13, fontWeight: 500 }}>
            {score().correct} / {score().total} correct.
            <button onClick={() => { setChecked(false); setAssignments({}); }} style={{ marginLeft: 12, background: "none", border: "0.5px solid var(--border-strong)", padding: "4px 10px", fontSize: 12, borderRadius: 2, cursor: "pointer", color: "var(--text-muted)" }}>
              Reset
            </button>
          </p>
        )}
      </div>

      <Divider />
      <p style={{ fontSize: 15, lineHeight: 1.7, marginBottom: "0.75rem" }}>{data.finalQuestion}</p>
      <textarea placeholder="Your response…" rows={3} />
    </Section>
  );
}

/* ============================================================
   SECTION 5: ARTIST CASES
   ============================================================ */
function ArtistSection({ data }) {
  const [responses, setResponses] = useState({});
  return (
    <Section id="artists">
      <SectionLabel>04 — Artist Cases</SectionLabel>
      <H2>{data.heading}</H2>
      <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
        {data.cases.map(c => (
          <div key={c.id} style={{ border: "0.5px solid var(--border)", borderRadius: 4, overflow: "hidden", background: "var(--bg-card)" }}>
            {/* Image area — replace image: null with image: "/path/to/image.jpg" in LESSON_DATA */}
            <div style={{
              height: 220, background: c.image ? `url(${c.image}) center/cover no-repeat` : "var(--bg)",
              borderBottom: "0.5px solid var(--border)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {!c.image && (
                <div style={{ textAlign: "center" }}>
                  <p style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-faint)" }}>Image placeholder</p>
                  <p style={{ fontSize: 12, color: "var(--text-faint)", marginTop: 4 }}>{c.imageAlt}</p>
                </div>
              )}
            </div>
            <div style={{ padding: "1.5rem" }}>
              <p style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-faint)", marginBottom: "0.4rem" }}>{c.dates}</p>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 500, marginBottom: "1rem", letterSpacing: "-0.01em" }}>{c.artist}</h3>
              <Body style={{ marginBottom: "1.5rem" }}>{c.text}</Body>
              <Divider />
              <p style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-faint)", marginBottom: "1rem" }}>Response questions</p>
              {c.questions.map((q, qi) => (
                <div key={qi} style={{ marginBottom: "1rem" }}>
                  <p style={{ fontSize: 14, fontWeight: 500, marginBottom: "0.4rem", lineHeight: 1.5 }}>{q}</p>
                  <textarea
                    value={responses[`${c.id}-${qi}`] || ""}
                    onChange={e => setResponses(r => ({ ...r, [`${c.id}-${qi}`]: e.target.value }))}
                    placeholder="Your response…"
                    rows={2}
                    style={{ minHeight: 60 }}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ============================================================
   SECTION 6: SORTER ACTIVITY
   ============================================================ */
function ActivitySection({ data }) {
  const [placements, setPlacements] = useState({});
  const [r1, setR1] = useState("");
  const [r2, setR2] = useState("");
  const [dragging, setDragging] = useState(null);

  const place = (stmtId, col) => {
    setPlacements(p => ({ ...p, [stmtId]: p[stmtId] === col ? null : col }));
  };

  const handleDragStart = (id) => setDragging(id);
  const handleDrop = (col) => {
    if (dragging) { place(dragging, col); setDragging(null); }
  };

  const unplaced = data.statements.filter(s => !placements[s.id]);

  return (
    <Section id="activity">
      <SectionLabel>05 — Activity</SectionLabel>
      <H2>{data.heading}</H2>
      <Body style={{ marginBottom: "2rem" }}>{data.instruction}</Body>

      {/* Unplaced statements */}
      <div style={{ marginBottom: "1.5rem" }}>
        <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-faint)", marginBottom: "0.75rem" }}>Statements — drag or click a column to sort</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {unplaced.map(s => (
            <div key={s.id}
              draggable
              onDragStart={() => handleDragStart(s.id)}
              style={{
                background: "var(--bg-card)", border: "0.5px solid var(--border-strong)",
                borderRadius: 3, padding: "12px 14px", fontSize: 14, lineHeight: 1.6,
                cursor: "grab", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12,
              }}
            >
              <span>{s.text}</span>
              <div style={{ display: "flex", gap: 4, flexShrink: 0 }}>
                {data.columns.map(col => (
                  <button key={col} onClick={() => place(s.id, col)} style={{
                    background: "none", border: "0.5px solid var(--border-strong)",
                    borderRadius: 2, padding: "3px 8px", fontSize: 11,
                    cursor: "pointer", color: "var(--text-faint)", whiteSpace: "nowrap",
                    letterSpacing: "0.02em",
                  }}
                    title={`Sort as: ${col}`}
                  >
                    {col.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>
          ))}
          {unplaced.length === 0 && (
            <p style={{ fontSize: 13, color: "var(--text-faint)", fontStyle: "italic" }}>All statements sorted.</p>
          )}
        </div>
      </div>

      {/* Columns */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
        {data.columns.map(col => (
          <div key={col}
            onDragOver={e => e.preventDefault()}
            onDrop={() => handleDrop(col)}
            style={{
              background: "var(--bg)", border: "0.5px solid var(--border-strong)",
              borderRadius: 3, padding: "1rem", minHeight: 80,
            }}
          >
            <p style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-faint)", marginBottom: "0.75rem" }}>{col}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {data.statements.filter(s => placements[s.id] === col).map(s => (
                <div key={s.id}
                  draggable
                  onDragStart={() => handleDragStart(s.id)}
                  style={{
                    background: "var(--bg-card)", border: "0.5px solid var(--border)",
                    borderRadius: 2, padding: "8px 10px", fontSize: 12, lineHeight: 1.5, cursor: "grab",
                  }}
                >
                  {s.text}
                  <button onClick={() => place(s.id, col)} style={{
                    display: "block", background: "none", border: "none",
                    fontSize: 11, color: "var(--text-faint)", cursor: "pointer", marginTop: 4, padding: 0,
                  }}>
                    remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Divider />
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div>
          <p style={{ fontSize: 14, fontWeight: 500, marginBottom: "0.5rem" }}>{data.reflectionQ1}</p>
          <textarea value={r1} onChange={e => setR1(e.target.value)} placeholder={data.reflectionPlaceholder1} rows={2} />
        </div>
        <div>
          <p style={{ fontSize: 14, fontWeight: 500, marginBottom: "0.5rem" }}>{data.reflectionQ2}</p>
          <textarea value={r2} onChange={e => setR2(e.target.value)} placeholder={data.reflectionPlaceholder2} rows={2} />
        </div>
      </div>
    </Section>
  );
}

/* ============================================================
   SECTION 7: CONSTELLATION
   ============================================================ */
function ConstellationSection({ data }) {
  const [selected, setSelected] = useState(null);
  const svgRef = useRef(null);

  const W = 800, H = 480;

  const getXY = (n) => ({
    x: (n.x / 100) * W,
    y: (n.y / 100) * H,
  });

  const nodeMap = {};
  data.nodes.forEach(n => { nodeMap[n.id] = n; });

  return (
    <Section id="constellation">
      <SectionLabel>06 — Concept Constellation</SectionLabel>
      <H2>Concept Constellation</H2>
      <div style={{ marginBottom: "1.5rem" }}>
        <p style={{ fontSize: 15, color: "var(--text-muted)", marginBottom: "0.4rem" }}>{data.prompt1}</p>
        <p style={{ fontSize: 15, color: "var(--text-muted)" }}>{data.prompt2}</p>
      </div>

      <div style={{ border: "0.5px solid var(--border)", borderRadius: 4, overflow: "hidden", background: "var(--bg-card)", marginBottom: "1.5rem" }}>
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          style={{ width: "100%", display: "block" }}
          aria-label="Concept constellation diagram for shanzhai lesson"
        >
          {/* Connection lines */}
          {data.connections.map(([a, b]) => {
            const na = nodeMap[a], nb = nodeMap[b];
            if (!na || !nb) return null;
            const pa = getXY(na), pb = getXY(nb);
            return (
              <line key={`${a}-${b}`}
                x1={pa.x} y1={pa.y} x2={pb.x} y2={pb.y}
                stroke="rgba(26,26,26,0.12)" strokeWidth={1}
              />
            );
          })}

          {/* Nodes */}
          {data.nodes.map(n => {
            const { x, y } = getXY(n);
            const active = selected?.id === n.id;
            return (
              <g key={n.id} onClick={() => setSelected(active ? null : n)} style={{ cursor: "pointer" }}>
                <circle cx={x} cy={y} r={active ? 7 : 5}
                  fill={active ? "var(--accent, #c44a00)" : "rgba(26,26,26,0.5)"}
                  style={{ transition: "r 0.15s, fill 0.15s" }}
                />
                <text x={x} y={y - 11}
                  textAnchor="middle" fontSize={11} fill="rgba(26,26,26,0.75)"
                  fontFamily="Inter, system-ui, sans-serif"
                  fontWeight={active ? "500" : "400"}
                >
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Definition panel */}
      <div style={{
        minHeight: 72, background: "var(--bg-card)", border: "0.5px solid var(--border)",
        borderRadius: 4, padding: "1rem 1.25rem",
        transition: "all 0.2s",
      }}>
        {selected ? (
          <>
            <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "0.4rem" }}>
              {selected.label}
            </p>
            <p style={{ fontSize: 14, color: "var(--text-muted)", lineHeight: 1.7 }}>{selected.definition}</p>
          </>
        ) : (
          <p style={{ fontSize: 13, color: "var(--text-faint)", fontStyle: "italic" }}>Click a node to reveal its definition.</p>
        )}
      </div>
    </Section>
  );
}

/* ============================================================
   SECTION 8: FINAL REFLECTION
   ============================================================ */
function FinalSection({ data }) {
  const [response, setResponse] = useState("");
  return (
    <Section id="final" style={{ borderBottom: "none" }}>
      <SectionLabel>07 — Final Reflection</SectionLabel>
      <H2>{data.heading}</H2>
      <div style={{
        borderLeft: "2px solid var(--accent)", paddingLeft: "1.25rem",
        marginBottom: "2.5rem",
      }}>
        <p style={{ fontSize: 16, lineHeight: 1.8 }}>{data.prompt}</p>
      </div>
      <div style={{ background: "var(--bg-card)", border: "0.5px solid var(--border)", borderRadius: 4, padding: "1.25rem", marginBottom: "1.5rem" }}>
        <p style={{ fontSize: 12, fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-faint)", marginBottom: "0.75rem" }}>
          Optional sentence starters
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: "1.25rem" }}>
          {data.starters.map(s => (
            <button key={s} onClick={() => setResponse(r => r ? r + " " + s : s)} style={{
              background: "var(--bg)", border: "0.5px solid var(--border-strong)",
              borderRadius: 2, padding: "7px 14px", fontSize: 12, cursor: "pointer",
              color: "var(--text-muted)", fontFamily: "var(--font)",
              transition: "background 0.15s",
            }}
              onMouseEnter={e => e.target.style.background = "var(--bg-card)"}
              onMouseLeave={e => e.target.style.background = "var(--bg)"}
            >
              {s}
            </button>
          ))}
        </div>
        <textarea
          value={response}
          onChange={e => setResponse(e.target.value)}
          placeholder={data.placeholder}
          rows={6}
        />
      </div>
      <div style={{ paddingTop: "3rem", borderTop: "0.5px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <p style={{ fontSize: 11, fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-faint)" }}>
          Shanzhai 山寨 — Lesson End
        </p>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{
          background: "none", border: "0.5px solid var(--border-strong)",
          padding: "7px 16px", fontSize: 11, fontWeight: 500, letterSpacing: "0.08em",
          textTransform: "uppercase", color: "var(--text-faint)", borderRadius: 2, cursor: "pointer",
        }}>
          Back to top
        </button>
      </div>
    </Section>
  );
}

/* ============================================================
   ROOT APP
   ============================================================ */
const NAV_SECTIONS = [
  { id: "opening", label: "Opening" },
  { id: "han", label: "Han" },
  { id: "benjamin", label: "Benjamin" },
  { id: "artists", label: "Cases" },
  { id: "activity", label: "Activity" },
  { id: "constellation", label: "Constellation" },
  { id: "final", label: "Reflection" },
];

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  // Intersection observer to track active section in nav
  const observerRef = useRef(null);
  const sectionRefs = useCallback((node) => {
    if (observerRef.current) observerRef.current.disconnect();
    if (!node) return;
    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActiveSection(e.target.id);
        }
      },
      { threshold: 0.3 }
    );
    document.querySelectorAll("section[id]").forEach(s => observerRef.current.observe(s));
  }, []);

  const D = LESSON_DATA;
  return (
    <>
      <style>{CSS}</style>
      <h2 className="sr-only">Shanzhai: Originality, Copying, and the Contingency of the Art Market — Lesson Microsite</h2>
      <Nav sections={NAV_SECTIONS} activeSection={activeSection} />
      <main style={{ paddingTop: 52 }} ref={sectionRefs}>
        {D.hero.visible && <HeroSection data={D.hero} />}
        {D.openingQuestion.visible && <OpeningSection data={D.openingQuestion} />}
        {D.han.visible && <HanSection data={D.han} />}
        {D.benjamin.visible && <BenjaminSection data={D.benjamin} />}
        {D.artists.visible && <ArtistSection data={D.artists} />}
        {D.activity.visible && <ActivitySection data={D.activity} />}
        {D.constellation.visible && <ConstellationSection data={D.constellation} />}
        {D.finalReflection.visible && <FinalSection data={D.finalReflection} />}
      </main>
    </>
  );
}