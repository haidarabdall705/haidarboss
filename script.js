const translations = {
  ar: {
    docTitle: "حيدر عبدالله محمد | مطور برمجيات ومواقع من السودان",
    langBtn: "English",
    skillsTyping: [
      "مهاراتي: برمجة لغة C++",
      "مهاراتي: تطوير الصفحات بـ HTML",
      "مهاراتي: البرمجة بلغة Python",
      "مهاراتي: تنظيم المشاريع البرمجية"
    ],
    nameTitle: "حيدر عبدالله محمد",
    originBadge: "من السودان",
    bioText: "مبرمج ومطور ويب أعمل بلغات C++ وHTML وPython، أبني مشاريعي وأنظمها في مكتبات مستقلة لكل لغة مع دعم اللغتين العربية والإنجليزية.",
    libsTitle: "مكاتب اللغات البرمجية ورفع المشاريع",
    libsDesc: "كل لغة برمجية لها مكتبتها الخاصة لتنظيم الأدوات وحفظ ورفع المشاريع بوضوح:",
    cppTitle: "مكتبة لغة C++ الخاصة بالمشاريع",
    cppList: [
      "الأساسيات والمنطق البرمجي، الشروط، الحلقات، والدوال",
      "تطبيقات نصية وأنظمة حسابات ومحاكاة العمليات البنكية",
      "مجلد رفع مشاريع C++: حفظ ملفات (.cpp) وتوثيق كل مشروع"
    ],
    htmlTitle: "مكتبة لغة HTML الخاصة بالمشاريع",
    htmlList: [
      "هيكلة الصفحات والنماذج والروابط والقوائم بدقة",
      "تحسين العناوين والبيانات الوصفية للظهور باسم حيدر عبدالله محمد",
      "مجلد رفع مشاريع HTML: حفظ ملفات (.html) وصفحات الويب"
    ],
    pyTitle: "مكتبة لغة Python الخاصة بالمشاريع",
    pyList: [
      "البرمجة الهيكلية والسكربتات ومعالجة البيانات",
      "تنظيم الملفات والتمارين العملية بلغة Python",
      "مجلد رفع مشاريع Python: حفظ ملفات (.py) وحزم المشاريع"
    ],
    uploadLabel: "رفع مشروع",
    uploadBtn: "إضافة إلى المكتبة",
    spokenTitle: "اللغات",
    arLang: "العربية",
    arLevel: "اللغة الأساسية",
    enLang: "الإنجليزية (English)",
    enLevel: "لغة ثانية للتقنية والبرمجة",
    contactTitle: "بيانات التواصل",
    contactDesc: "تواصل مع حيدر عبدالله محمد مباشرة عبر الوسائل التالية:",
    msgLangLabel: "اختر لغة الرسالة:",
    waLabel: "واتساب (WhatsApp)",
    emailLabel: "البريد الإلكتروني",
    footerText: "© 2026 حيدر عبدالله محمد — من السودان"
  },
  en: {
    docTitle: "Haidar Abdallh Mohmmed | Programmer & Web Developer from Sudan",
    langBtn: "العربية",
    skillsTyping: [
      "My Skills: C++ Programming",
      "My Skills: HTML Web Development",
      "My Skills: Python Programming",
      "My Skills: Organizing Code Libraries"
    ],
    nameTitle: "Haidar Abdallh Mohmmed",
    originBadge: "From Sudan",
    bioText: "Programmer and web developer working with C++, HTML, and Python, building and organizing projects in dedicated libraries for each language in Arabic and English.",
    libsTitle: "Programming Language Libraries & Project Uploads",
    libsDesc: "Each programming language has its own dedicated library to organize tools and upload projects clearly:",
    cppTitle: "C++ Project Library",
    cppList: [
      "Fundamentals, logic, conditions, loops, and functions",
      "Console apps, grading systems, and banking simulations",
      "C++ project uploads: store (.cpp) files and project notes"
    ],
    htmlTitle: "HTML Project Library",
    htmlList: [
      "Structuring pages, forms, links, and lists cleanly",
      "Metadata and headings tailored for Haidar Abdallh Mohmmed",
      "HTML project uploads: store (.html) files and web pages"
    ],
    pyTitle: "Python Project Library",
    pyList: [
      "Structured programming, scripts, and data handling",
      "File organization and hands-on Python exercises",
      "Python project uploads: store (.py) files and project bundles"
    ],
    uploadLabel: "Upload Project",
    uploadBtn: "Add to Library",
    spokenTitle: "Languages",
    arLang: "Arabic",
    arLevel: "Primary Language",
    enLang: "English",
    enLevel: "Second Language for Tech & Coding",
    contactTitle: "Contact Details",
    contactDesc: "Contact Haidar Abdallh Mohmmed directly through:",
    msgLangLabel: "Select Message Language:",
    waLabel: "WhatsApp",
    emailLabel: "Email",
    footerText: "© 2026 Haidar Abdallh Mohmmed — From Sudan"
  }
};

const messageTemplates = {
  ar: {
    wa: "مرحباً حيدر عبدالله محمد، أريد التواصل معك.",
    mailSubject: "تواصل مع حيدر عبدالله محمد",
    mailBody: "مرحباً حيدر عبدالله محمد،"
  },
  en: {
    wa: "Hello Haidar Abdallh Mohmmed, I would like to get in touch with you.",
    mailSubject: "Message for Haidar Abdallh Mohmmed",
    mailBody: "Hello Haidar Abdallh Mohmmed,"
  }
};

let currentLang = localStorage.getItem("site_lang") || "ar";
let currentMsgLang = localStorage.getItem("msg_lang") || currentLang;

const themeBtn = document.getElementById("themeBtn");
const langBtn = document.getElementById("langBtn");
const whatsappLink = document.getElementById("whatsappLink");
const emailLink = document.getElementById("emailLink");

let skillIdx = 0;
let charIdx = 0;
let isDeleting = false;
let typingTimer = null;

function updateContactLinks(msgLang) {
  const tpl = messageTemplates[msgLang] || messageTemplates.ar;
  if (whatsappLink) {
    whatsappLink.href = `https://wa.me/21622523717?text=${encodeURIComponent(tpl.wa)}`;
  }
  if (emailLink) {
    emailLink.href = `mailto:w.haidar249@gmail.com?subject=${encodeURIComponent(tpl.mailSubject)}&body=${encodeURIComponent(tpl.mailBody)}`;
  }
}

function applyMessageLanguage(msgLang, save = true) {
  currentMsgLang = msgLang === "en" ? "en" : "ar";
  if (save) {
    localStorage.setItem("msg_lang", currentMsgLang);
  }
  document.querySelectorAll(".msg-lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.msgLang === currentMsgLang);
  });
  updateContactLinks(currentMsgLang);
}

function runTyping() {
  clearTimeout(typingTimer);
  const el = document.getElementById("typingText");
  if (!el) return;

  const list = translations[currentLang].skillsTyping;
  if (skillIdx >= list.length) skillIdx = 0;
  const word = list[skillIdx];

  el.textContent = word.substring(0, charIdx);

  if (!isDeleting && charIdx < word.length) {
    charIdx++;
    typingTimer = setTimeout(runTyping, 95);
  } else if (isDeleting && charIdx > 0) {
    charIdx--;
    typingTimer = setTimeout(runTyping, 50);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) {
      skillIdx = (skillIdx + 1) % list.length;
    }
    typingTimer = setTimeout(runTyping, 800);
  }
}

function updateList(id, items) {
  const ul = document.getElementById(id);
  if (!ul) return;
  ul.innerHTML = items.map(item => `<li>${item}</li>`).join("");
}

function applyLanguage(lang, syncMsgLang = true) {
  const t = translations[lang];
  currentLang = lang;
  localStorage.setItem("site_lang", lang);

  document.title = t.docTitle;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  Object.keys(t).forEach(key => {
    if (key === "docTitle" || key === "skillsTyping") return;
    if (Array.isArray(t[key])) {
      updateList(key, t[key]);
    } else if (key === "uploadLabel") {
      document.querySelectorAll(".upload-label").forEach(label => {
        const langName = label.closest(".upload-box")?.dataset.lang || "";
        label.textContent = `${t.uploadLabel} ${langName}`.trim();
      });
    } else if (key === "uploadBtn") {
      document.querySelectorAll(".upload-btn").forEach(btn => {
        const langName = btn.closest(".upload-box")?.dataset.lang || "";
        btn.textContent = `${t.uploadBtn} (${langName})`;
      });
    } else {
      const el = document.getElementById(key);
      if (el) el.textContent = t[key];
    }
  });

  if (syncMsgLang) {
    applyMessageLanguage(lang, false);
  }

  skillIdx = 0;
  charIdx = 0;
  isDeleting = false;
  runTyping();
}

function applyTheme(dark) {
  document.body.classList.toggle("dark", dark);
  if (themeBtn) {
    themeBtn.textContent = dark ? "☀️" : "🌙";
  }
  localStorage.setItem("site_theme", dark ? "dark" : "light");
}

function loadSavedUploads() {
  document.querySelectorAll(".upload-box").forEach(form => {
    const langName = form.dataset.lang;
    const listEl = form.querySelector(".uploaded-list");
    const saved = JSON.parse(localStorage.getItem(`projects_${langName}`) || "[]");
    listEl.innerHTML = saved.map(name => `<li>${name}</li>`).join("");
  });
}

document.querySelectorAll(".msg-lang-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    applyMessageLanguage(btn.dataset.msgLang, true);
  });
});

document.querySelectorAll(".upload-box").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const langName = form.dataset.lang;
    const input = form.querySelector('input[type="file"]');
    const listEl = form.querySelector(".uploaded-list");
    if (!input || !input.files.length) return;

    const saved = JSON.parse(localStorage.getItem(`projects_${langName}`) || "[]");
    Array.from(input.files).forEach(file => {
      saved.push(file.name);
    });

    localStorage.setItem(`projects_${langName}`, JSON.stringify(saved));
    listEl.innerHTML = saved.map(name => `<li>${name}</li>`).join("");
    input.value = "";
  });
});

if (langBtn) {
  langBtn.addEventListener("click", () => {
    applyLanguage(currentLang === "ar" ? "en" : "ar", true);
  });
}

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    applyTheme(!document.body.classList.contains("dark"));
  });
}

applyTheme(localStorage.getItem("site_theme") === "dark");
applyLanguage(currentLang, false);
applyMessageLanguage(currentMsgLang, false);
loadSavedUploads();
