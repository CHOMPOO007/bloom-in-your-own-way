// ============================================
// ใส่ลิงก์ Google Apps Script (ที่ลงท้ายด้วย /exec) ตรงบรรทัดด้านล่างนี้:
// ============================================
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycby6cAvACZx8-2DQ_K0TdUauWEw38VcmN57ZTnTGqDjff8GhwREU8tWl5Dx_3Z9NHsLp/exec";

const progressBar = document.getElementById("progressBar");
const catEmoji = document.getElementById("catEmoji");
const percentText = document.getElementById("percentText");
const topButton = document.getElementById("topButton");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const pageViews = document.querySelectorAll(".page-view");
const navLinks = document.querySelectorAll("[data-page]");
const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");

// 1. ระบบสลับหน้าแท็บ
function showPage(pageName) {
  const targetView = document.querySelector(`.page-view[data-view="${pageName}"]`);
  if (!targetView) return;

  pageViews.forEach(view => view.classList.remove("active"));
  targetView.classList.add("active");

  navLinks.forEach(link => {
    link.classList.toggle("active", link.dataset.page === pageName);
  });

  if (primaryNav && menuToggle) {
    primaryNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
  history.replaceState(null, "", `#${pageName}`);

  requestAnimationFrame(() => {
    triggerReveal();
    updateOnScroll();
  });
}

navLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    showPage(link.dataset.page);
  });
});

document.querySelectorAll("[data-go]").forEach(btn => {
  btn.addEventListener("click", () => {
    showPage(btn.dataset.go);
  });
});

function loadInitialPage() {
  const hash = window.location.hash.replace("#", "");
  if (hash && document.querySelector(`.page-view[data-view="${hash}"]`)) {
    showPage(hash);
  } else {
    showPage("home");
  }
}
window.addEventListener("hashchange", loadInitialPage);

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

if (topButton) {
  topButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// 2. แถบน้องแมว + Parallax
let scrollTicking = false;

function updateOnScroll() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const percent = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
  const roundedPercent = Math.min(100, Math.max(0, Math.round(percent)));
  const clampedCatLeft = Math.min(97, Math.max(3, roundedPercent));

  if (progressBar) progressBar.style.width = `${roundedPercent}%`;
  if (percentText) percentText.innerText = `${roundedPercent}%`;
  if (catEmoji) catEmoji.style.left = `${clampedCatLeft}%`;
  if (topButton) topButton.classList.toggle("visible", scrollTop > 350);

  if (!reduceMotion) {
    const activeView = document.querySelector(".page-view.active");
    if (activeView) {
      activeView.querySelectorAll("[data-parallax]").forEach(element => {
        const speed = Number(element.dataset.parallax) || 0.08;
        const parentSection = element.closest(".scene");
        const sectionTop = parentSection ? parentSection.offsetTop : 0;
        const relativeScroll = scrollTop - sectionTop;
        const yOffset = -(relativeScroll * speed);
        element.style.transform = `translate3d(0, ${yOffset}px, 0)`;
      });
    }
  }

  scrollTicking = false;
}

window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    requestAnimationFrame(updateOnScroll);
    scrollTicking = true;
  }
}, { passive: true });
window.addEventListener("resize", updateOnScroll);

// 3. Scroll Reveal
function triggerReveal() {
  const activeView = document.querySelector(".page-view.active");
  if (!activeView) return;

  const elements = activeView.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach(el => observer.observe(el));
  } else {
    elements.forEach(el => el.classList.add("is-visible"));
  }
}

// 4. สมุดภาพ 3D
const bookModal = document.getElementById("comicModal");
const openBtn1 = document.getElementById("openDirectBookBtn");
const openBtn2 = document.getElementById("openDirectBookBtnText");
const closeBookBtn = document.getElementById("closeModalBtn");

function openDirect3DBook() {
  if (!bookModal) return;
  bookModal.classList.add("active");
  setTimeout(() => {
    bookModal.classList.add("opened");
  }, 250);
}

function close3DBook() {
  if (!bookModal) return;
  bookModal.classList.remove("opened");
  setTimeout(() => {
    bookModal.classList.remove("active");
  }, 450);
}

if (openBtn1) openBtn1.addEventListener("click", openDirect3DBook);
if (openBtn2) openBtn2.addEventListener("click", openDirect3DBook);
if (closeBookBtn) closeBookBtn.addEventListener("click", close3DBook);
if (bookModal) {
  bookModal.addEventListener("click", (e) => {
    if (e.target === bookModal) close3DBook();
  });
}

// 5. ดูภาพขยายใหญ่
const lightboxModal = document.getElementById("imageLightboxModal");
const lightboxImg = document.getElementById("lightboxImg");
const closeLightboxBtn = document.getElementById("closeLightboxBtn");
const zoomableImgs = document.querySelectorAll(".zoomable-img");

zoomableImgs.forEach(img => {
  img.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!lightboxModal || !lightboxImg) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt || "ภาพขยายใหญ่";
    lightboxModal.classList.add("active");
  });
});

function closeLightbox() {
  if (!lightboxModal) return;
  lightboxModal.classList.remove("active");
}

if (closeLightboxBtn) closeLightboxBtn.addEventListener("click", closeLightbox);
if (lightboxModal) {
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });
}

// 6. แบ่งปันความรู้สึก & การ์ดฮีลใจ
const feelingOptions = document.querySelectorAll(".emoji-card");
const feelingSubmit = document.getElementById("feelingSubmit");
const comfortCard = document.getElementById("comfortCard");
const comfortBadge = document.getElementById("comfortBadge");
const comfortIcon = document.getElementById("comfortIcon");
const comfortTitle = document.getElementById("comfortTitle");
const comfortMessage = document.getElementById("comfortMessage");
const resetFeeling = document.getElementById("resetFeeling");

let selectedFeeling = null;

const healingCardsData = {
  happy: { badge: "☀️ การ์ดเติมพลังความสุข", icon: "🌻", title: "ดีใจที่เธอยิ้มได้นะ", message: "ขอให้วันนี้มีแต่เรื่องดี ๆ และจำไว้ว่าเธอเก่งในแบบของตัวเองเสมอ" },
  calm: { badge: "🌿 การ์ดความสบายใจ", icon: "🍃", title: "พักผ่อนให้สบายใจนะ", message: "ค่อย ๆ ก้าวไปทีละนิด ภูมิใจในทุกสิ่งที่เธอทำวันนี้ได้เลย" },
  okay: { badge: "🌷 การ์ดกำลังใจ", icon: "🌷", title: "เป็นตัวเองก็เก่งมากแล้ว", message: "ไม่ต้องเหมือนใคร แค่ใช้ชีวิตในแบบของเธอ เธอก็มีคุณค่าเสมอ" },
  tired: { badge: "☁️ การ์ดพักผ่อนหัวใจ", icon: "🧸", title: "เหนื่อยก็พักก่อนนะ", message: "เธอพยายามมามากแล้ว พักให้หายเหนื่อยก่อน แล้วค่อยเดินต่อเมื่อพร้อม" },
  sad: { badge: "🌈 การ์ดกอดปลอบใจ", icon: "🤍", title: "ไม่เป็นไรนะ เราเป็นกำลังใจให้", message: "วันนี้เศร้าได้ ไม่ต้องฝืนยิ้ม เดี๋ยวทุกอย่างจะค่อย ๆ ดีขึ้นนะ" },
  worried: { badge: "🫧 การ์ดคลายกังวล", icon: "✨", title: "หายใจลึก ๆ นะ", message: "ค่อย ๆ แก้ไปทีละเรื่อง เธอเก่งและจะผ่านมันไปได้แน่นอน" }
};

feelingOptions.forEach(option => {
  option.addEventListener("click", () => {
    selectedFeeling = option.dataset.feeling;
    feelingOptions.forEach(item => {
      item.classList.remove("selected");
      item.setAttribute("aria-pressed", "false");
    });
    option.classList.add("selected");
    option.setAttribute("aria-pressed", "true");
    if (feelingSubmit) feelingSubmit.disabled = false;
    if (comfortCard) comfortCard.hidden = true;
  });
});

if (feelingSubmit) {
  feelingSubmit.addEventListener("click", () => {
    if (!selectedFeeling) return;
    const card = healingCardsData[selectedFeeling];
    if (!card) return;

    comfortBadge.textContent = card.badge;
    comfortIcon.textContent = card.icon;
    comfortTitle.textContent = card.title;
    comfortMessage.textContent = card.message;
    comfortCard.hidden = false;
    comfortCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

if (resetFeeling) {
  resetFeeling.addEventListener("click", () => {
    selectedFeeling = null;
    feelingOptions.forEach(item => {
      item.classList.remove("selected");
      item.setAttribute("aria-pressed", "false");
    });
    if (feelingSubmit) feelingSubmit.disabled = true;
    if (comfortCard) comfortCard.hidden = true;
  });
}

// 7. ระบบแชตบอตเพื่อนรับฟัง + บันทึกลง Google Sheets
const chatFlow = [
  { key: "age", question: "สวัสดีเราคือพริม 🌱 ก่อนเริ่มคุยกัน เธออยู่ในช่วงวัยไหนเหรอ?", options: ["ต่ำกว่า 18 ปี", "18–25 ปี", "26–40 ปี", "41 ปีขึ้นไป", "ไม่ระบุ"] },
  { key: "gender", question: "ให้พริมเข้าใจมุมมองของเธอในเพศไหนดี?", options: ["หญิง", "ชาย", "LGBTQ+", "ไม่ระบุ"] },
  { key: "mood", question: "ช่วง 2-3 วันที่ผ่านมา ใจของเธอเป็นยังไงบ้าง?", options: ["สดใส สบายใจดี", "เหนื่อย ๆ ล้า ๆ นิดหน่อย", "เครียด กดดัน นอนไม่หลับ", "ดิ่งมาก รู้สึกสิ้นหวัง"] },
  { key: "support", question: "เวลามีเรื่องไม่สบายใจ เธอมีคนคอยรับฟังไหม?", options: ["มีคนเข้าใจและคุยได้", "มีบ้าง แต่สื่อสารกันยาก", "ไม่มีเลย รู้สึกโดดเดี่ยว"] }
];

let stepIndex = 0;
let userSession = { age: "", gender: "", choices: [] };

function initChatBot() {
  const box = document.getElementById("chat-box");
  if (!box) return;
  stepIndex = 0;
  userSession = { age: "", gender: "", choices: [] };
  box.innerHTML = "";
  document.getElementById("triage-result").classList.add("hidden");
  document.getElementById("chat-input-form").classList.add("hidden");
  renderChatStep();
}

function appendMessage(text, sender) {
  const box = document.getElementById("chat-box");
  const div = document.createElement("div");
  div.className = `msg ${sender}`;
  div.textContent = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function renderChatStep() {
  const choicesDiv = document.getElementById("chat-choices");
  choicesDiv.innerHTML = "";

  if (stepIndex < chatFlow.length) {
    const current = chatFlow[stepIndex];
    appendMessage(current.question, "bot");

    current.options.forEach(opt => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.textContent = opt;
      btn.onclick = () => handleChoice(current.key, opt);
      choicesDiv.appendChild(btn);
    });
  } else {
    appendMessage("มีอะไรอยากพิมพ์ระบายสั้น ๆ เพิ่มไหม? (หรือกดส่งให้พริมได้เลยนะ)", "bot");
    document.getElementById("chat-input-form").classList.remove("hidden");
  }
}

function handleChoice(key, value) {
  appendMessage(value, "user");
  if (key === "age") userSession.age = value;
  else if (key === "gender") userSession.gender = value;
  else userSession.choices.push(value);

  stepIndex++;
  setTimeout(renderChatStep, 250);
}

function showTriageResult(level, replyText) {
  const card = document.getElementById("triage-result");
  const labels = {
    GREEN: "🟢 ระดับสีเขียว: สภาวะอารมณ์สดใส",
    YELLOW: "🟡 ระดับสีเหลือง: เริ่มมีความเหนื่อยล้าสะสม",
    ORANGE: "🟠 ระดับสีส้ม: เครียดระดับสูง แนะนำพูดคุยกับผู้เชี่ยวชาญ",
    RED: "🔴 ระดับสีแดง: ภาวะวิกฤต ต้องการความช่วยเหลือเร่งด่วน"
  };

  let emergencyHtml = "";
  if (level === "ORANGE" || level === "RED") {
    emergencyHtml = `<p style="margin-top:0.5rem;"><strong>ช่องทางช่วยเหลือ (รองรับข้อความ/ภาษามือ):</strong><br>
    • สายด่วนสุขภาพจิต 1323 (แชตผ่าน Facebook: 1323 ปรึกษาปัญหาสุขภาพจิต)<br>
    • บริการถ่ายทอดการสื่อสาร TTRS (วิดีโอคอลล่ามภาษามือ 24 ชม.)</p>`;
  }

  card.className = `triage-card triage-${level}`;
  card.innerHTML = `<strong>${labels[level] || labels.YELLOW}</strong>
    <p style="margin-top:0.5rem;">${replyText}</p>
    ${emergencyHtml}
    <button type="button" class="choice-btn" style="margin-top:0.75rem;" onclick="initChatBot()">เริ่มคุยใหม่อีกครั้ง</button>`;
}

function saveDataToSheet(level) {
  if (!GOOGLE_SHEET_URL || !GOOGLE_SHEET_URL.startsWith("http")) return;
  fetch(GOOGLE_SHEET_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    keepalive: true,
    body: JSON.stringify({
      timestamp: new Date().toLocaleString("th-TH"),
      age: userSession.age,
      gender: userSession.gender,
      choices: userSession.choices.join(" | "),
      level: level
    })
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadInitialPage();
  initChatBot();

  const form = document.getElementById("chat-input-form");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const inputEl = document.getElementById("chat-free-text");
      const freeText = inputEl.value.trim();
      if (freeText) appendMessage(freeText, "user");
      inputEl.value = "";

      document.getElementById("chat-input-form").classList.add("hidden");
      appendMessage("พริมกำลังตั้งใจฟังและเรียบเรียงคำตอบให้เธอนะ...", "bot");

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...userSession, freeText })
        });
        if (!res.ok) throw new Error("API Error");
        const result = await res.json();

        showTriageResult(result.level, result.reply);
        saveDataToSheet(result.level);
      } catch (err) {
        showTriageResult("YELLOW", "พริมรับรู้ความรู้สึกของเธอนะ ลองพักหายใจลึก ๆ แล้วค่อยก้าวต่อไปทีละนิดนะ");
        saveDataToSheet("YELLOW");
      }
    });
  }
});