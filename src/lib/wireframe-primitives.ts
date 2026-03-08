/**
 * Wireframe primitives as injectable JavaScript source.
 * These get injected into the sandboxed iframe and are available
 * as globals for generated wireframe code to use.
 */
export const WIREFRAME_PRIMITIVES_SOURCE = `
const C = {
  bg: "#fafaf9", wire: "#e7e5e4", wireDash: "#d6d3d1", text: "#292524",
  textMuted: "#a8a29e", textLight: "#d6d3d1", accent: "#292524", surface: "#fff",
  surfaceAlt: "#f5f5f4", blue: "#3b82f6", blueLight: "#dbeafe", green: "#22c55e",
  greenLight: "#dcfce7", purple: "#8b5cf6", purpleLight: "#ede9fe", amber: "#f59e0b",
  amberLight: "#fef3c7",
};

const Box = ({ children, label, dashed, color, style = {} }) => {
  return React.createElement("div", {
    style: {
      border: dashed ? "1.5px dashed " + (color || C.wireDash) : "1px solid " + (color || C.wire),
      borderRadius: 8, padding: 12, position: "relative",
      ...style,
    }
  }, [
    label && React.createElement("div", {
      key: "label",
      style: { position: "absolute", top: -8, left: 10, background: C.surface, padding: "0 4px", fontSize: 9, color: C.textMuted, fontWeight: 600 }
    }, label),
    children,
  ]);
};

const Badge = ({ children, color = C.surfaceAlt, textColor = C.text }) => {
  return React.createElement("span", {
    style: {
      display: "inline-flex", alignItems: "center", padding: "2px 8px", borderRadius: 100,
      fontSize: 9, fontWeight: 600, background: color, color: textColor, whiteSpace: "nowrap",
    }
  }, children);
};

const Btn = ({ children, primary, small, style = {}, onClick }) => {
  return React.createElement("div", {
    onClick: onClick,
    style: {
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      padding: small ? "4px 10px" : "8px 18px", borderRadius: 6,
      fontSize: small ? 9 : 11, fontWeight: 600,
      background: primary ? C.accent : C.surface, color: primary ? "#fff" : C.text,
      border: primary ? "none" : "1px solid " + C.wire, cursor: "pointer", whiteSpace: "nowrap",
      ...style,
    }
  }, children);
};

const Tabs = ({ tabs, active, onChange }) => {
  return React.createElement("div", {
    style: { display: "flex", gap: 0, borderBottom: "1px solid " + C.wire }
  }, tabs.map(function(t) {
    return React.createElement("div", {
      key: t,
      onClick: function() { onChange(t); },
      style: {
        padding: "6px 14px", fontSize: 10, cursor: "pointer", fontWeight: active === t ? 600 : 400,
        color: active === t ? C.accent : C.textMuted,
        borderBottom: active === t ? "2px solid " + C.accent : "2px solid transparent",
      }
    }, t);
  }));
};

const Dot = ({ size = 24, label = "", style = {}, onClick }) => {
  return React.createElement("div", {
    onClick: onClick,
    style: {
      width: size, height: size, borderRadius: "50%", background: C.surfaceAlt,
      border: "1px solid " + C.wire, display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.4, color: C.textMuted, flexShrink: 0, cursor: onClick ? "pointer" : "default", ...style,
    }
  }, label);
};

const Bar = ({ w = "100%", h = 6, color = C.wire, style = {} }) => {
  return React.createElement("div", {
    style: { width: w, height: h, background: color, borderRadius: h / 2, ...style }
  });
};

const Divider = () => {
  return React.createElement("div", { style: { height: 1, background: C.wire, margin: "8px 0" } });
};

const Note = ({ children }) => {
  return React.createElement("div", {
    style: { fontSize: 9, color: C.blue, background: C.blueLight, padding: "8px 10px", borderRadius: 6, lineHeight: 1.5, marginTop: 8 }
  }, children);
};

const FieldRow = ({ label, value, muted }) => {
  return React.createElement("div", {
    style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "3px 0" }
  }, [
    React.createElement("span", { key: "l", style: { fontSize: 9, color: C.textMuted } }, label),
    React.createElement("span", { key: "v", style: { fontSize: 9, color: muted ? C.textMuted : C.text, fontWeight: muted ? 400 : 500 } }, value),
  ]);
};

const ModalShell = ({ topBar, left, right, bottomRight }) => {
  return React.createElement("div", {
    style: {
      display: "flex", flexDirection: "column", border: "1px solid " + C.wire, borderRadius: 12,
      overflow: "hidden", background: C.surface, minHeight: 420,
    }
  }, [
    topBar,
    React.createElement("div", {
      key: "body",
      style: { display: "flex", flex: 1, minHeight: 0 }
    }, [
      React.createElement("div", {
        key: "left",
        style: { width: "50%", background: C.surfaceAlt, display: "flex", flexDirection: "column", flexShrink: 0 }
      }, left),
      React.createElement("div", {
        key: "right",
        style: { flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }
      }, [
        React.createElement("div", {
          key: "content",
          style: { flex: 1, padding: 16, overflow: "auto", display: "flex", flexDirection: "column" }
        }, right),
        bottomRight && React.createElement("div", {
          key: "bottom",
          style: { padding: "10px 14px", borderTop: "1px solid " + C.wire, display: "flex", gap: 8 }
        }, bottomRight),
      ]),
    ]),
  ]);
};

const { useState } = React;
`;
