import React, { useEffect, useMemo, useState } from "react";
import { ArrowRight, BookOpen, BriefcaseBusiness, Check, ChevronRight, Compass, GraduationCap, Brain, Lightbulb, LayoutDashboard, Menu, Search, Sparkles, Target, Trophy, X, Settings } from "lucide-react";
import { careers, questions } from "./data";
import { auth, googleProvider } from "./firebase";

import {
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";
const STORAGE_KEY = "futurepath-progress-v1";
const initial = { completed: [], saved: [], answers: {}, selectedCareer: null, name: "" };
function loadState() {
  try { return { ...initial, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") }; }
  catch { return initial; }
}


const navItems = [
  ["Overview", LayoutDashboard],
  ["Discover careers", Compass],
  ["Career finder", Sparkles],
  ["My roadmap", Target],
  ["College Finder AI", GraduationCap],
  ["Entrepreneurship AI", Lightbulb],
  ["AI Flashcards", BookOpen],
  ["AI Study Assistant", Brain],
  ["Appearance", Settings]
];


export default function App() {
  const [data, setData] = useState(loadState);
  const [user, setUser] = useState(null);
const [authLoading, setAuthLoading] = useState(true);
const [authMode, setAuthMode] = useState("signin");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [authError, setAuthError] = useState("");
  const [page, setPage] = useState("Overview");
  const [theme, setTheme] = useState(
  localStorage.getItem("futurepath-theme") || "light"
);

const [accent, setAccent] = useState(
  localStorage.getItem("futurepath-accent") || "#635bff"
);
useEffect(() => {
  document.documentElement.setAttribute("data-theme", theme);

  document.documentElement.style.setProperty(
    "--primary",
    accent
  );
  document.documentElement.style.setProperty("--secondary", accent);
}, [theme, accent]);
useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    setUser(currentUser);
    setAuthLoading(false);
  });

  return unsubscribe;
}, []);
const handleGoogleSignIn = async () => {
  try {
    setAuthError("");
    await signInWithPopup(auth, googleProvider);
  } catch (error) {
    setAuthError(error.message);
  }
};
const handleEmailAuth = async (e) => {
  e.preventDefault();

  try {
    setAuthError("");

    if (authMode === "signup") {
      await createUserWithEmailAndPassword(auth, email, password);
    } else {
      await signInWithEmailAndPassword(auth, email, password);
    }
  } catch (error) {
    setAuthError(error.message);
  }
};
const changeTheme = (value) => {
  setTheme(value);
  localStorage.setItem("futurepath-theme", value);
};

const changeAccent = (value) => {
  setAccent(value);
  localStorage.setItem("futurepath-accent", value);
};
useEffect(() => {
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.style.setProperty("--primary", accent);
}, [theme, accent]);
  const [collegePrompt, setCollegePrompt] = useState("");
const [collegeAnswer, setCollegeAnswer] = useState("");
const [collegeLoading, setCollegeLoading] = useState(false);
const [collegeError, setCollegeError] = useState("");
const [businessPrompt, setBusinessPrompt] = useState("");
const [businessAnswer, setBusinessAnswer] = useState("");
const [businessLoading, setBusinessLoading] = useState(false);
const [businessError, setBusinessError] = useState("");
const [flashcardPrompt, setFlashcardPrompt] = useState("");
const [flashcards, setFlashcards] = useState([]);
const [flashcardLoading, setFlashcardLoading] = useState(false);
const [flashcardError, setFlashcardError] = useState("");
const [flippedCards, setFlippedCards] = useState([]);
const [studyPrompt, setStudyPrompt] = useState("");
const [studyAnswer, setStudyAnswer] = useState("");
const [studyLoading, setStudyLoading] = useState(false);
const [studyError, setStudyError] = useState("");
const handleCollegeSearch = async () => {
  if (!collegePrompt.trim()) {
    setCollegeError("Please enter your interests or preferred course.");
    return;
  }

  setCollegeLoading(true);
  setCollegeError("");
  setCollegeAnswer("");

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        prompt: `You are FuturePath's College Guidance Assistant.
Help a student explore colleges and courses based on these preferences:
${collegePrompt}

Give practical guidance, possible courses and factors to compare.
Do not invent college rankings, fees, admission cutoffs or facts.
Tell the student to verify details with official college websites.
Keep the answer clear and student-friendly.`
      })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "AI request failed.");
    }

    setCollegeAnswer(result.answer);

  } catch (error) {
    setCollegeError(error.message || "Something went wrong. Please try again.");
  } finally {
    setCollegeLoading(false);
  }
};
const handleBusinessSearch = async () => {
  if (!businessPrompt.trim()) {
    setBusinessError("Please describe your business idea first.");
    return;
  }

  setBusinessLoading(true);
  setBusinessError("");
  setBusinessAnswer("");

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        prompt: `You are FuturePath's Entrepreneurship AI Mentor.
Help a student develop this business idea: ${businessPrompt}

Provide:
1. Business idea improvement
2. Target customers
3. Products or services
4. Simple startup plan
5. Marketing ideas
6. Challenges and solutions

Use clear, practical and student-friendly language. Avoid guaranteeing profits.`
      })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "AI request failed.");
    }

    setBusinessAnswer(result.answer);

  } catch (error) {
    setBusinessError(error.message || "Something went wrong. Please try again.");
  } finally {
    setBusinessLoading(false);
  }
};const handleFlashcardGenerate = async () => {
  if (!flashcardPrompt.trim()) {
    setFlashcardError("Please enter a topic first.");
    return;
  }

  setFlashcardLoading(true);
  setFlashcardError("");
  setFlashcards([]);
  setFlippedCards([]);

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        prompt: `Create 10 educational flashcards about: ${flashcardPrompt}.

Return ONLY valid JSON in this exact format:
{
  "cards": [
    {
      "question": "A short question",
      "answer": "A clear, accurate answer"
    }
  ]
}

Make exactly 10 cards. Use student-friendly language.`
      })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Flashcard generation failed.");
    }

    const cleaned = result.answer
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    const parsed = JSON.parse(cleaned);

    if (!Array.isArray(parsed.cards) || parsed.cards.length === 0) {
      throw new Error("The AI did not return valid flashcards. Please try again.");
    }

    setFlashcards(parsed.cards);

  } catch (error) {
    setFlashcardError(error.message || "Something went wrong.");
  } finally {
    setFlashcardLoading(false);
  }
};
const handleStudyAsk = async () => {
  if (!studyPrompt.trim()) {
    setStudyError("Please enter a question or topic first.");
    return;
  }

  setStudyLoading(true);
  setStudyError("");
  setStudyAnswer("");

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        prompt: `You are FuturePath's AI Study Assistant.
Help students understand school subjects clearly.

Question or topic: ${studyPrompt}

Please provide:
1. A simple explanation.
2. Important points to remember.
3. One useful example.
4. A short recap.

Use student-friendly language and clear headings.`
      })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Study request failed.");
    }

    setStudyAnswer(result.answer);

  } catch (error) {
    setStudyError(error.message || "Something went wrong.");
  } finally {
    setStudyLoading(false);
  }
};
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }, [data]);
  const update = patch => setData(old => ({ ...old, ...patch }));
  const selected = careers.find(c => c.id === data.selectedCareer);
  const categories = ["All", ...new Set(careers.map(c => c.category))];
  const filtered = useMemo(() => careers.filter(c =>
    (category === "All" || c.category === category) &&
    `${c.title} ${c.category} ${c.summary}`.toLowerCase().includes(search.toLowerCase())
  ), [category, search]);

  const scores = Object.values(data.answers).reduce((acc, id) => {
    acc[id] = (acc[id] || 0) + 1; return acc;
  }, {});
  const recommendations = Object.entries(scores).sort((a,b) => b[1]-a[1])
    .map(([id]) => careers.find(c => c.category.toLowerCase() === id || c.id === id)).filter(Boolean);
  const recommended = recommendations[0];

  function toggleSaved(id) {
    update({ saved: data.saved.includes(id) ? data.saved.filter(x => x !== id) : [...data.saved, id] });
  }
  function chooseAnswer(id) {
    update({ answers: { ...data.answers, [questionIndex]: id } });
  }
  function finishQuiz() {
    const best = recommendations[0];
    if (best) update({ selectedCareer: best.id });
    setPage("Results");
  }
  function toggleStep(step) {
    update({ completed: data.completed.includes(step) ? data.completed.filter(x => x !== step) : [...data.completed, step] });
  }
  function toast(message) { setNotice(message); setTimeout(() => setNotice(""), 2400); }

  const completedCount = data.completed.length;
  const totalSteps = selected?.steps.length || 0;
  const progress = totalSteps ? Math.round(completedCount / totalSteps * 100) : 0;

  function Sidebar() {
    return <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
      <div className="brand"><div className="brand-mark">F</div><span>Future<span className="brand-light">Path</span></span><button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={20}/></button></div>
      <div className="side-label">WORKSPACE</div>
      <nav>{navItems.map(([label, Icon]) => <button key={label} className={`nav-item ${page === label ? "active" : ""}`} onClick={() => {setPage(label);setMobileOpen(false);}}><Icon size={18}/>{label}</button>)}</nav>
      <div className="side-bottom"><div className="help-card"><div className="help-icon"><GraduationCap size={18}/></div><strong>Your future starts here</strong><p>Small steps today can open new possibilities tomorrow.</p><button onClick={() => setPage("Discover careers")}>Explore careers <ArrowRight size={14}/></button></div><div className="profile"><div className="avatar">FP</div><div><strong>{data.name || "FuturePath learner"}</strong><small>Personal workspace</small></div></div><escape><button onClick={() => signOut(auth)}>Sign out</button></escape></div>
    </aside>;
  }

  function Header({title, subtitle}) {
    return <header className="page-header"><div className="heading-row"><button className="mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu/></button><div><div className="eyebrow">FUTUREPATH / {title.toUpperCase()}</div><h1>{title}</h1><p>{subtitle}</p></div></div><div className="header-tag"><span className="status-dot"/> Your journey, your pace</div></header>;
  }

  function CareerCard({career}) {
    return <article className="career-card"><div className="career-card-top"><div className="career-emoji">{career.icon}</div><button className={`save-btn ${data.saved.includes(career.id) ? "saved" : ""}`} onClick={() => toggleSaved(career.id)} aria-label="Save career">{data.saved.includes(career.id) ? "★" : "☆"}</button></div><span className="category-tag">{career.category}</span><h3>{career.title}</h3><p>{career.summary}</p><div className="card-footer"><span>{career.skills.slice(0,2).join(" · ")}</span><button onClick={() => {update({selectedCareer:career.id});setPage("Career detail");}}>Explore <ArrowRight size={15}/></button></div></article>;
  }
if (authLoading) {
  return <div className="auth-screen">Loading FuturePath...</div>;
}

if (!user) {
  return (
    <div className="auth-screen">
      <div className="auth-card">
        <h1>Welcome to FuturePath</h1>
        <p>Your future starts with one small step.</p>

        <button onClick={handleGoogleSignIn}>
          Continue with Google
        </button>

        <p>Or continue with email</p>

        <form onSubmit={handleEmailAuth}>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password (at least 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />

          <button type="submit">
            {authMode === "signup" ? "Create account" : "Sign in"}
          </button>
        </form>

        {authError && <p className="auth-error">{authError}</p>}

        <button
          onClick={() =>
            setAuthMode(authMode === "signin" ? "signup" : "signin")
          }
        >
          {authMode === "signin"
            ? "Create a new account"
            : "Already have an account? Sign in"}
        </button>
      </div>
    </div>
  );
}
  return <div className="app-shell"><Sidebar/>{mobileOpen && <div className="scrim" onClick={() => setMobileOpen(false)}/>}<main className="main">
    {page === "Overview" && <>
      <Header title="Overview" subtitle="A clearer direction begins with curiosity and one small step."/>
      <section className="welcome-banner"><div className="welcome-copy"><div className="banner-kicker"><Sparkles size={15}/> YOUR PERSONAL CAREER COMPASS</div><h2>Explore what’s possible.<br/><em>Build what comes next.</em></h2><p>Discover careers that connect with your interests, then turn curiosity into a practical learning plan.</p><button className="primary-btn" onClick={() => setPage("Career finder")}>Find my career direction <ArrowRight size={17}/></button></div><div className="banner-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="planet">✦</div><div className="float-card float-one">✧ <span>Discover</span></div><div className="float-card float-two">↗ <span>Grow</span></div><div className="float-card float-three">◎ <span>Achieve</span></div></div></section>
      <div className="section-heading"><div><h2>Your journey at a glance</h2><p>Keep track of the progress you make.</p></div></div>
      <section className="stats-grid"><div className="stat-card"><div className="stat-icon blue"><Compass/></div><div className="stat-number">{data.saved.length}</div><div className="stat-label">Saved careers</div></div><div className="stat-card"><div className="stat-icon purple"><Target/></div><div className="stat-number">{completedCount}</div><div className="stat-label">Roadmap steps done</div></div><div className="stat-card"><div className="stat-icon green"><Trophy/></div><div className="stat-number">{progress}%</div><div className="stat-label">Roadmap progress</div></div></section>
      <div className="section-heading"><div><h2>Explore career pathways</h2><p>A few places to start your exploration.</p></div><button className="text-btn" onClick={() => setPage("Discover careers")}>View all careers <ArrowRight size={15}/></button></div>
      <section className="career-grid">{careers.slice(0,3).map(c => <CareerCard key={c.id} career={c}/>)}</section>
      <div className="note-box"><span>ⓘ</span><p><strong>A helpful reminder:</strong> Career suggestions are starting points, not decisions. Your interests can change as you learn and try new things.</p></div>
    </>}
   {page === "College Finder AI" && <>
  <Header title="College Finder AI" subtitle="Explore colleges and discover your next learning destination."/>
  <section className="content-panel">
    <h2>Find your future college</h2>
    <p>Tell us what you want to study and where you'd like to explore.</p>

    <div className="search-box">
      <Search size={18}/>
      <input
        value={collegePrompt}
        onChange={(e) => setCollegePrompt(e.target.value)}
        placeholder="E.g. engineering colleges in Pune..."
      />
    </div>

    <button className="primary-btn" onClick={handleCollegeSearch} disabled={collegeLoading}>
      {collegeLoading ? "Generating guidance..." : "Get AI college guidance"}
    </button>

    {collegeError && <p>{collegeError}</p>}

    {collegeAnswer && (
      <div className="note-box">
        <h3>Your AI college guidance</h3>
        <p style={{ whiteSpace: "pre-wrap" }}>{collegeAnswer}</p>
      </div>
    )}

    <div className="note-box">
      <span>ⓘ</span>
      <p>Always verify college fees and admission details with official college websites.</p>
    </div>
  </section>
</>}
{page === "Entrepreneurship AI" && <>
  <Header
    title="Entrepreneurship AI"
    subtitle="Turn your ideas into something meaningful."
  />

  <section className="content-panel">
    <h2>Build your business idea</h2>
    <p>Describe your idea and let AI help you turn it into a practical business plan.</p>

    <div className="search-box">
      <Search size={18}/>
      <input
        value={businessPrompt}
        onChange={(e) => setBusinessPrompt(e.target.value)}
        placeholder="Describe your business idea..."
      />
    </div>

    <button
      onClick={handleBusinessSearch}
      disabled={businessLoading}
    >
      {businessLoading ? "Creating your plan..." : "Build my business plan"}
    </button>

    {businessError && (
      <div className="note-box">
        <p>{businessError}</p>
      </div>
    )}

    {businessAnswer && (
      <div className="note-box">
        <h2>Your AI business plan</h2>
        <p style={{ whiteSpace: "pre-wrap" }}>{businessAnswer}</p>
      </div>
    )}
  </section>
</>}
{page === "AI Flashcards" && <>
  <Header title="AI Flashcards" subtitle="Turn what you learn into quick revision cards."/>

  <section className="content-panel">
    <h2>Create your flashcards</h2>
    <p>Enter a subject or topic to create a revision set.</p>

    <div className="search-box">
      <BookOpen size={18}/>
      <input
        value={flashcardPrompt}
        onChange={(e) => setFlashcardPrompt(e.target.value)}
        placeholder="e.g. Photosynthesis, Fractions, World War II..."
      />
    </div>

    <button
      className="primary-btn"
      onClick={handleFlashcardGenerate}
      disabled={flashcardLoading}
    >
      {flashcardLoading ? "Creating flashcards..." : "Generate flashcards"}
      <Sparkles size={17}/>
    </button>

    {flashcardError && (
      <div className="note-box">
        <p>{flashcardError}</p>
      </div>
    )}

    {flashcards.length > 0 && (
      <div className="flashcard-grid">
        {flashcards.map((card, index) => (
          <div
            className="content-panel"
            key={index}
            onClick={() => {
              setFlippedCards(prev =>
                prev.includes(index)
                  ? prev.filter(i => i !== index)
                  : [...prev, index]
              );
            }}
            style={{ cursor: "pointer", minHeight: "150px" }}
          >
            <p>Card {index + 1} · Click to flip</p>
            <h3>
              {flippedCards.includes(index)
                ? card.answer
                : card.question}
            </h3>
          </div>
        ))}
      </div>
    )}
  </section>
</>}
{page === "AI Study Assistant" && <>
  <Header
    title="AI Study Assistant"
    subtitle="Your personal space to understand, practise and learn."
  />

  <section className="content-panel">
    <h2>What would you like to learn today?</h2>
    <p>Ask a question or enter a topic you'd like help understanding.</p>

    <textarea
      value={studyPrompt}
      onChange={(e) => setStudyPrompt(e.target.value)}
      placeholder="e.g. Explain photosynthesis in simple words..."
      rows={5}
    />

    <button
      className="primary-btn"
      onClick={handleStudyAsk}
      disabled={studyLoading}
    >
      {studyLoading ? "Thinking..." : "Ask AI"}
      <Sparkles size={17}/>
    </button>

    {studyError && (
      <div className="note-box">
        <p>{studyError}</p>
      </div>
    )}

    {studyAnswer && (
      <div className="content-panel">
        <h2>Your Study Explanation</h2>
        <div style={{ whiteSpace: "pre-wrap", lineHeight: "1.7" }}>
          {studyAnswer}
        </div>
      </div>
    )}
  </section>
</>}
{page === "Appearance" && <>
  <Header
    title="Appearance"
    subtitle="Personalise your FuturePath experience."
  />

  <section className="content-panel">
    <h2>Display theme</h2>
    <p>Choose how FuturePath looks.</p>

    <button onClick={() => changeTheme("light")}>
      Light mode
    </button>

    <button onClick={() => changeTheme("dark")}>
      Dark mode
    </button>
  </section>
</>}
   
    {page === "Discover careers" && <>
      <Header title="Discover careers" subtitle="Explore different fields and find questions worth investigating."/>
      <div className="search-row"><div className="search-box"><Search size={18}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search careers or fields..."/></div><span className="result-count">{filtered.length} pathways</span></div>
      <div className="filter-row">{categories.map(c => <button key={c} className={`filter-chip ${category === c ? "selected" : ""}`} onClick={() => setCategory(c)}>{c}</button>)}</div>
      <section className="career-grid">{filtered.map(c => <CareerCard key={c.id} career={c}/>)}</section>
      {!filtered.length && <div className="empty-state">No careers match that search. Try another keyword or category.</div>}
      {data.saved.length > 0 && <div className="section-heading saved-heading"><div><h2>Your saved careers</h2><p>Careers you want to explore later.</p></div></div>}
      {data.saved.length > 0 && <section className="career-grid">{careers.filter(c => data.saved.includes(c.id)).map(c => <CareerCard key={c.id} career={c}/>)}</section>}
    </>}
{page === "Career finder" && <>
      <Header title="Career finder" subtitle="A short reflection activity to help you explore your interests."/>
      <div className="quiz-layout"><section className="quiz-card"><div className="quiz-progress"><span>QUESTION {Math.min(questionIndex+1, questions.length)} OF {questions.length}</span><span>{Math.round((Object.keys(data.answers).length/questions.length)*100)}% answered</span></div><div className="progress-track"><div style={{width:`${Object.keys(data.answers).length/questions.length*100}%`}}/></div><h2>{questions[questionIndex].q}</h2><p className="quiz-hint">Choose the option that feels most interesting to you. There are no right or wrong answers.</p><div className="answer-list">{questions[questionIndex].a.map(([label,id]) => <button key={id} className={`answer-option ${data.answers[questionIndex] === id ? "chosen" : ""}`} onClick={() => chooseAnswer(id)}><span>{label}</span><span className="answer-check">{data.answers[questionIndex] === id ? <Check size={17}/> : <ChevronRight size={17}/>}</span></button>)}</div><div className="quiz-actions"><button className="secondary-btn" disabled={questionIndex===0} onClick={() => setQuestionIndex(i=>i-1)}>Back</button>{questionIndex < questions.length-1 ? <button className="primary-btn" disabled={!data.answers[questionIndex]} onClick={() => setQuestionIndex(i=>i+1)}>Next question <ArrowRight size={16}/></button> : <button className="primary-btn" disabled={Object.keys(data.answers).length !== questions.length} onClick={finishQuiz}>See my suggestions <Sparkles size={16}/></button>}</div></section><aside className="quiz-aside"><div className="aside-symbol"><Sparkles size={25}/></div><h3>Stay curious</h3><p>This activity is designed to help you reflect. It does not measure your ability or predict your future.</p><div className="aside-divider"/><strong>What happens next?</strong><ul><li>Review your interest themes</li><li>Explore suggested pathways</li><li>Choose a topic to learn about</li></ul></aside></div>
    </>}

    {page === "Results" && <>
      <Header title="Your career suggestions" subtitle="Use these ideas as a starting point for further exploration."/>
      <div className="result-hero"><div className="result-sparkle">✦</div><div><div className="eyebrow">YOUR TOP INTEREST THEME</div><h2>{recommended?.category || "Exploration"}</h2><p>{recommended?.summary || "Explore the pathways below and see what interests you."}</p></div></div>
      <div className="section-heading"><div><h2>Pathways to explore</h2><p>These suggestions are based on the choices you made.</p></div></div>
      <section className="career-grid">{(recommendations.length ? recommendations : careers.slice(0,3)).map(c => <CareerCard key={c.id} career={c}/>)}</section>
      <button className="secondary-btn" onClick={() => {setQuestionIndex(0);update({answers:{}});setPage("Career finder");}}>Retake reflection</button>
    </>}

    {page === "Career detail" && selected && <>
      <Header title="Career exploration" subtitle="Learn about the work, skills and possible next steps."/>
      <button className="back-link" onClick={() => setPage("Discover careers")}>← Back to careers</button>
      <section className="detail-hero"><div className="detail-emoji">{selected.icon}</div><div><span className="category-tag">{selected.category}</span><h2>{selected.title}</h2><p>{selected.summary}</p><button className="primary-btn" onClick={() => {update({selectedCareer:selected.id});setPage("My roadmap");}}>Build my learning roadmap <ArrowRight size={16}/></button><button className="save-detail" onClick={() => toggleSaved(selected.id)}>{data.saved.includes(selected.id) ? "★ Saved" : "☆ Save career"}</button></div></section>
      <div className="detail-columns"><section className="content-panel"><h3>Useful skills to develop</h3><div className="skill-list">{selected.skills.map(s=><span key={s}>{s}</span>)}</div><h3>Subjects to explore</h3><div className="skill-list">{selected.subjects.map(s=><span key={s}>{s}</span>)}</div><h3>Try this exploration activity</h3><p>{selected.explore}</p></section><section className="content-panel"><h3>Possible learning steps</h3><ol className="step-preview">{selected.steps.map(s=><li key={s}>{s}</li>)}</ol></section></div>
    </>}

    {page === "My roadmap" && <>
      <Header title="My roadmap" subtitle="Turn a career interest into manageable learning steps."/>
      {!selected ? <div className="empty-state"><div className="empty-icon"><Target/></div><h2>Choose a career to get started</h2><p>Explore a pathway and build a roadmap based on what you want to learn.</p><button className="primary-btn" onClick={() => setPage("Discover careers")}>Explore careers <ArrowRight size={16}/></button></div> : <><section className="roadmap-banner"><div><span className="category-tag">{selected.category}</span><h2>{selected.title}</h2><p>Your learning journey is flexible. Complete the steps at a pace that works for you.</p></div><div className="progress-ring" style={{"--progress":`${progress*3.6}deg`}}><div><strong>{progress}%</strong><small>complete</small></div></div></section><section className="roadmap-list"><div className="roadmap-list-head"><div><h2>Your learning milestones</h2><p>{completedCount} of {totalSteps} steps completed</p></div><button className="text-btn" onClick={() => {update({completed:[]});toast("Roadmap progress reset.");}}>Reset progress</button></div>{selected.steps.map((step,i)=>{const key=`${selected.id}-${i}`;const done=data.completed.includes(key);return <button key={key} className={`roadmap-step ${done?"done":""}`} onClick={()=>toggleStep(key)}><span className="step-number">{done?<Check size={17}/>:String(i+1).padStart(2,"0")}</span><span className="step-copy"><strong>{step}</strong><small>{done?"Completed":"Mark this step when you have finished it"}</small></span><span className="step-toggle">{done?"Completed":"Mark done"}</span></button>})}</section></>}
    </>}
    <footer className="footer"><span>© 2026 FuturePath</span><span>Learn with curiosity. Grow with purpose.</span></footer>
  </main>{notice && <div className="toast">{notice}</div>}</div>;
}
