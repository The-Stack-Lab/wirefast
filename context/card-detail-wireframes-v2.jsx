import { useState } from "react";

const VIEWS = [
  "Shared Structure",
  "Link Card",
  "Video Card",
  "File Card (PDF)",
  "Markdown Card",
  "Theater Mode",
  "Create Flow",
];

const C = {
  bg: "#fafaf9", wire: "#e7e5e4", wireDash: "#d6d3d1", text: "#292524",
  textMuted: "#a8a29e", textLight: "#d6d3d1", accent: "#292524", surface: "#fff",
  surfaceAlt: "#f5f5f4", blue: "#3b82f6", blueLight: "#dbeafe", green: "#22c55e",
  greenLight: "#dcfce7", purple: "#8b5cf6", purpleLight: "#ede9fe", amber: "#f59e0b",
  amberLight: "#fef3c7",
};

const Badge = ({ children, color = C.surfaceAlt, textColor = C.text }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", padding: "2px 8px", borderRadius: 100,
    fontSize: 9, fontWeight: 600, background: color, color: textColor, whiteSpace: "nowrap",
  }}>{children}</span>
);

const Btn = ({ children, primary, small, style = {}, onClick }) => (
  <div onClick={onClick} style={{
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    padding: small ? "4px 10px" : "8px 18px", borderRadius: 6,
    fontSize: small ? 9 : 11, fontWeight: 600,
    background: primary ? C.accent : C.surface, color: primary ? "#fff" : C.text,
    border: primary ? "none" : `1px solid ${C.wire}`, cursor: "pointer", whiteSpace: "nowrap",
    ...style,
  }}>{children}</div>
);

const Dot = ({ size = 24, label = "", style = {}, onClick }) => (
  <div onClick={onClick} style={{
    width: size, height: size, borderRadius: "50%", background: C.surfaceAlt,
    border: `1px solid ${C.wire}`, display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: size * 0.4, color: C.textMuted, flexShrink: 0, cursor: onClick ? "pointer" : "default", ...style,
  }}>{label}</div>
);

const Divider = () => <div style={{ height: 1, background: C.wire, margin: "8px 0" }} />;

const Note = ({ children }) => (
  <div style={{ fontSize: 9, color: C.blue, background: C.blueLight, padding: "8px 10px", borderRadius: 6, lineHeight: 1.5, marginTop: 8 }}>
    {children}
  </div>
);

const FieldRow = ({ label, value, muted }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "3px 0" }}>
    <span style={{ fontSize: 9, color: C.textMuted }}>{label}</span>
    <span style={{ fontSize: 9, color: muted ? C.textMuted : C.text, fontWeight: muted ? 400 : 500 }}>{value}</span>
  </div>
);

const PlayButton = ({ size = 48 }) => (
  <div style={{
    width: size, height: size, borderRadius: "50%", background: "rgba(0,0,0,0.7)",
    display: "flex", alignItems: "center", justifyContent: "center",
  }}>
    <div style={{ width: 0, height: 0, borderTop: `${size*0.2}px solid transparent`, borderBottom: `${size*0.2}px solid transparent`, borderLeft: `${size*0.3}px solid white`, marginLeft: size*0.05 }} />
  </div>
);

const Tabs = ({ tabs, active, onChange }) => (
  <div style={{ display: "flex", gap: 0, borderBottom: `1px solid ${C.wire}` }}>
    {tabs.map((t) => (
      <div key={t} onClick={() => onChange(t)} style={{
        padding: "6px 14px", fontSize: 10, cursor: "pointer", fontWeight: active === t ? 600 : 400,
        color: active === t ? C.accent : C.textMuted,
        borderBottom: active === t ? `2px solid ${C.accent}` : "2px solid transparent",
      }}>{t}</div>
    ))}
  </div>
);

// ─── TOP UTILITY BAR ───
const TopBar = ({ typeBadge }) => (
  <div style={{
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "8px 14px", borderBottom: `1px solid ${C.wire}`, background: C.surface, flexShrink: 0,
  }}>
    <Dot size={26} label="×" />
    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
      {typeBadge}
      <Dot size={26} label="♡" />
      <Dot size={26} label="↑" />
      <Dot size={26} label="···" />
    </div>
  </div>
);

// ─── MODAL SHELL ───
const ModalShell = ({ topBar, left, right, bottomRight }) => (
  <div style={{
    display: "flex", flexDirection: "column", border: `1px solid ${C.wire}`, borderRadius: 12,
    overflow: "hidden", background: C.surface, minHeight: 420,
  }}>
    {topBar}
    <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
      <div style={{ width: "50%", background: C.surfaceAlt, display: "flex", flexDirection: "column", flexShrink: 0 }}>{left}</div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ flex: 1, padding: 16, overflow: "auto", display: "flex", flexDirection: "column" }}>{right}</div>
        {bottomRight && (
          <div style={{ padding: "10px 14px", borderTop: `1px solid ${C.wire}`, display: "flex", gap: 8 }}>{bottomRight}</div>
        )}
      </div>
    </div>
  </div>
);

// ─── RIGHT PANEL HEADER (Layer 1) ───
const RightPanelHeader = ({ title, subtitle, author = "Kyle Hudson", date = "Mar 5", summary, showSummary = true }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 4 }}>
    <div style={{ fontSize: 17, fontWeight: 700, color: C.accent, lineHeight: 1.3 }}>{title}</div>
    {subtitle && <div style={{ fontSize: 10, color: C.textMuted, lineHeight: 1.4 }}>{subtitle}</div>}
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <Dot size={18} label={author[0]} />
      <span style={{ fontSize: 10, color: C.textMuted }}>{author}</span>
      <span style={{ fontSize: 9, color: C.textLight }}>·</span>
      <span style={{ fontSize: 9, color: C.textMuted }}>{date}</span>
    </div>
    {showSummary && summary && (
      <div style={{ fontSize: 10, color: "#57534e", lineHeight: 1.5, padding: "8px 10px", background: C.surfaceAlt, borderRadius: 6, marginTop: 2 }}>
        {summary}
        <span style={{ marginLeft: 4 }}><Badge color={C.purpleLight} textColor={C.purple}>AI</Badge></span>
      </div>
    )}
  </div>
);

// ─── INFO TAB (Layer 2+3) ───
const InfoTab = ({ mediaInfo, children }) => {
  const [detailsOpen, setDetailsOpen] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {mediaInfo && (<>{mediaInfo}<Divider /></>)}
      <div style={{ fontSize: 8, fontWeight: 700, color: C.textMuted, textTransform: "uppercase", letterSpacing: "0.06em" }}>Tags</div>
      <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
        <Badge>mcp</Badge><Badge>ai-agents</Badge><Badge>protocols</Badge>
      </div>
      <div style={{ fontSize: 8, fontWeight: 700, color: C.textMuted, textTransform: "uppercase", letterSpacing: "0.06em", marginTop: 4 }}>Entities</div>
      <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
        <Badge color={C.blueLight} textColor={C.blue}>org: Anthropic</Badge>
        <Badge color={C.greenLight} textColor={C.green}>tech: MCP</Badge>
      </div>
      {children}
      <Divider />
      <div onClick={() => setDetailsOpen(!detailsOpen)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", padding: "2px 0" }}>
        <span style={{ fontSize: 9, fontWeight: 600, color: C.textMuted }}>Details</span>
        <span style={{ fontSize: 10, color: C.textMuted, transform: detailsOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }}>▾</span>
      </div>
      {detailsOpen && (
        <div style={{ background: C.surfaceAlt, borderRadius: 6, padding: 8, display: "flex", flexDirection: "column", gap: 2 }}>
          <FieldRow label="Classification" value="Reference" />
          <FieldRow label="Visibility" value="🌐 Public" />
          <FieldRow label="Agent Access" value="✓ Enabled" />
          <FieldRow label="Confidence" value="0.82" muted />
          <FieldRow label="Rights" value="CC-BY-4.0" muted />
          <FieldRow label="Status" value="Final" />
        </div>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════
const SharedStructureView = () => {
  const [tab, setTab] = useState("Notes");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ fontSize: 11, color: C.textMuted, lineHeight: 1.6 }}>
        Card Detail 3.0 shared structure. Top utility bar owns chrome (close, like, share, overflow, type badge). Left = flexible content. Right = title + summary (Layer 1), then Notes/Comments/Info tabs (Layer 2). Admin metadata tucked behind "Details" disclosure inside Info (Layer 3).
      </div>
      <ModalShell
        topBar={<TopBar typeBadge={<Badge color={C.surfaceAlt} textColor={C.textMuted}>Type</Badge>} />}
        left={
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
            <div style={{ width: "100%", height: "100%", minHeight: 260, border: `1.5px dashed ${C.wireDash}`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 11, color: C.textMuted, fontWeight: 600, marginBottom: 8 }}>Content Area</div>
                <div style={{ fontSize: 9, color: C.textLight }}>Link → cover image</div>
                <div style={{ fontSize: 9, color: C.textLight }}>Video → player + transcript</div>
                <div style={{ fontSize: 9, color: C.textLight }}>PDF → document preview</div>
                <div style={{ fontSize: 9, color: C.textLight }}>Markdown → rendered content</div>
              </div>
            </div>
          </div>
        }
        right={
          <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
            <RightPanelHeader title="Card Title Goes Here" summary="AI-generated summary. Concise, one or two sentences." />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", marginTop: 4 }}>
              <Tabs tabs={["Notes", "Comments (2)", "Info"]} active={tab} onChange={setTab} />
              <div style={{ flex: 1, padding: "10px 0", fontSize: 10, color: C.text, lineHeight: 1.6 }}>
                {tab === "Notes" && "Curator notes. Default view. Clean and spacious."}
                {tab === "Comments (2)" && "Comment thread..."}
                {tab === "Info" && <InfoTab />}
              </div>
            </div>
          </div>
        }
        bottomRight={
          <>
            <Btn style={{ flex: 1 }}>Stack 📚</Btn>
            <div style={{ flex: 1, border: `1.5px dashed ${C.wireDash}`, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", padding: "8px 0" }}>
              <span style={{ fontSize: 9, color: C.textMuted }}>Type-specific action</span>
            </div>
          </>
        }
      />
      <Note>Layer 1: title, author, date, summary (always visible). Layer 2: Notes (default tab), Comments, Info. Layer 3: admin metadata behind Details disclosure inside Info tab. Top bar: close, type badge, like, share, overflow.</Note>
    </div>
  );
};

// ═══════════════════════════════════════════════
const LinkCardView = () => {
  const [tab, setTab] = useState("Notes");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ fontSize: 11, color: C.textMuted, lineHeight: 1.6 }}>Link card. Cover image left, source URL as secondary text under title. "Visit Link" primary action.</div>
      <ModalShell
        topBar={<TopBar typeBadge={<Badge color={C.blueLight} textColor={C.blue}>🔗 Link</Badge>} />}
        left={
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: "#e7e5e4", position: "relative" }}>
            <span style={{ fontSize: 12, color: C.textMuted }}>Cover Image</span>
            <div style={{ position: "absolute", bottom: 14, left: "50%", transform: "translateX(-50%)" }}>
              <Badge color="rgba(255,255,255,0.95)" textColor={C.blue}>example.com ↗</Badge>
            </div>
          </div>
        }
        right={
          <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
            <RightPanelHeader title="How MCP Standardizes Agent-to-Tool Communication" subtitle="example.com/article/mcp-overview" summary="Overview of how MCP standardizes the transport layer between AI agents and external tools." />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", marginTop: 4 }}>
              <Tabs tabs={["Notes", "Comments (2)", "Info"]} active={tab} onChange={setTab} />
              <div style={{ flex: 1, padding: "10px 0", fontSize: 10, color: C.text, lineHeight: 1.6 }}>
                {tab === "Notes" && "Great breakdown of the MCP primitives. Save for the protocol design doc."}
                {tab === "Comments (2)" && "Comment thread..."}
                {tab === "Info" && <InfoTab />}
              </div>
            </div>
          </div>
        }
        bottomRight={<><Btn style={{ flex: 1 }}>Stack 📚</Btn><Btn primary style={{ flex: 1 }}>Visit Link ↗</Btn></>}
      />
    </div>
  );
};

// ═══════════════════════════════════════════════
const VideoCardView = () => {
  const [leftTab, setLeftTab] = useState("Transcript");
  const [rightTab, setRightTab] = useState("Comments (3)");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ fontSize: 11, color: C.textMuted, lineHeight: 1.6 }}>Video card. Player top-left, transcript + notes tabbed below. Notes move to the left (content-adjacent). Right: title, file info as secondary text, summary, comments/info.</div>
      <ModalShell
        topBar={<TopBar typeBadge={<Badge color={C.purpleLight} textColor={C.purple}>🎬 Video</Badge>} />}
        left={
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ height: 210, background: "#1c1917", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", flexShrink: 0 }}>
              <PlayButton />
              <div style={{ position: "absolute", bottom: 8, right: 10 }}><Badge color="rgba(0,0,0,0.7)" textColor="#fff">14:07</Badge></div>
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "8px 12px" }}>
                <div style={{ height: 3, background: "rgba(255,255,255,0.2)", borderRadius: 2 }}>
                  <div style={{ width: "26%", height: "100%", background: "rgba(255,255,255,0.7)", borderRadius: 2 }} />
                </div>
              </div>
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", borderTop: `1px solid ${C.wire}` }}>
              <Tabs tabs={["Transcript", "Notes"]} active={leftTab} onChange={setLeftTab} />
              <div style={{ flex: 1, padding: 12, fontSize: 10, color: C.text, lineHeight: 1.6, overflow: "auto" }}>
                {leftTab === "Transcript" ? (
                  <div>
                    <div style={{ marginBottom: 6 }}><Badge color={C.purpleLight} textColor={C.purple}>AI transcript</Badge></div>
                    <div style={{ color: "#57534e" }}>
                      <span style={{ color: C.textMuted, fontSize: 9 }}>0:00</span> Welcome to today's session on the Atomic Content Protocol.<br /><br />
                      <span style={{ color: C.textMuted, fontSize: 9 }}>0:15</span> We're going to walk through the schema specification...<br /><br />
                      <span style={{ color: C.textMuted, fontSize: 9 }}>3:42</span> The media object is orthogonal to source type...
                    </div>
                  </div>
                ) : "Curator notes about this video..."}
              </div>
            </div>
          </div>
        }
        right={
          <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
            <RightPanelHeader title="ACP Schema Walkthrough" subtitle="acp-walkthrough.mp4 · 14:07 · 145 MB" date="Mar 7" summary="Walkthrough of the ACP v0.4 schema covering the media object, source types, and card-to-ACO mapping." />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", marginTop: 4 }}>
              <Tabs tabs={["Comments (3)", "Info"]} active={rightTab} onChange={setRightTab} />
              <div style={{ flex: 1, padding: "10px 0", fontSize: 10, color: C.text, lineHeight: 1.6 }}>
                {rightTab === "Comments (3)" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {[{ n: "M", name: "Martina", t: "2h ago", msg: "This is great for the patent claims doc." }, { n: "V", name: "Valerie", t: "1h ago", msg: "Using for the detail view design reference." }].map((c, i) => (
                      <div key={i} style={{ display: "flex", gap: 6 }}>
                        <Dot size={20} label={c.n} />
                        <div>
                          <div style={{ fontSize: 9, fontWeight: 600 }}>{c.name} <span style={{ fontWeight: 400, color: C.textMuted }}>· {c.t}</span></div>
                          <div style={{ fontSize: 10, lineHeight: 1.5 }}>{c.msg}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {rightTab === "Info" && (
                  <InfoTab mediaInfo={
                    <div>
                      <FieldRow label="Duration" value="14:07" />
                      <FieldRow label="Format" value="video/mp4" />
                      <FieldRow label="Size" value="145 MB" />
                      <FieldRow label="Source" value="acp-walkthrough.mp4" muted />
                    </div>
                  } />
                )}
              </div>
            </div>
          </div>
        }
        bottomRight={<><Btn style={{ flex: 1 }}>Stack 📚</Btn><Btn primary style={{ flex: 1 }}>▶ Watch Video</Btn></>}
      />
      <Note>Notes move to the left panel (tabbed with Transcript). Right panel defaults to Comments. Media details in Info tab. Duration/filename as secondary text under title, not competing with it.</Note>
    </div>
  );
};

// ═══════════════════════════════════════════════
const FileCardView = () => {
  const [tab, setTab] = useState("Notes");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ fontSize: 11, color: C.textMuted, lineHeight: 1.6 }}>PDF file card. Document preview left. Filename + page count as secondary text. Dual actions: Download + Read File.</div>
      <ModalShell
        topBar={<TopBar typeBadge={<Badge color={C.amberLight} textColor={C.amber}>📄 PDF</Badge>} />}
        left={
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, gap: 12 }}>
            <div style={{ width: 160, height: 200, background: C.surface, border: `1px solid ${C.wire}`, borderRadius: 4, display: "flex", flexDirection: "column", padding: 14, gap: 6, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
              <div style={{ width: "70%", height: 7, background: C.accent, borderRadius: 2 }} />
              <div style={{ height: 4 }} />
              {[100, 100, 70, 100, 100, 50, 100, 90].map((w, i) => (
                <div key={i} style={{ width: `${w}%`, height: 4, background: "#e7e5e4", borderRadius: 2 }} />
              ))}
            </div>
          </div>
        }
        right={
          <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
            <RightPanelHeader title="Q1 2026 Quarterly Report" subtitle="quarterly-report.pdf · 2.4 MB · 12 pages" summary="Analysis showing 23% increase in active users with particular growth in the enterprise segment." />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", marginTop: 4 }}>
              <Tabs tabs={["Notes", "Comments (1)", "Info"]} active={tab} onChange={setTab} />
              <div style={{ flex: 1, padding: "10px 0", fontSize: 10, color: C.text, lineHeight: 1.6 }}>
                {tab === "Notes" && "Key takeaways from the board meeting. Share with investors before the next round."}
                {tab === "Comments (1)" && "Comment thread..."}
                {tab === "Info" && <InfoTab />}
              </div>
            </div>
          </div>
        }
        bottomRight={<><Btn style={{ flex: 1 }}>Stack 📚</Btn><Btn style={{ flex: 1 }}>⬇ Download</Btn><Btn primary style={{ flex: 1 }}>📖 Read File</Btn></>}
      />
    </div>
  );
};

// ═══════════════════════════════════════════════
const MarkdownCardView = () => {
  const [mode, setMode] = useState("Preview");
  const [tab, setTab] = useState("Notes");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ fontSize: 11, color: C.textMuted, lineHeight: 1.6 }}>Markdown card. Content IS the card, so no summary on the right. Preview/Source toggle. Version badge. Right panel is minimal.</div>
      <ModalShell
        topBar={<TopBar typeBadge={<Badge color={C.greenLight} textColor={C.green}>📝 Markdown</Badge>} />}
        left={
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 14px", borderBottom: `1px solid ${C.wire}`, flexShrink: 0 }}>
              <div style={{ display: "flex" }}>
                {["Preview", "Source"].map(m => (
                  <div key={m} onClick={() => setMode(m)} style={{
                    padding: "4px 12px", fontSize: 10, cursor: "pointer", fontWeight: mode === m ? 600 : 400,
                    color: mode === m ? C.accent : C.textMuted,
                    borderBottom: mode === m ? `2px solid ${C.accent}` : "2px solid transparent",
                  }}>{m}</div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <Badge color={C.greenLight} textColor={C.green}>V3</Badge>
                <span style={{ fontSize: 9, color: C.textMuted, cursor: "pointer" }}>History</span>
              </div>
            </div>
            <div style={{ flex: 1, padding: 16, fontSize: 10, color: C.text, lineHeight: 1.7, overflow: "auto" }}>
              {mode === "Preview" ? (
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 10, color: C.accent }}>How MCP Standardizes Communication</div>
                  <div style={{ marginBottom: 8 }}>The Model Context Protocol is an open standard that defines how AI agents connect to external data sources and tools.</div>
                  <div style={{ fontWeight: 600, marginBottom: 6 }}>Key Concepts</div>
                  <div style={{ paddingLeft: 12, display: "flex", flexDirection: "column", gap: 3 }}>
                    <div>• JSON-RPC protocol layer</div>
                    <div>• Three primitives: Resources, Tools, Prompts</div>
                    <div>• Registry ecosystem for discovery</div>
                  </div>
                </div>
              ) : (
                <pre style={{ fontFamily: "monospace", fontSize: 10, color: "#57534e", whiteSpace: "pre-wrap", margin: 0 }}>
{`# How MCP Standardizes Communication

The Model Context Protocol is an open
standard that defines how AI agents
connect to external data sources...

## Key Concepts

- JSON-RPC protocol layer
- Three primitives: Resources, Tools,
  Prompts
- Registry ecosystem for discovery`}
                </pre>
              )}
            </div>
            {mode === "Source" && (
              <div style={{ padding: "8px 14px", borderTop: `1px solid ${C.wire}`, display: "flex", justifyContent: "flex-end", gap: 6, flexShrink: 0 }}>
                <Btn small onClick={() => setMode("Preview")}>Cancel</Btn>
                <Btn small primary>Save</Btn>
              </div>
            )}
          </div>
        }
        right={
          <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
            <RightPanelHeader title="How MCP Standardizes Communication" showSummary={false} />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", marginTop: 4 }}>
              <Tabs tabs={["Notes", "Comments (0)", "Info"]} active={tab} onChange={setTab} />
              <div style={{ flex: 1, padding: "10px 0", fontSize: 10, color: C.text, lineHeight: 1.6 }}>
                {tab === "Notes" && "Personal notes and annotations..."}
                {tab === "Comments (0)" && <span style={{ color: C.textMuted }}>No comments yet.</span>}
                {tab === "Info" && <InfoTab />}
              </div>
            </div>
          </div>
        }
        bottomRight={<><Btn style={{ flex: 1 }}>Stack 📚</Btn><Btn primary style={{ flex: 1 }}>✎ Edit</Btn></>}
      />
      <Note>No summary on the right for markdown cards. The content is visible on the left. Right goes straight from title/author to tabs.</Note>
    </div>
  );
};

// ═══════════════════════════════════════════════
const TheaterModeView = () => {
  const [showTranscript, setShowTranscript] = useState(true);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ fontSize: 11, color: C.textMuted, lineHeight: 1.6 }}>Theater mode. Everything stripped to the video, title, and toggleable transcript sidebar.</div>
      <div style={{ border: `1px solid ${C.wire}`, borderRadius: 12, overflow: "hidden", background: "#0c0a09" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 14px", borderBottom: "1px solid #292524" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Dot size={26} label="←" style={{ background: "#292524", border: "1px solid #44403c" }} />
            <div>
              <div style={{ fontSize: 11, color: "#e7e5e4", fontWeight: 600 }}>ACP Schema Walkthrough</div>
              <div style={{ fontSize: 9, color: "#78716c" }}>acp-walkthrough.mp4 · 14:07</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Btn small onClick={() => setShowTranscript(!showTranscript)} style={{ background: showTranscript ? "#44403c" : "transparent", color: "#d6d3d1", border: "1px solid #44403c" }}>Transcript</Btn>
            <Dot size={26} label="×" style={{ background: "#292524", border: "1px solid #44403c" }} />
          </div>
        </div>
        <div style={{ display: "flex" }}>
          <div style={{ flex: 1, height: 340, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <PlayButton size={64} />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px 20px 12px", background: "linear-gradient(transparent, rgba(0,0,0,0.8))" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 9, color: "#a8a29e", width: 32 }}>3:42</span>
                <div style={{ flex: 1, height: 4, background: "#44403c", borderRadius: 2 }}>
                  <div style={{ width: "26%", height: "100%", background: "#e7e5e4", borderRadius: 2 }} />
                </div>
                <span style={{ fontSize: 9, color: "#a8a29e", width: 32, textAlign: "right" }}>14:07</span>
              </div>
            </div>
          </div>
          {showTranscript && (
            <div style={{ width: 240, borderLeft: "1px solid #292524", display: "flex", flexDirection: "column", maxHeight: 340 }}>
              <div style={{ padding: "10px 12px", borderBottom: "1px solid #292524" }}>
                <span style={{ fontSize: 9, fontWeight: 600, color: "#78716c", textTransform: "uppercase", letterSpacing: "0.06em" }}>Transcript</span>
              </div>
              <div style={{ flex: 1, padding: 12, overflow: "auto" }}>
                <div style={{ fontSize: 10, color: "#d6d3d1", lineHeight: 1.7 }}>
                  {[
                    { t: "0:00", text: "Welcome to today's session on the Atomic Content Protocol." },
                    { t: "0:15", text: "We're going to walk through the schema specification..." },
                    { t: "3:42", text: "The media object is orthogonal to source type, meaning any ACO can carry non-text content...", active: true },
                    { t: "4:10", text: "This is important because it means a link card could also have video attached..." },
                  ].map((s, i) => (
                    <div key={i} style={{
                      marginBottom: 10,
                      ...(s.active ? { background: "rgba(59,130,246,0.12)", padding: "6px 8px", borderRadius: 4, borderLeft: "2px solid #3b82f6" } : {}),
                    }}>
                      <span style={{ color: "#78716c", fontSize: 9 }}>{s.t}</span>
                      <div style={{ marginTop: 2, ...(s.active ? { color: "#93c5fd" } : {}) }}>{s.text}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <Note>Transcript sidebar toggleable. Current playback highlighted. Click timestamps to seek. Back arrow or X returns to card detail.</Note>
    </div>
  );
};

// ═══════════════════════════════════════════════
const CreateFlowView = () => {
  const [step, setStep] = useState("choose");
  const types = [
    { icon: "🔗", label: "Link", sub: "Paste a URL", color: C.blueLight, key: "link" },
    { icon: "🎬", label: "Video", sub: "Upload video", color: C.purpleLight, key: "video" },
    { icon: "📄", label: "File", sub: "PDF, MD, DOCX", color: C.amberLight, key: "file" },
    { icon: "📝", label: "Write", sub: "From scratch", color: C.greenLight, key: "write" },
  ];
  const subPages = {
    link: { badge: <Badge color={C.blueLight} textColor={C.blue}>🔗 Link</Badge>, content: (
      <>
        <div style={{ border: `1px solid ${C.wire}`, borderRadius: 8, padding: 14 }}>
          <div style={{ fontSize: 9, color: C.textMuted, marginBottom: 4 }}>URL</div>
          <div style={{ fontSize: 11, color: C.textLight }}>https://</div>
        </div>
        <div style={{ fontSize: 9, color: C.textMuted, textAlign: "center", lineHeight: 1.5 }}>We'll fetch the title, image, and summary automatically.</div>
      </>
    )},
    video: { badge: <Badge color={C.purpleLight} textColor={C.purple}>🎬 Video</Badge>, content: (
      <>
        <div style={{ border: `1.5px dashed ${C.wireDash}`, borderRadius: 12, padding: 32, textAlign: "center" }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>🎬</div>
          <div style={{ fontSize: 11, fontWeight: 600, color: C.accent }}>Drop video or click to upload</div>
          <div style={{ fontSize: 9, color: C.textMuted, marginTop: 4 }}>.mp4 .mov .webm</div>
        </div>
        <div style={{ fontSize: 9, color: C.textMuted, textAlign: "center", lineHeight: 1.5 }}>We'll generate a thumbnail and extract the transcript.</div>
      </>
    )},
    file: { badge: <Badge color={C.amberLight} textColor={C.amber}>📄 File</Badge>, content: (
      <div style={{ border: `1.5px dashed ${C.wireDash}`, borderRadius: 12, padding: 32, textAlign: "center" }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>📄</div>
        <div style={{ fontSize: 11, fontWeight: 600, color: C.accent }}>Drop file or click to upload</div>
        <div style={{ fontSize: 9, color: C.textMuted, marginTop: 4 }}>.pdf .md .docx</div>
      </div>
    )},
    write: { badge: <Badge color={C.greenLight} textColor={C.green}>📝 Write</Badge>, content: (
      <>
        <div style={{ border: `1px solid ${C.wire}`, borderRadius: 8, padding: 14 }}>
          <div style={{ fontSize: 9, color: C.textMuted, marginBottom: 4 }}>Title</div>
          <div style={{ fontSize: 11, color: C.textLight }}>Give your card a title...</div>
        </div>
        <div style={{ border: `1px solid ${C.wire}`, borderRadius: 8, padding: 14, minHeight: 100 }}>
          <div style={{ fontSize: 9, color: C.textMuted, marginBottom: 4 }}>Content</div>
          <div style={{ fontSize: 10, color: C.textLight }}>Start writing...</div>
        </div>
      </>
    )},
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ fontSize: 11, color: C.textMuted, lineHeight: 1.6 }}>Create card. Minimal: pick type, provide content, done. No tags/visibility/classification at creation. Auto-enriched or edited later.</div>
      <div style={{ display: "flex", gap: 4 }}>
        {["choose", "link", "video", "file", "write"].map((s) => (
          <Btn key={s} small primary={step === s} onClick={() => setStep(s)}>{
            s === "choose" ? "Type Select" : `→ ${s.charAt(0).toUpperCase() + s.slice(1)}`
          }</Btn>
        ))}
      </div>
      <div style={{ border: `1px solid ${C.wire}`, borderRadius: 12, background: C.surface, padding: 24, minHeight: 300 }}>
        {step === "choose" ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.accent }}>New Card</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, width: "100%", maxWidth: 320 }}>
              {types.map((t) => (
                <div key={t.key} onClick={() => setStep(t.key)} style={{
                  border: `1px solid ${C.wire}`, borderRadius: 12, padding: 18, textAlign: "center",
                  cursor: "pointer", background: t.color,
                }}>
                  <div style={{ fontSize: 28, marginBottom: 6 }}>{t.icon}</div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: C.accent }}>{t.label}</div>
                  <div style={{ fontSize: 9, color: C.textMuted, marginTop: 2 }}>{t.sub}</div>
                </div>
              ))}
            </div>
            <div style={{ width: "100%", maxWidth: 320, border: `1.5px dashed ${C.wireDash}`, borderRadius: 12, padding: 16, textAlign: "center" }}>
              <div style={{ fontSize: 10, color: C.textMuted }}>or drop a file anywhere</div>
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 400, margin: "0 auto" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ cursor: "pointer", fontSize: 10, color: C.textMuted }} onClick={() => setStep("choose")}>← Back</span>
              {subPages[step].badge}
            </div>
            {subPages[step].content}
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
              <Btn onClick={() => setStep("choose")}>Cancel</Btn>
              <Btn primary>Create</Btn>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════
const viewComponents = {
  "Shared Structure": SharedStructureView,
  "Link Card": LinkCardView,
  "Video Card": VideoCardView,
  "File Card (PDF)": FileCardView,
  "Markdown Card": MarkdownCardView,
  "Theater Mode": TheaterModeView,
  "Create Flow": CreateFlowView,
};

export default function App() {
  const [active, setActive] = useState("Shared Structure");
  const View = viewComponents[active];
  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'Inter', -apple-system, system-ui, sans-serif" }}>
      <div style={{ maxWidth: 840, margin: "0 auto", padding: "24px 20px" }}>
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 8, fontWeight: 700, color: C.textMuted, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>Stacklist · Card Detail 3.0</div>
          <div style={{ fontSize: 18, fontWeight: 800, color: C.accent, letterSpacing: "-0.02em" }}>Layout Wireframes v2</div>
          <div style={{ fontSize: 10, color: C.textMuted, marginTop: 4, lineHeight: 1.5 }}>Top utility bar. Progressive disclosure. Three-layer info architecture.</div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 20, padding: 4, background: C.surface, borderRadius: 8, border: `1px solid ${C.wire}` }}>
          {VIEWS.map((v) => (
            <div key={v} onClick={() => setActive(v)} style={{
              padding: "6px 12px", borderRadius: 6, fontSize: 10, cursor: "pointer", fontWeight: 600,
              background: active === v ? C.accent : "transparent", color: active === v ? "#fff" : C.textMuted,
            }}>{v}</div>
          ))}
        </div>
        <View />
      </div>
    </div>
  );
}
