// static/virtual_lab/js/code_editor.js

// Simple CSRF helper
function getCookie(name) {
  const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
  return match ? decodeURIComponent(match[2]) : null;
}

// Bootstrap Ace
const editor = ace.edit("editor");
editor.setTheme("ace/theme/github");
editor.session.setMode("ace/mode/python");
editor.setOptions({ fontSize: "14px", showPrintMargin: false });

const runBtn = document.getElementById("run-btn");
const outputEl = document.getElementById("output");
const stdinEl = document.getElementById("stdin-input");
const langSel = document.getElementById("language-select");

runBtn.addEventListener("click", () => {
  const code = editor.getValue();
  const stdin = stdinEl.value;
  const language = langSel.value;

  if (!code.trim()) {
    outputEl.textContent = "🛑 Please type some code first.";
    return;
  }
  outputEl.textContent = "Running…";
  runBtn.disabled = true;

  const langExtMap = {
    python: "py",
    javascript: "js",
    c: "c",
    cpp: "cpp",
  };
  const ext = langExtMap[language] || "txt";

  fetch("https://emkc.org/api/v2/piston/execute", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      language: language,
      version: "*",
      files: [{ name: `main.${ext}`, content: code }],
      stdin: stdin,
      args: [],
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      let out = "";
      const run = data.run || {};
      if (run.stderr) out += `ERROR:\n${run.stderr}\n`;
      if (run.stdout) out += run.stdout;
      if (!out && run.output) out += run.output;
      outputEl.textContent = out || "[no output]";
    })
    .catch((err) => {
      outputEl.textContent = `Request failed: ${err.message}`;
    })
    .finally(() => {
      runBtn.disabled = false;
    });
});
