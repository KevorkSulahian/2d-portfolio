import { profile, experience, education, skills, papers, projects, articles, recentRepos, resumePdf } from "./resume";
import { track } from "./analytics";

// ---------- Shared UI state ----------
let dialogueOpen = false;
let resumeOpen = false;
let onDialogueEnd = null;
let typingTimer = null;
let finishTyping = null;

export const isUiOpen = () => dialogueOpen || resumeOpen;

const $ = (id) => document.getElementById(id);

// ---------- Dialogue ----------
// Types out HTML text node by node, so links and buttons are never rendered half-finished.
export function displayDialogue({ title, text }, onDisplayEnd, id) {
  closeDialogue(false);
  if (id) track(`object/${id}`);
  dialogueOpen = true;
  onDialogueEnd = onDisplayEnd;

  const container = $("textbox-container");
  const dialogue = $("dialogue");
  $("dialogue-title").textContent = title || "";
  dialogue.innerHTML = text;
  container.hidden = false;

  const walker = document.createTreeWalker(dialogue, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    nodes.push({ node: walker.currentNode, full: walker.currentNode.textContent });
    walker.currentNode.textContent = "";
  }

  let nodeIdx = 0;
  let charIdx = 0;
  finishTyping = () => {
    clearInterval(typingTimer);
    typingTimer = null;
    finishTyping = null;
    for (const n of nodes) n.node.textContent = n.full;
  };

  typingTimer = setInterval(() => {
    // 3 characters per tick: fast enough to not feel slow, still has the "game" feel.
    for (let i = 0; i < 3; i++) {
      if (nodeIdx >= nodes.length) return finishTyping();
      const n = nodes[nodeIdx];
      n.node.textContent = n.full.slice(0, ++charIdx);
      if (charIdx >= n.full.length) {
        nodeIdx++;
        charIdx = 0;
      }
    }
  }, 16);
}

export function closeDialogue(runCallback = true) {
  if (!dialogueOpen) return;
  if (finishTyping) finishTyping();
  dialogueOpen = false;
  $("textbox-container").hidden = true;
  $("dialogue").innerHTML = "";
  const cb = onDialogueEnd;
  onDialogueEnd = null;
  if (runCallback && cb) cb();
}

// ---------- Resume panel ----------
const ext = (href, label) => `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;

function renderResume() {
  const { links } = profile;
  return `
    <header id="resume-top">
      <h1>${profile.name}</h1>
      <p class="subtitle">${profile.title} · ${profile.location}</p>
      <div class="contact">
        <a class="contact-primary" href="${resumePdf}" download>Download PDF</a>
        <a href="mailto:${profile.email}">${profile.email}</a>
        ${ext(links.linkedin, "LinkedIn")}
        ${ext(links.github, "GitHub")}
        ${ext(links.huggingface, "Hugging Face")}
        ${ext(links.journey, "ML Journey")}
      </div>
      <p>${profile.summary}</p>
      <nav class="toc" aria-label="Resume sections">
        <a href="#resume-experience">Experience</a>
        <a href="#resume-research">Research</a>
        <a href="#resume-projects">Projects</a>
        <a href="#resume-writing">Writing</a>
        <a href="#resume-education">Education</a>
        <a href="#resume-skills">Skills</a>
      </nav>
    </header>

    <h2 id="resume-experience">Experience</h2>
    ${experience
      .map(
        (job) => `
      <section class="entry">
        <div class="entry-head">
          <h3>${job.company}</h3>
          <span class="entry-date">${job.dates}</span>
        </div>
        <div class="entry-role">${job.role}</div>
        <ul>${job.points.map((p) => `<li>${p}</li>`).join("")}</ul>
      </section>`
      )
      .join("")}

    <h2 id="resume-research">Research</h2>
    ${papers
      .map(
        (p) => `
      <div class="paper">
        <h3>${ext(p.href, p.title)}</h3>
        <p><strong>${p.venue}</strong> · ${ext(p.code, "code")}</p>
        <p>${p.blurb}</p>
      </div>`
      )
      .join("")}

    <h2 id="resume-projects">Recent projects</h2>
    <div class="cards">
      ${projects
        .map(
          (p) => `
        <a class="card" href="${p.href}" target="_blank" rel="noopener">
          <h3>${p.name} ↗</h3>
          <p>${p.blurb}</p>
          <div class="tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
        </a>`
        )
        .join("")}
    </div>

    <h3 class="subhead">Recently on GitHub</h3>
    <ul class="articles">
      ${recentRepos
        .map(
          (r) =>
            `<li><span class="repo">${ext(r.href, r.name)}${r.description ? ` <em>${r.description}</em>` : ""}</span><span>${r.date}</span></li>`
        )
        .join("")}
    </ul>

    <h2 id="resume-writing">Writing</h2>
    <ul class="articles">
      ${articles.map((a) => `<li>${ext(a.href, a.title)}<span>${a.date}</span></li>`).join("")}
    </ul>

    <h2 id="resume-education">Education</h2>
    ${education
      .map(
        (e) => `
      <section class="entry">
        <div class="entry-head">
          <h3>${e.school}</h3>
          <span class="entry-date">${e.dates}</span>
        </div>
        <div class="entry-role">${e.degree}</div>
        ${e.link ? `<p>${ext(e.link.href, e.link.label)}</p>` : ""}
      </section>`
      )
      .join("")}

    <h2 id="resume-skills">Skills</h2>
    <div class="chips">${skills.map((s) => `<span class="chip">${s}</span>`).join("")}</div>

    <div class="back-to-game"><button data-close-resume>Back to the room</button></div>
  `;
}

let lastFocus = null;

export function openResume(section = "top") {
  closeDialogue();
  track("resume-opened");
  const overlay = $("resume-overlay");
  const content = $("resume-content");
  if (!content.innerHTML) content.innerHTML = renderResume();
  lastFocus = document.activeElement;
  resumeOpen = true;
  overlay.hidden = false;
  $("resume-panel").focus({ preventScroll: true });
  const target = document.getElementById(`resume-${section}`);
  if (target && section !== "top") target.scrollIntoView({ block: "start" });
  else overlay.scrollTop = 0;
}

export function closeResume() {
  if (!resumeOpen) return;
  resumeOpen = false;
  $("resume-overlay").hidden = true;
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

// ---------- Wiring (called once) ----------
export function initUi() {
  const { links } = profile;
  $("link-github").href = links.github;
  $("link-hf").href = links.huggingface;
  $("link-linkedin").href = links.linkedin;
  $("link-email").href = `mailto:${profile.email}`;
  $("link-pdf").href = resumePdf;

  // Any element with data-open-resume (top bar, dialogue buttons) opens the panel.
  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open-resume]");
    if (opener) {
      e.preventDefault();
      openResume(opener.dataset.openResume || "top");
      return;
    }
    if (e.target.closest("[data-close-resume]")) closeResume();
  });

  $("close").addEventListener("click", (e) => {
    e.stopPropagation();
    closeDialogue();
  });
  // Clicking the box while text is typing shows it all at once.
  $("textbox").addEventListener("click", (e) => {
    if (finishTyping && !e.target.closest("a, button")) finishTyping();
  });

  $("resume-close").addEventListener("click", closeResume);
  $("resume-overlay").addEventListener("click", (e) => {
    if (e.target.id === "resume-overlay") closeResume();
  });

  // In-panel table of contents: scroll inside the overlay instead of changing the URL hash.
  $("resume-content").addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#resume-"]');
    if (!a) return;
    e.preventDefault();
    document.getElementById(a.getAttribute("href").slice(1))?.scrollIntoView({ behavior: "smooth" });
  });

  addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (resumeOpen) closeResume();
      else closeDialogue();
      return;
    }
    if (dialogueOpen && (e.key === "Enter" || e.key === " ")) {
      if (e.target.closest && e.target.closest("a, button") && e.target.id !== "close") return;
      e.preventDefault();
      if (finishTyping) finishTyping();
      else closeDialogue();
      return;
    }
    if ((e.key === "r" || e.key === "R") && !resumeOpen && !e.ctrlKey && !e.metaKey && !e.altKey) {
      openResume("top");
    }
  });
}

export function fadeHelpLater() {
  const help = $("help");
  let faded = false;
  const fade = () => {
    if (faded) return;
    faded = true;
    setTimeout(() => help.classList.add("faded"), 6000);
  };
  addEventListener("keydown", fade, { once: true });
  addEventListener("pointerdown", fade, { once: true });
}
