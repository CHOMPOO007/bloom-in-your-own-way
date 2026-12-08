// ============================================
// ลิงก์ Google Apps Script จริงของคุณ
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
  happy: { badge: "☀️ การ์ดเติมพลังความสุข", icon: "🌻", title: "ดีใจที่เธอยิ้มได้นะ", message: "ขอให้วันนี้มีแต่เรื่องดี ๆ เธอเก่งในแบบของตัวเองเสมอ" },
  calm: { badge: "🌿 การ์ดความสบายใจ", icon: "🍃", title: "พักผ่อนให้สบายใจนะ", message: "ค่อย ๆ ก้าวไปทีละนิด ภูมิใจในตัวเองได้เลย" },
  okay: { badge: "🌷 การ์ดกำลังใจ", icon: "🌷", title: "เป็นตัวเองก็เก่งมากแล้ว", message: "ไม่ต้องเหมือนใคร แค่เป็นตัวเธอเองก็มีคุณค่าเสมอ" },
  tired: { badge: "☁️ การ์ดพักผ่อนหัวใจ", icon: "🧸", title: "เหนื่อยก็พักก่อนนะ", message: "พักให้หายเหนื่อยก่อน แล้วค่อยเดินต่อเมื่อพร้อม" },
  sad: { badge: "🌈 การ์ดกอดปลอบใจ", icon: "🤍", title: "ไม่เป็นไรนะ เราอยู่ข้างเธอ", message: "วันนี้เศร้าได้ ไม่ต้องฝืนยิ้ม เดี๋ยวจะค่อย ๆ ดีขึ้นนะ" },
  worried: { badge: "🫧 การ์ดคลายกังวล", icon: "✨", title: "หายใจลึก ๆ นะ", message: "ค่อย ๆ แก้ไปทีละเรื่อง เธอผ่านมันไปได้แน่นอน" }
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

// 7. ระบบแชตบอตเพื่อนรับฟัง (คำถามสั้น ตรงประเด็น อ่านง่ายสำหรับคนหูหนวก)
const chatFlow = [
  {
    key: "age",
    question: "สวัสดี เราชื่อพริม 🌱 เธออายุเท่าไหร่?",
    options: [
      { label: "ต่ำกว่า 18 ปี", score: 0 },
      { label: "18–25 ปี", score: 0 },
      { label: "26–40 ปี", score: 0 },
      { label: "41 ปีขึ้นไป", score: 0 },
      { label: "ไม่บอก", score: 0 }
    ]
  },
  {
    key: "gender",
    question: "เธอเป็นเพศไหน?",
    options: [
      { label: "หญิง", score: 0 },
      { label: "ชาย", score: 0 },
      { label: "LGBTQ+", score: 0 },
      { label: "ไม่บอก", score: 0 }
    ]
  },
  {
    key: "mood",
    question: "ช่วงนี้เธอรู้สึกยังไง?",
    options: [
      { label: "สบายใจ ดีใจ", score: 0 },
      { label: "เหนื่อย นิดหน่อย", score: 1 },
      { label: "เครียด นอนไม่หลับ", score: 2 },
      { label: "เศร้ามาก ท้อแท้", score: 3 }
    ]
  },
  {
    key: "comm",
    question: "เวลาอยู่กับคนอื่น เธอรู้สึกยังไง?",
    options: [
      { label: "สบายใจ คุยเข้าใจ", score: 0 },
      { label: "เหนื่อย ต้องพยายามเยอะ", score: 1 },
      { label: "เหงา เหมือนอยู่คนเดียว", score: 2 }
    ]
  },
  {
    key: "support",
    question: "เวลาไม่สบายใจ มีคนช่วยไหม?",
    options: [
      { label: "มีคนเข้าใจ", score: 0 },
      { label: "มี แต่ไม่กล้าเล่า", score: 1 },
      { label: "ไม่มี อยู่คนเดียวตลอด", score: 2 }
    ]
  }
];

let stepIndex = 0;
let userSession = { age: "", gender: "", choices: [], totalScore: 0 };

function initChatBot() {
  const box = document.getElementById("chat-box");
  if (!box) return;
  stepIndex = 0;
  userSession = { age: "", gender: "", choices: [], totalScore: 0 };
  box.innerHTML = "";
  const resultCard = document.getElementById("triage-result");
  resultCard.classList.add("hidden");
  resultCard.innerHTML = "";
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
      btn.textContent = opt.label;
      btn.onclick = () => handleChoice(current.key, opt.label, opt.score);
      choicesDiv.appendChild(btn);
    });
  } else {
    appendMessage("อยากพิมพ์บอกอะไรพริมเพิ่มไหม? (ไม่พิมพ์ก็ได้ กดส่งเลย)", "bot");
    document.getElementById("chat-input-form").classList.remove("hidden");
  }
}

function handleChoice(key, label, score) {
  appendMessage(label, "user");
  if (key === "age") userSession.age = label;
  else if (key === "gender") userSession.gender = label;
  else userSession.choices.push(label);

  userSession.totalScore += score;
  stepIndex++;
  setTimeout(renderChatStep, 200);
}

// คำปลอบใจสั้น ๆ อ่านง่าย จบใน 2 บรรทัด
function buildShortEmpatheticResponse(freeText) {
  const text = (freeText || "").toLowerCase();
  const crisisWords = ["ไม่อยากอยู่", "ตาย", "ทำร้ายตัวเอง", "จบชีวิต", "ไม่ไหวแล้ว"];
  const hasCrisis = crisisWords.some(w => text.includes(w));

  let level = "GREEN";
  if (hasCrisis || userSession.totalScore >= 6) {
    level = "RED";
  } else if (userSession.totalScore >= 4) {
    level = "ORANGE";
  } else if (userSession.totalScore >= 2) {
    level = "YELLOW";
  }

  const replies = {
    GREEN: "ดีใจด้วยนะ วันนี้เธออารมณ์ดี 🌱<br>เธอเก่งในแบบของตัวเอง ภูมิใจในตัวเองไว้นะ",
    YELLOW: "วันนี้เธอคงเหนื่อยมากเลย ☁️<br>พักก่อนนะ วาดรูปหรือทำสิ่งที่ชอบ พริมเป็นกำลังใจให้",
    ORANGE: "กอดนะ 🤍 เธอเก่งมากที่อดทนมาได้<br>ไม่ต้องอยู่คนเดียว ทักแชตคุยกับนักจิตวิทยาด้านล่างได้เลย",
    RED: "พริมเป็นห่วงเธอมากนะ 🤍 อย่าอยู่คนเดียว<br>ทักแชตหรือวิดีโอคอลหาล่ามและนักจิตวิทยาตอนนี้เลยนะ"
  };

  return { level, reply: replies[level] };
}

function showTriageResult(level, replyText) {
  const card = document.getElementById("triage-result");
  const labels = {
    GREEN: "🟢 สีเขียว : ใจสบายดี",
    YELLOW: "🟡 สีเหลือง : เริ่มเหนื่อยแล้ว",
    ORANGE: "🟠 สีส้ม : เครียดและเหงามาก",
    RED: "🔴 สีแดง : ไม่ไหวแล้ว ต้องการคนช่วยด่วน"
  };

  const supportHtml = `
    <div class="support-box">
      <strong>📱 ช่องทางขอความช่วยเหลือ (ไม่ต้องใช้เสียง)</strong><br>
      • <strong>แชตคุยกับนักจิตวิทยา (ฟรี):</strong> Facebook <em>1323 ปรึกษาปัญหาสุขภาพจิต</em> หรือ LINE <em>@1323forthai</em><br>
      • <strong>วิดีโอคอลล่ามภาษามือ 24 ชม. (ฟรี):</strong> แอป <em>TTRS Video</em> หรือเว็บ <em>ttrs.or.th</em><br>
      • <strong>สมาคมคนหูหนวกฯ:</strong> ส่ง SMS <em>02-041-8892</em> หรือ Facebook <em>สมาคมคนหูหนวกแห่งประเทศไทย</em>
    </div>`;

  card.className = `triage-card triage-${level}`;
  card.innerHTML = `
    <strong>${labels[level] || labels.YELLOW}</strong>
    <p style="margin-top:0.5rem;">${replyText}</p>
    ${supportHtml}
    <button type="button" class="choice-btn" style="margin-top:0.9rem;" onclick="initChatBot()">เริ่มคุยใหม่</button>
  `;
  card.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function saveDataToSheet(level, freeText) {
  if (!GOOGLE_SHEET_URL || !GOOGLE_SHEET_URL.startsWith("http")) return;
  const fullChoices = freeText
    ? `${userSession.choices.join(" | ")} [พิมพ์เพิ่ม: ${freeText}]`
    : userSession.choices.join(" | ");

  fetch(GOOGLE_SHEET_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    keepalive: true,
    body: JSON.stringify({
      timestamp: new Date().toLocaleString("th-TH"),
      age: userSession.age,
      gender: userSession.gender,
      choices: fullChoices,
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
      appendMessage("พริมกำลังอ่านข้อความของเธอนะ...", "bot");

      const fallback = buildShortEmpatheticResponse(freeText);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...userSession, freeText })
        });
        if (!res.ok) throw new Error("API Error");
        const result = await res.json();

        const finalLevel = result.level || fallback.level;
        const finalReply = result.reply || fallback.reply;
        showTriageResult(finalLevel, finalReply);
        saveDataToSheet(finalLevel, freeText);
      } catch (err) {
        showTriageResult(fallback.level, fallback.reply);
        saveDataToSheet(fallback.level, freeText);
      }
    });
  }
});