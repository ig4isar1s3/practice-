const $ = id => document.getElementById(id);
let user = null, otpCode = "", track = "web";
let progress = { lessons: [], problems: [], jsLessons: [], jsQuestions: [], cLessons: [], cQuestions: [] };

function load(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }

function make(type, text, parent) {
  const el = document.createElement(type);
  el.textContent = text;
  if (parent) parent.appendChild(el);
  return el;
}

function example(code, parent) {
  make("pre", code, parent);
  const frame = make("iframe", "", parent);
  frame.setAttribute("sandbox", "");
  frame.title = "Example result";
  frame.srcdoc = code;
}

// OTP Sign In
$("sendOtp").onclick = () => {
  if (!/^[6-9]\d{9}$/.test($("phone").value)) {
    $("loginMsg").textContent = "Enter a valid 10 digit mobile number.";
    return;
  }
  otpCode = String(Math.floor(1000 + Math.random() * 9000));
  $("demoOtp").textContent = "Demo OTP (no real SMS): " + otpCode;
  $("otpArea").hidden = false;
  $("loginMsg").textContent = "";
};

$("verify").onclick = () => {
  if ($("otp").value !== otpCode) {
    $("loginMsg").textContent = "Wrong OTP. Try again.";
    return;
  }
  signIn($("phone").value);
};

function signIn(phone) {
  user = phone;
  save("taglab-user", user);
  save("taglab-last-login", new Date().toLocaleString());
  const s = load("taglab-" + user) || {};
  progress = {
    lessons: s.lessons || [],
    problems: s.problems || [],
    jsLessons: s.jsLessons || [],
    jsQuestions: s.jsQuestions || [],
    cLessons: s.cLessons || [],
    cQuestions: s.cQuestions || []
  };
  $("login").hidden = true;
  $("app").hidden = false;
  syncLogile();
  renderAll();
  showPage("learn");
}

$("logout").onclick = () => { save("taglab-user", null); location.reload(); };

function setTrack(nextTrack) {
  track = nextTrack;
  $("trackHtml").classList.toggle("active", track === "web");
  $("trackJs").classList.toggle("active", track === "js");
  $("trackC").classList.toggle("active", track === "c");
  $("webEditor").hidden = track !== "web";
  $("jsEditor").hidden = track !== "js";
  $("cEditor").hidden = track !== "c";
  renderAll();
}
$("trackHtml").onclick = () => setTrack("web");
$("trackJs").onclick = () => setTrack("js");
$("trackC").onclick = () => setTrack("c");

function showPage(name) {
  document.querySelectorAll(".page").forEach(p => p.hidden = p.id !== name);
  if (name === "progress") drawProgress();
  if (name === "logile") syncLogile();
}
document.querySelectorAll("[data-page]").forEach(b => b.onclick = () => showPage(b.dataset.page));

function complete(type, i) {
  if (!progress[type].includes(i)) progress[type].push(i);
  save("taglab-" + user, progress);
}

// Lessons
function drawLessons() {
  const page = $("learn");
  const titleMap = {
    web: "Learn HTML & CSS step by step",
    js: "JavaScript Lessons",
    c: "C Programming Lessons"
  };
  const list = track === "c" ? cLessons : track === "js" ? jsLessons : lessons;
  const key = track === "c" ? "cLessons" : track === "js" ? "jsLessons" : "lessons";
  page.innerHTML = `<h2>${titleMap[track]}</h2>`;

  list.forEach(([title, text, code], i) => {
    const card = make("div", "", page);
    const done = progress[key].includes(i);
    card.className = (done ? "card done" : "card") + " card-enter";
    card.style.animationDelay = `${i * 0.04}s`;
    make("h3", `Step ${i + 1}: ${title}`, card);
    if (i > 0 && !progress[key].includes(i - 1)) {
      make("p", `Finish step ${i} to open this.`, card);
      return;
    }
    make("p", text, card);
    if (track === "c" || track === "js") make("pre", code, card);
    else example(code, card);
    const btn = make("button", done ? "Completed" : "Mark as done", card);
    btn.onclick = () => { complete(key, i); drawLessons(); };
  });
}

// Reference
function drawTags(filter = "") {
  $("tagList").innerHTML = "";
  const rows = text => text.split("\n").map(line => line.split("~"));
  const all = [
    ...rows(htmlTags).map(([n, d, code]) => ["HTML: " + n, d, code, "html"]),
    ...rows(cssProps).map(([n, d, v]) => [
      "CSS: " + n, d,
      `<style>\n.demo { ${n}: ${v}; }\n</style>\n<div class="demo"><span>One</span> <span>Two</span></div>`,
      "html"
    ]),
    ...rows(jsItems).map(([n, d, code]) => ["JS: " + n, d, code, "js"]),
    ...rows(cItems).map(([n, d, code]) => ["C: " + n, d, code, "c"])
  ];

  all
    .filter(([n, d]) => (n + " " + d).toLowerCase().includes(filter.toLowerCase()))
    .forEach(([name, desc, code, kind], idx) => {
      const card = make("div", "", $("tagList"));
      card.className = "card card-enter";
      card.style.animationDelay = `${Math.min(idx * 0.02, 0.35)}s`;
      make("h3", name, card);
      make("p", desc, card);
      if (kind === "c" || kind === "js") make("pre", code, card);
      else example(code, card);
      make("button", "Try it", card).onclick = () => {
        if (kind === "c") {
          setTrack("c"); $("cCode").value = code; simulateC();
        } else if (kind === "js") {
          setTrack("js"); $("jsCode").value = code; runJsCode();
        } else {
          setTrack("web"); $("htmlCode").value = code; $("cssCode").value = ""; run();
        }
        showPage("practice");
        scrollTo(0, 0);
      };
    });
}
$("search").oninput = e => drawTags(e.target.value);

// Web editor
function run() {
  $("output").srcdoc = "<style>" + $("cssCode").value + "</style>" + $("htmlCode").value;
}
$("htmlCode").oninput = run;
$("cssCode").oninput = run;

// JS runner
function runJsCode() {
  const logs = [];
  const fakeConsole = {
    log: (...args) => logs.push(args.map(a => typeof a === "object" ? JSON.stringify(a) : String(a)).join(" ")),
    error: (...args) => logs.push("ERROR: " + args.join(" "))
  };
  try {
    new Function("console", $("jsCode").value)(fakeConsole);
    $("jsConsole").textContent = logs.length ? logs.join("\n") : "(Finished with no console output)";
  } catch (err) {
    $("jsConsole").textContent = "Error: " + err.message;
  }
}
$("jsPreset").onchange = e => { $("jsCode").value = jsPresets[e.target.value]; runJsCode(); };
$("runJs").onclick = runJsCode;

// C simulator
function simulateC() {
  const code = $("cCode").value;
  const prints = [...code.matchAll(/printf\s*\(\s*"([^"]*)"/g)].map(m => m[1].replace(/\\n/g, "\n"));
  $("cConsole").textContent = prints.length
    ? prints.join("")
    : "Note: Browsers cannot compile C natively. Use gcc/clang for full execution.\nDetected headers: " +
      ([...code.matchAll(/#include\s*<([^>]+)>/g)].map(m => m[1]).join(", ") || "none");
}
$("cPreset").onchange = e => { $("cCode").value = cPresets[e.target.value]; simulateC(); };
$("runCSim").onclick = simulateC;

// Questions & Problems
function drawProblems() {
  const page = $("problems");
  if (track === "c" || track === "js") {
    const qList = track === "c" ? cQuestions : jsQuestions;
    const qKey = track === "c" ? "cQuestions" : "jsQuestions";
    page.innerHTML = track === "c" ? "<h2>C Programming Questions</h2>" : "<h2>JavaScript Questions</h2>";

    qList.forEach((item, i) => {
      const card = make("div", "", page);
      card.className = (progress[qKey].includes(i) ? "card done" : "card") + " card-enter";
      card.style.animationDelay = `${i * 0.05}s`;
      make("h3", `Q${i + 1}. ${item.q} (${item.level})`, card);

      const optsWrap = make("div", "", card);
      optsWrap.className = "mcq-opts";
      const name = `${qKey}_${i}`;
      item.opts.forEach((opt, idx) => {
        const lbl = make("label", "", optsWrap);
        lbl.className = "mcq-opt";
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = name;
        radio.value = String(idx);
        radio.style.width = "auto";
        radio.style.margin = "0";
        lbl.appendChild(radio);
        make("span", opt, lbl);
      });

      const actions = make("div", "", card);
      actions.className = "q-actions";
      const check = make("button", "Check answer", actions);
      const hint = make("button", "Show hint", actions);
      const msg = make("p", "", card);

      hint.onclick = () => { msg.textContent = "Hint: " + item.hint; };
      check.onclick = () => {
        const chosen = page.querySelector(`input[name="${name}"]:checked`);
        if (!chosen) { msg.textContent = "Select an option first."; return; }
        if (Number(chosen.value) === item.ans) {
          complete(qKey, i);
          card.className = "card done";
          msg.textContent = "Correct! " + item.exp;
        } else {
          msg.textContent = "Not quite. Try the hint.";
        }
      };
    });
    return;
  }

  page.innerHTML = "<h2>HTML & CSS Problems</h2>";
  problems.forEach((p, i) => {
    const card = make("div", "", page);
    card.className = (progress.problems.includes(i) ? "card done" : "card") + " card-enter";
    card.style.animationDelay = `${i * 0.05}s`;
    make("h3", `${i + 1}. ${p.q} (${p.level})`, card);
    const box = make("textarea", "", card);
    box.placeholder = "Write your HTML / CSS here";
    const actions = make("div", "", card);
    actions.className = "q-actions";
    const check = make("button", "Check answer", actions);
    const hint = make("button", "Show hint", actions);
    const answer = make("button", "Show example answer", actions);
    const msg = make("p", "", card);

    hint.onclick = () => { msg.textContent = "Hint: " + p.hint; };
    answer.onclick = () => { msg.textContent = "Example: " + p.ans; };
    check.onclick = () => {
      const doc = new DOMParser().parseFromString(box.value, "text/html");
      if (doc.querySelector(p.tag) && (!p.css || p.css.test(box.value))) {
        complete("problems", i);
        card.className = "card done";
        msg.textContent = "Correct! Well done.";
      } else msg.textContent = "Not yet. Try the hint.";
    };
  });
}

function drawProgress() {
  const page = $("progress");
  page.innerHTML = "<h2>Your progress</h2>";
  [
    ["HTML/CSS Lessons", progress.lessons.length, lessons.length],
    ["HTML/CSS Problems", progress.problems.length, problems.length],
    ["JS Lessons", progress.jsLessons.length, jsLessons.length],
    ["JS Questions", progress.jsQuestions.length, jsQuestions.length],
    ["C Lessons", progress.cLessons.length, cLessons.length],
    ["C Questions", progress.cQuestions.length, cQuestions.length]
  ].forEach(([name, done, total]) => {
    make("p", `${name}: ${done} of ${total} (${Math.round(done / total * 100)}%)`, page);
    const bar = make("progress", "", page);
    bar.max = total;
    bar.value = done;
  });
}

function syncLogile() {
  const profile = load("taglab-logile-" + user) || {};
  $("logilePhone").textContent = user || "";
  $("logileTime").textContent = load("taglab-last-login") || "Current session";
  $("studentName").value = profile.name || "";
  $("rollNo").value = profile.rollNo || "";
}

$("saveLogile").onclick = () => {
  save("taglab-logile-" + user, {
    name: $("studentName").value.trim(),
    rollNo: $("rollNo").value.trim()
  });
  $("logileMsg").textContent = "Logile saved.";
};

function renderAll() {
  drawLessons();
  drawTags($("search").value || "");
  drawProblems();
}

$("jsCode").value = jsPresets.hello;
$("cCode").value = cPresets.hello;
runJsCode();
simulateC();
drawTags();
run();
const saved = load("taglab-user");
if (saved) signIn(saved);