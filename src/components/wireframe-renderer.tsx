"use client";

import { useEffect, useRef, useState } from "react";
import { WIREFRAME_PRIMITIVES_SOURCE } from "@/lib/wireframe-primitives";

interface WireframeRendererProps {
  code: string;
}

function buildSrcdoc(code: string): string {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <script src="https://unpkg.com/react@19/umd/react.production.min.js"><\/script>
  <script src="https://unpkg.com/react-dom@19/umd/react-dom.production.min.js"><\/script>
  <script src="https://unpkg.com/sucrase@3.35.0/dist/sucrase.js"><\/script>
  <script src="https://cdn.tailwindcss.com"><\/script>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Inter', -apple-system, system-ui, sans-serif; background: #fafaf9; }
    #error { display: none; padding: 24px; color: #dc2626; font-size: 13px; font-family: monospace; white-space: pre-wrap; }
  </style>
</head>
<body>
  <div id="root"></div>
  <div id="error"></div>
  <script>
    // Primitives available to generated code
    ${WIREFRAME_PRIMITIVES_SOURCE}
  <\/script>
  <script>
    try {
      var rawCode = ${JSON.stringify(code)};

      var transformed = Sucrase.transform(rawCode, {
        transforms: ['jsx'],
        production: true,
      }).code;

      // Wrap in a module scope and extract default export
      var moduleCode = '(function() { var exports = {}; ' + transformed + '; return exports.default || exports; })()';
      var Component = eval(moduleCode);

      var root = ReactDOM.createRoot(document.getElementById('root'));
      root.render(React.createElement(Component));

      // Report height to parent
      function reportHeight() {
        var h = document.documentElement.scrollHeight;
        window.parent.postMessage({ type: 'wirefast-height', height: h }, '*');
      }
      new ResizeObserver(reportHeight).observe(document.body);
      setTimeout(reportHeight, 100);
    } catch (e) {
      document.getElementById('root').style.display = 'none';
      var errEl = document.getElementById('error');
      errEl.style.display = 'block';
      errEl.textContent = 'Render error: ' + (e.message || e);
      console.error(e);
    }
  <\/script>
</body>
</html>`;
}

export default function WireframeRenderer({ code }: WireframeRendererProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(600);

  useEffect(() => {
    function handleMessage(e: MessageEvent) {
      if (e.data?.type === "wirefast-height" && typeof e.data.height === "number") {
        setHeight(Math.max(400, e.data.height + 20));
      }
    }
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const srcdoc = buildSrcdoc(code);

  return (
    <iframe
      ref={iframeRef}
      srcDoc={srcdoc}
      sandbox="allow-scripts"
      className="w-full border border-stone-200 rounded-lg bg-white"
      style={{ height, minHeight: 400 }}
      title="Wireframe preview"
    />
  );
}
