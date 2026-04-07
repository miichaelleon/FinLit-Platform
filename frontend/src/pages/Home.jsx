import { useState } from "react";
import "../styles/Home.css";

const modules = [
  { title: "Needs vs. wants",               zone: "Zone A — strategic planning",     stage: "done" },
  { title: "The 4-step budgeting routine",  zone: "Zone A — strategic planning",     stage: "show" },
  { title: "Recording transactions",        zone: "Zone A — strategic planning",     stage: "show" },
  { title: "Endorsing & depositing checks", zone: "Zone B — transactional execution", stage: "show" },
  { title: "Online banking & balances",     zone: "Zone B — transactional execution", stage: "show" },
];

const ZONE_A = [0, 1, 2];
const ZONE_B = [3, 4];

const stageContent = {
  show:     "This is the Show Me phase. Watch the demonstration carefully, then move to Practice when you feel ready. There is nothing to do yet — just observe.",
  practice: "This is the Practice phase. Try completing the task yourself. Hints are available any time — just click the hint button if you get stuck.",
  assess:   "This is the Assess phase. Complete the task independently without hints. You need 80% or higher to pass. If you don't pass, you will revisit Show Me.",
};

const hintContent = {
  show:     "Hint: Focus on the order of steps shown. What happens first?",
  practice: "Hint: Think about what you saw in the Show Me phase. Try one step at a time.",
  assess:   "Hints are not available during the Assess phase. Trust your practice — you've got this!",
};

const actionLabels = {
  show:     "Start — show me",
  practice: "Begin practice",
  assess:   "Start assessment",
};

const tileIconColors = ["blue", "teal", "amber", "coral", "purple"];
const tileIcons      = ["⚖", "📊", "📄", "✓", "🏦"];

function StageDot({ type, done, number }) {
  return (
    <div className={`stage-dot ${type}${done ? " done" : ""}`}>
      {number}
    </div>
  );
}

function StagePill({ stage }) {
  const map = {
    done:     { label: "Completed", cls: "pill-done" },
    show:     { label: "Show me",   cls: "pill-show" },
    practice: { label: "Practice",  cls: "pill-practice" },
    assess:   { label: "Assess",    cls: "pill-assess" },
  };
  const { label, cls } = map[stage] || map.show;
  return <span className={`tile-stage-pill ${cls}`}>{label}</span>;
}

function Tile({ idx, onOpen }) {
  const mod    = modules[idx];
  const locked = idx >= 2;
  return (
    <div
      className={`tile${idx === 0 ? " active-tile" : ""}`}
      onClick={() => onOpen(idx)}
    >
      <div className={`tile-icon ${tileIconColors[idx]}`}>{tileIcons[idx]}</div>
      <div className="tile-title">{mod.title}</div>
      <div className="tile-sub">{mod.zone.includes("A") ? "Strategic planning skill" : "Transactional skill"}</div>
      <div className="tile-footer">
        <StagePill stage={mod.stage} />
      </div>
      {locked && <div className="tile-lock">🔒</div>}
    </div>
  );
}

function Modal({ idx, onClose }) {
  const mod = modules[idx];
  const [currentStage, setCurrentStage] = useState(
    mod.stage === "done" ? "show" : mod.stage
  );
  const [contentText, setContentText] = useState(stageContent[currentStage]);

  function selectStage(stage) {
    setCurrentStage(stage);
    setContentText(stageContent[stage]);
  }

  function advanceStage() {
    if (currentStage === "show") {
      selectStage("practice");
    } else if (currentStage === "practice") {
      selectStage("assess");
    } else {
      // Replace with real scoring logic
      const passed = window.confirm(
        "Assessment complete!\n\nFor demo purposes — did the student pass?\n\nOK = Pass (80%+)   Cancel = Fail (redirect to Show Me)"
      );
      if (passed) {
        alert("Great work! Module complete.");
        onClose();
      } else {
        alert("Let's review the material again. Returning to Show Me.");
        selectStage("show");
      }
    }
  }

  function requestHint() {
    setContentText(hintContent[currentStage]);
  }

  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div>
            <div className="modal-title">{mod.title}</div>
            <div className="modal-zone">{mod.zone}</div>
          </div>
          <button className="close-btn" onClick={onClose}>&#215;</button>
        </div>

        <div className="spa-steps">
          {["show", "practice", "assess"].map((stage, i) => (
            <div
              key={stage}
              className={`spa-card${currentStage === stage ? " active-spa" : ""}`}
              onClick={() => selectStage(stage)}
            >
              <div className={`spa-card-tag spa-tag-${stage}`}>Phase {i + 1}</div>
              <div className="spa-card-name">
                {stage === "show" ? "Show me" : stage.charAt(0).toUpperCase() + stage.slice(1)}
              </div>
              <div className="spa-card-desc">
                {stage === "show"     && "Watch the correct steps demonstrated"}
                {stage === "practice" && "Try it yourself with guided hints"}
                {stage === "assess"   && "Show mastery — no prompts"}
              </div>
            </div>
          ))}
        </div>

        <div className="hint-box">
          <div className="hint-icon">💡</div>
          <div className="hint-text">{contentText}</div>
        </div>

        <div className="action-row">
          <button className="btn-primary" onClick={advanceStage}>
            {actionLabels[currentStage]}
          </button>
          <button className="btn-secondary" onClick={onClose}>
            Back to dashboard
          </button>
          <button className="btn-hint" onClick={requestHint}>
            👋 Need a hint?
          </button>
        </div>
      </div>
    </div>
  );
}

function Home() {
  const [activeModule, setActiveModule] = useState(null);

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-title">FinLife Learning</div>
          <div className="sidebar-logo-sub">Financial literacy skills</div>
        </div>

        <div className="sidebar-label">Your progress</div>

        <div className="stage-item active">
          <StageDot type="show" done number="1" />
          <div className="stage-info">
            <div className="stage-name">Show me</div>
            <div className="stage-desc">Watch &amp; learn</div>
          </div>
        </div>
        <div className="stage-connector" />
        <div className="stage-item">
          <StageDot type="practice" number="2" />
          <div className="stage-info">
            <div className="stage-name">Practice</div>
            <div className="stage-desc">Try with hints</div>
          </div>
        </div>
        <div className="stage-connector" />
        <div className="stage-item">
          <StageDot type="assess" number="3" />
          <div className="stage-info">
            <div className="stage-name">Assess</div>
            <div className="stage-desc">Show mastery</div>
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="progress-label">Overall progress — 1 of 5 modules</div>
          <div className="progress-bar">
            <div className="progress-fill" />
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="main">
        <div className="welcome-banner">
          <div className="welcome-icon">👋</div>
          <div className="welcome-text">
            <h2>Welcome back! Let's keep going.</h2>
            <p>Choose a task below to start learning. You can always ask for a hint — there are no wrong questions.</p>
          </div>
        </div>

        <div className="zone-label">Zone A — strategic planning (thinking)</div>
        <div className="tile-grid">
          {ZONE_A.map((idx) => (
            <Tile key={idx} idx={idx} onOpen={setActiveModule} />
          ))}
        </div>

        <div className="zone-label">Zone B — transactional execution (doing)</div>
        <div className="tile-grid">
          {ZONE_B.map((idx) => (
            <Tile key={idx} idx={idx} onOpen={setActiveModule} />
          ))}
        </div>
      </main>

      {/* Modal */}
      {activeModule !== null && (
        <Modal idx={activeModule} onClose={() => setActiveModule(null)} />
      )}
    </div>
  );
} export default Home;
