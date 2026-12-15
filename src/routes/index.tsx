import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Activity, AppWindow, AudioLines, Blocks, BrainCircuit, ChevronDown,
  Cpu, FileText, Folder, Gamepad2, HardDrive, Home, Monitor, Pause, Play, Power, Settings,
  ShieldCheck, Sparkles, Terminal, X,
} from "lucide-react";

export const Route = createFileRoute("/")({ component: Desktop });

type AppId = "overview" | "applications" | "development" | "media" | "games" | "system" | "security" | "assistant";
const navigation: { id: AppId; label: string; icon: typeof Home; description: string }[] = [
  { id: "overview", label: "Overview", icon: Home, description: "Your workspace at a glance" },
  { id: "applications", label: "Applications", icon: Blocks, description: "Installed and planned applications" },
  { id: "development", label: "Development", icon: Terminal, description: "Tools for building and researching" },
  { id: "media", label: "Media Studio", icon: AudioLines, description: "Audio, video, and creative tools" },
  { id: "games", label: "Games", icon: Gamepad2, description: "Interactive experiences" },
  { id: "system", label: "System Monitor", icon: Activity, description: "Platform and resource status" },
  { id: "security", label: "Security", icon: ShieldCheck, description: "Trust, updates, and protection" },
  { id: "assistant", label: "5-Senses AI", icon: BrainCircuit, description: "Local-first cognitive workspace" },
];

function Desktop() {
  const [active, setActive] = useState<AppId>("overview");
  const [assistantOpen, setAssistantOpen] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [workspacePaused, setWorkspacePaused] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [query, setQuery] = useState("");
  const current = navigation.find((item) => item.id === active) ?? navigation[0];
  const Icon = current.icon;

  return (
    <main className="desktop-shell">
      <header className="menubar">
        <div className="menu-left">
          <button className="brand-mark" aria-label="Open system menu" onClick={() => setMenuOpen(!menuOpen)}><span className="brand-glyph">N</span></button>
          <button className="menu-brand" onClick={() => setActive("overview")}>PureDarwin</button>
          <span className="menu-divider" />
          <span className="menu-current">{current.label}</span>
          <button className="menu-item" onClick={() => setAboutOpen(true)}>About</button>
          <button className="menu-item" onClick={() => setActive("system")}>System</button>
          <button className="menu-item" onClick={() => setActive("applications")}>Window</button>
        </div>
        <div className="menu-right">
          <span className="platform-chip"><span className="status-dot" /> Concept mode</span>
          <span className="menu-clock">Mon · 10:24 AM</span>
        </div>
        {menuOpen && <div className="system-menu" aria-label="NORTHSTAR Control Center"><div className="control-center-heading"><strong>NORTHSTAR Control Center</strong><span>Preview · native provider unavailable</span></div><div className="control-center-status"><span className="status-dot"/><span><strong>PureDarwin target</strong><small>Darwin 25.5 · host status not connected</small></span></div><button className="control-action" onClick={() => setWorkspacePaused(!workspacePaused)}>{workspacePaused ? <Play size={15}/> : <Pause size={15}/>}<span>{workspacePaused ? "Resume workspace preview" : "Pause workspace preview"}</span><small>{workspacePaused ? "Preview paused" : "Local UI state only"}</small></button><div className="control-center-divider"/><span className="control-center-label">SESSION POWER</span><button className="control-action unavailable" disabled title="Unavailable in browser preview"><Power size={15}/><span>Shut down</span><small>Native session adapter required</small></button><button className="control-action unavailable" disabled title="Unavailable in browser preview"><Power size={15}/><span>Restart</span><small>Native session adapter required</small></button><button className="control-center-about" onClick={() => { setAboutOpen(true); setMenuOpen(false); }}>About NORTHSTAR</button></div>}
      </header>

      <div className="desktop-body">
        <aside className="sidebar">
          <div className="identity">
            <div className="identity-symbol">C</div>
            <div><strong>NORTHSTAR Desktop</strong><span>Workspace layer</span></div>
          </div>
          <div className="sidebar-label">WORKSPACE</div>
          <nav aria-label="Desktop navigation">
            {navigation.map((item) => {
              const ItemIcon = item.icon;
              return <button key={item.id} className={`nav-entry ${active === item.id ? "selected" : ""}`} onClick={() => setActive(item.id)}><ItemIcon size={17} strokeWidth={1.8} /><span>{item.label}</span></button>;
            })}
          </nav>
          <div className="sidebar-bottom">
            <div className="platform-card"><span className="eyebrow">PLATFORM TARGET</span><strong>PureDarwin</strong><span>Darwin 25.5 · 2026.12 brief</span><span className="muted-small">Compatibility not yet validated</span></div>
            <button className="nav-entry" onClick={() => setAboutOpen(true)}><Monitor size={17} /><span>About this desktop</span></button>
          </div>
        </aside>

        <section className="workspace">
          <div className="wallpaper-orbit orbit-one" /><div className="wallpaper-orbit orbit-two" />
          <div className="workspace-heading">
            <div><span className="eyebrow">PUREDARWIN × NORTHSTAR DESKTOP</span><h1>{active === "overview" ? "A clearer space to create." : current.label}</h1><p>{active === "overview" ? "A desktop experience designed above the Darwin foundation." : current.description}</p></div>
            <button className="quiet-button" onClick={() => setAboutOpen(true)}>System details <ChevronDown size={14} /></button>
          </div>

          {active === "overview" && <div className="overview-grid">
            <article className="hero-panel">
              <div className="hero-copy"><span className="eyebrow">YOUR DESKTOP</span><h2>One workspace.<br/>Many disciplines.</h2><p>Keep research, creative work, system tools, and local intelligence within reach.</p><button className="primary-button" onClick={() => setActive("applications")}>Explore applications <span>→</span></button></div>
              <div className="hero-emblem"><div className="emblem-ring"><span>N</span></div><small>NORTHSTAR DESKTOP</small></div>
            </article>
            <div className="stat-grid">
              <article className="metric-card"><span className="metric-icon"><Cpu size={18}/></span><span className="eyebrow">SYSTEM BASE</span><strong>Darwin</strong><small>PureDarwin target</small></article>
              <article className="metric-card"><span className="metric-icon"><ShieldCheck size={18}/></span><span className="eyebrow">SECURITY</span><strong>StackAlign</strong><small>Integration planned</small></article>
              <article className="metric-card"><span className="metric-icon"><BrainCircuit size={18}/></span><span className="eyebrow">COGNITIVE LAYER</span><strong>5-Senses</strong><small>Optional service</small></article>
              <article className="metric-card"><span className="metric-icon"><HardDrive size={18}/></span><span className="eyebrow">SYSTEM STATUS</span><strong>Simulation</strong><small>No host telemetry</small></article>
            </div>
            <article className="wide-panel"><div className="panel-heading"><div><span className="eyebrow">QUICK LAUNCH</span><h3>Pick up where you left off</h3></div><button className="text-button" onClick={() => setActive("applications")}>All apps →</button></div><div className="quick-launch">{navigation.slice(1,6).map((item) => { const ItemIcon = item.icon; return <button key={item.id} className="launch-item" onClick={() => setActive(item.id)}><span><ItemIcon size={20}/></span><strong>{item.label}</strong><small>{item.description}</small></button>; })}</div></article>
          </div>}

          {active !== "overview" && <article className="content-panel">
            <div className="panel-heading"><div><span className="eyebrow">NORTHSTAR DESKTOP WORKSPACE</span><h2><Icon size={22}/> {current.label}</h2><p>{current.description}</p></div><span className="sim-badge">Preview module</span></div>
            {active === "applications" && <div className="app-list">{navigation.slice(1).map((item) => { const ItemIcon = item.icon; return <button key={item.id} className="app-row" onClick={() => setActive(item.id)}><span className="app-icon"><ItemIcon size={20}/></span><span><strong>{item.label}</strong><small>{item.description}</small></span><span className="app-arrow">Open →</span></button>; })}</div>}
            {active === "development" && <div className="terminal-card"><div className="terminal-top"><span/><span/><span/> <small>research — shell concept</small></div><p><b>northstar@darwin</b> ~ % system-profile</p><p className="terminal-output">Platform target: PureDarwin / Darwin 25.5<br/>Desktop layer: NORTHSTAR Desktop<br/>Runtime state: simulated — no host calls<br/>Next: validate display server, graphics, audio, and package interfaces</p><p><b>northstar@darwin</b> ~ % <i>_</i></p></div>}
            {active === "system" && <div className="system-grid"><div className="system-tile"><span>Kernel family</span><strong>Darwin / XNU</strong><small>Target architecture; not detected from a host</small></div><div className="system-tile"><span>Display session</span><strong>Wayland target</strong><small>Argon / compositor integration pending</small></div><div className="system-tile"><span>Hardware metrics</span><strong>Unavailable</strong><small>This web preview does not query host resources</small></div><div className="system-tile"><span>Build state</span><strong>Design prototype</strong><small>Native port not yet built</small></div></div>}
            {active === "security" && <div className="notice-list"><div><ShieldCheck/><span><strong>StackAlign integration boundary</strong><small>System protection remains a separate service; no privileged operations are exposed in this desktop prototype.</small></span><b>Planned</b></div><div><HardDrive/><span><strong>Trusted update path</strong><small>Require signed artifacts, pinned trust roots, rollback, and explicit user consent.</small></span><b>Required</b></div><div><FileText/><span><strong>Provenance record</strong><small>Keep upstream PureDarwin attribution and NORTHSTAR Desktop project authorship distinct.</small></span><b>Required</b></div></div>}
            {active === "assistant" && <div className="assistant-card"><div className="assistant-head"><span className="assistant-symbol"><BrainCircuit size={22}/></span><div><strong>5-Senses</strong><small>Local-first assistant surface · connection not configured</small></div><span className="offline-pill">Not connected</span></div><div className="assistant-message">I can be the cognitive workspace for research, creation, and system assistance once a verified local service adapter is connected.</div><form className="assistant-form" onSubmit={(event) => { event.preventDefault(); setQuery(""); }}><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ask about this desktop concept…" aria-label="Ask 5-Senses"/><button type="submit" disabled={!query.trim()}>Send</button></form><small className="muted-small">Demo surface only. No model request is sent.</small></div>}
            {active === "media" && <div className="feature-grid"><div><AudioLines/><strong>Audio workspace</strong><small>HUSH and codec integrations are candidates, pending platform and API validation.</small></div><div><AppWindow/><strong>Creative applications</strong><small>Native app launch and file associations are not wired in this web prototype.</small></div></div>}
            {active === "games" && <div className="feature-grid"><div><Gamepad2/><strong>Game library</strong><small>Application catalog surface for future native and compatible runtime entries.</small></div><div><Sparkles/><strong>Graphics pipeline</strong><small>Engine and GPU compatibility must be tested on each supported PureDarwin target.</small></div></div>}
          </article>}

          <div className="dock" aria-label="Application dock">{[Home, Folder, Terminal, AudioLines, BrainCircuit, Settings, ShieldCheck].map((DockIcon, index) => { const targets: AppId[] = ["overview","applications","development","media","assistant","system","security"]; return <button key={index} className={active === targets[index] ? "dock-active" : ""} onClick={() => setActive(targets[index])} aria-label={navigation.find((item) => item.id === targets[index])?.label}><DockIcon size={20}/></button>; })}</div>
          <div className="workspace-foot"><span>PureDarwin is the OS foundation · NORTHSTAR Desktop is the workspace layer</span><span>Concept build · no native system access</span></div>
        </section>

        <aside className={`assistant-rail ${assistantOpen ? "visible" : "collapsed"}`}>
          <div className="rail-heading"><span className="eyebrow">INTELLIGENCE</span><button aria-label="Close assistant panel" onClick={() => setAssistantOpen(false)}><X size={15}/></button></div>
          {assistantOpen ? <><div className="rail-brand"><span><BrainCircuit size={22}/></span><div><strong>5-Senses AI</strong><small>Service adapter pending</small></div></div><p className="rail-copy">A local-first cognitive layer for your workspace. Connect a verified service to enable inference.</p><button className="rail-action" onClick={() => setActive("assistant")}>Open assistant <span>→</span></button><div className="rail-divider"/><span className="eyebrow">SYSTEM CONNECTIONS</span><div className="connection"><span>PureDarwin target</span><b>Unverified</b></div><div className="connection"><span>StackAlign</span><b>Planned</b></div><div className="connection"><span>5-Senses runtime</span><b>Disconnected</b></div></> : <button className="reopen-rail" onClick={() => setAssistantOpen(true)}><BrainCircuit size={18}/> 5-Senses</button>}
        </aside>
      </div>

      {aboutOpen && <div className="modal-backdrop" role="presentation" onClick={() => setAboutOpen(false)}><section className="about-modal" role="dialog" aria-modal="true" aria-labelledby="about-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setAboutOpen(false)} aria-label="Close"><X size={17}/></button><div className="about-logo">N</div><span className="eyebrow">DESKTOP ENVIRONMENT CONCEPT</span><h2 id="about-title">NORTHSTAR Desktop</h2><p>Designed above PureDarwin — not a replacement for Darwin or the XNU kernel.</p><div className="about-facts"><span>OS foundation<strong>PureDarwin</strong></span><span>Reported target<strong>Darwin 25.5 / 2026.12</strong></span><span>Desktop layer<strong>NORTHSTAR Desktop</strong></span><span>Runtime status<strong>Simulation only</strong></span></div><small>Compatibility, drivers, graphics, audio, packaging, and native application launch remain to be verified.</small></section></div>}
    </main>
  );
}
