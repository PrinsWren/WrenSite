/* =========================================================
   wren.be — Markdown Config Loader & Noticeboard Runtime
   All editable text, links, and images live in config.md.
   ========================================================= */

const DEFAULT_CONFIG = {
  site_profile: {
    domain: "wren.be",
    name: "Wren",
    default_language: "auto",
    photo: "",
    photo_position: "left"
  },
  links: {
    blog_en: "https://wren.be/en",
    blog_nl: "https://wren.be/nl",
    youtube: "https://youtube.com/@wren",
    instagram: "https://instagram.com/wren",
    tiktok: "https://tiktok.com/@wren"
  },
  sponsor_info: {
    direct_link: "false",
    giving_url: "",
    iban: "BE00 0000 0000 0000",
    name: "Wren",
    reference: "gift"
  },
  contact_info: {
    direct_link: "false",
    form_url: "",
    email: "Questing@wren.be",
    stamp: "BE"
  },
  blog_cards: {
    language_tag_position: "right",
    blog_en_stamp: "English",
    blog_en_title: "QuestingWren Blog",
    blog_en_desc: "Monthly blog sharing longer updates and my experiences following \"quests\" from above.",
    blog_en_cta: "Read posts →",
    blog_nl_stamp: "Nederlands",
    blog_nl_title: "QuestingWren Blog",
    blog_nl_desc: "Maandelijkse blog met langere updates en mijn ervaringen om \"quests\" van boven te volgen.",
    blog_nl_cta: "Lees berichten →"
  },
  english_text: {
    page_title: "wren.be — Noticeboard",
    role: "Following quests from God\\n(a.k.a. missionary)",
    welcome_kicker: "Welcome!",
    welcome_heading: "Glad you stopped by my corner of the web.",
    welcome_body:
      "Here you can read my English and Dutch blogs, check out my social media, or find out how to get in touch and partner with my work.",
    currently_text: "Currently: Finishing school before going on the next quest",
    category_blog: "Blog",
    category_social: "Social media",
    category_why: "Why",
    category_more: "More",
    social_note_title: "Short videos & updates",
    social_note_body: "On my Instagram, I take you along on the everyday adventure of becoming and being a missionary. The Reels are also reposted on YouTube & TikTok.",
    sponsor_badge: "Support",
    sponsor_title: "Sponsor me",
    sponsor_desc:
      "Interested in supporting my mission work financially or through prayer? Find all the info here.",
    sponsor_cta: "View support info →",
    contact_badge: "Postcard",
    contact_title: "Contact",
    contact_desc:
      "Have a question, want to invite me to share, or just want to say hello? Send me a message.",
    contact_cta: "Get in touch →",
    footer_note: "Thanks for visiting wren.be",
    sponsor_modal_kicker: "Support & Partnership",
    sponsor_modal_title: "Partner with my mission work",
    sponsor_modal_intro:
      "My work is made possible by generous friends, churches, and monthly partners. Thank you for considering standing with me!",
    iban_label: "Bank / IBAN",
    name_label: "Name",
    ref_label: "Reference",
    contact_modal_kicker: "Say Hello",
    contact_modal_title: "Get in touch",
    contact_modal_intro:
      "Feel free to send an email anytime — whether you have questions, want updates, or just want to connect.",
    email_label: "Email",
    verse_default: "3",
    verse_1_tab: "Go",
    verse_1_ref: "Matthew 28:18–20 (ESV)",
    verse_1_text: "And Jesus came and said to them, “All authority in heaven and on earth has been given to me. Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, teaching them to observe all that I have commanded you. And behold, I am with you always, to the end of the age.”",
    verse_2_tab: "Send me",
    verse_2_ref: "Isaiah 6:8 (ESV)",
    verse_2_text: "And I heard the voice of the Lord saying, “Whom shall I send, and who will go for us?” Then I said, “Here I am! Send me.”",
    verse_3_tab: "Sent",
    verse_3_ref: "Romans 10:14–15 (ESV)",
    verse_3_text: "How then will they call on him in whom they have not believed? And how are they to believe in him of whom they have never heard? And how are they to hear without someone preaching? And how are they to preach unless they are sent? As it is written, “How beautiful are the feet of those who preach the good news!”",
    copy_btn: "Copy",
    copied_toast: "Copied to clipboard!",
    close_label: "Close"
  },
  nederlands_text: {
    page_title: "wren.be — Prikbord",
    role: "Quests volgen van God\\n(m.a.w. zendeling)",
    welcome_kicker: "Welkom!",
    welcome_heading: "Fijn dat je even langskomt op mijn plekje online.",
    welcome_body:
      "Hier vind je mijn Nederlandse en Engelse blog, mijn sociale media en alle info om contact op te nemen of mijn werk te steunen.",
    currently_text: "Nu bezig met: School afwerken voor ik op de volgende \"quest\" ga",
    category_blog: "Blog",
    category_social: "Social media",
    category_why: "Waarom",
    category_more: "Meer",
    social_note_title: "Korte video's & updates",
    social_note_body: "Op mijn Instagram neem ik je mee in het dagdagelijkse avontuur van zendeling worden en zijn. De Reels worden ook opnieuw gedeeld op YouTube & TikTok.",
    sponsor_badge: "Steun",
    sponsor_title: "Sponsor mij",
    sponsor_desc:
      "Wil je mijn zendingswerk financieel of in gebed ondersteunen? Hier vind je alle gegevens.",
    sponsor_cta: "Bekijk steuninfo →",
    contact_badge: "Postkaart",
    contact_title: "Contact",
    contact_desc:
      "Heb je een vraag, wil je me uitnodigen om iets te delen, of gewoon even hallo zeggen?",
    contact_cta: "Neem contact op →",
    footer_note: "Bedankt voor je bezoek aan wren.be",
    sponsor_modal_kicker: "Steun & Partnerschap",
    sponsor_modal_title: "Bouw mee aan mijn werk",
    sponsor_modal_intro:
      "Mijn werk wordt mogelijk gemaakt door betrokken vrienden, kerken en vaste gevers. Super dankbaar voor iedereen die meedraagt!",
    iban_label: "Bankrekening / IBAN",
    name_label: "Naam",
    ref_label: "Mededeling",
    contact_modal_kicker: "Hallo zeggen",
    contact_modal_title: "Neem contact op",
    contact_modal_intro:
      "Stuur gerust een mailtje — of je nu een vraag hebt, op de hoogte wilt blijven of gewoon even wilt bijpraten.",
    email_label: "E-mail",
    verse_default: "3",
    verse_1_tab: "Ga heen",
    verse_1_ref: "Mattheüs 28:18–20 (HSV)",
    verse_1_text: "En Jezus kwam naar hen toe, sprak met hen en zei: Mij is gegeven alle macht in hemel en op aarde. Ga dan heen, onderwijs al de volken, hen dopend in de Naam van de Vader en van de Zoon en van de Heilige Geest, hun lerend alles wat Ik u geboden heb, in acht te nemen. En zie, Ik ben met u al de dagen, tot de voleinding van de wereld. Amen.",
    verse_2_tab: "Zend mij",
    verse_2_ref: "Jesaja 6:8 (HSV)",
    verse_2_text: "Daarna hoorde ik de stem van de Heere. Hij zei: Wie zal Ik zenden? Wie zal er voor Ons gaan? Toen zei ik: Zie, hier ben ik, zend mij.",
    verse_3_tab: "Gezonden",
    verse_3_ref: "Romeinen 10:14–15 (HSV)",
    verse_3_text: "Hoe zullen zij dan Hem aanroepen in Wie zij niet geloven? En hoe zullen zij in Hem geloven van Wie zij niet gehoord hebben? En hoe zullen zij horen zonder iemand die predikt? En hoe zullen zij prediken, als zij niet gezonden worden? Zoals geschreven staat: Hoe lieflijk zijn de voeten van hen die vrede verkondigen, van hen die het goede verkondigen!",
    copy_btn: "Kopieer",
    copied_toast: "Gekopieerd!",
    close_label: "Sluiten"
  }
};

/* --- Simple Markdown Config Parser --- */
function parseConfigMarkdown(mdText) {
  const parsed = {};
  let currentSection = null;
  let lastKey = null;

  for (const rawLine of mdText.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith(">") || line.startsWith("<!--")) continue;

    const headingMatch = line.match(/^##\s+(.+)$/);
    if (headingMatch) {
      currentSection = headingMatch[1]
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "_")
        .replace(/^_|_$/g, "");
      if (!parsed[currentSection]) parsed[currentSection] = {};
      lastKey = null;
      continue;
    }

    if (!currentSection || line.startsWith("#")) {
      lastKey = null;
      continue;
    }

    // Support indented continuation lines under the previous field as line breaks
    const isIndentedContinuation =
      lastKey && /^\s{2,}/.test(rawLine) && !/^[-*]\s+/.test(line);
    if (isIndentedContinuation) {
      parsed[currentSection][lastKey] += "\n" + line;
      continue;
    }

    const cleaned = line.replace(/^[-*]\s+/, "");
    const colonIdx = cleaned.indexOf(":");
    if (colonIdx === -1) continue;

    const key = cleaned
      .slice(0, colonIdx)
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_]+/g, "_");
    const value = cleaned.slice(colonIdx + 1).trim();
    if (key) {
      parsed[currentSection][key] = value;
      lastKey = key;
    }
  }

  return parsed;
}

function setFormattedText(el, rawText) {
  const normalized = String(rawText ?? "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/\\n/g, "\n");
  const lines = normalized.split("\n");
  el.textContent = "";
  lines.forEach((line, idx) => {
    if (idx > 0) el.appendChild(document.createElement("br"));
    el.appendChild(document.createTextNode(line));
  });
}

function mergeConfig(base, overrides) {
  const merged = {};
  const sections = new Set([...Object.keys(base), ...Object.keys(overrides)]);
  for (const sec of sections) {
    merged[sec] = { ...(base[sec] || {}), ...(overrides[sec] || {}) };
  }
  return merged;
}

function isTrue(val) {
  return String(val || "").toLowerCase() === "true";
}

function resolveMediaPath(val) {
  if (!val) return "";
  if (/^(https?:|data:|\/|\.\/|media\/)/i.test(val)) return val;
  return "media/" + val;
}

/* --- Runtime State --- */
let config = mergeConfig(DEFAULT_CONFIG, {});
let currentLang = "en";
let activeVerseIndex = null;
const defaultPhotoMarkup = document.getElementById("profile-photo").innerHTML;

function applyProfileAndLinks() {
  const site = config.site_profile;
  const links = config.links;
  const sponsor = config.sponsor_info;
  const contact = config.contact_info;

  if (site.domain) {
    document.getElementById("site-domain").textContent = site.domain;
  }

  document.getElementById("profile-name").textContent = site.name || "Wren";

  // Photo & left/right placement
  const introRow = document.getElementById("intro-row");
  introRow.classList.toggle(
    "intro-row--photo-right",
    String(site.photo_position || "left").toLowerCase() === "right"
  );

  const photoEl = document.getElementById("profile-photo");
  if (site.photo) {
    photoEl.innerHTML = "";
    const img = document.createElement("img");
    img.src = resolveMediaPath(site.photo);
    img.alt = site.name || "Profile photo";
    photoEl.appendChild(img);
  } else {
    photoEl.innerHTML = defaultPhotoMarkup;
  }

  // Blog language tag placement (left or right)
  const blogGrid = document.getElementById("blog-grid");
  if (blogGrid) {
    const tagPos = String((config.blog_cards || {}).language_tag_position || "right").toLowerCase();
    blogGrid.classList.toggle("blog-grid--tag-left", tagPos === "left");
  }

  // External links
  document.getElementById("link-blog-en").href = links.blog_en || "#";
  document.getElementById("link-blog-nl").href = links.blog_nl || "#";
  document.getElementById("link-youtube").href = links.youtube || "#";
  document.getElementById("link-instagram").href = links.instagram || "#";
  document.getElementById("link-tiktok").href = links.tiktok || "#";

  // Sponsor modal details
  const ibanRow = document.getElementById("sponsor-iban-row");
  const nameRow = document.getElementById("sponsor-name-row");
  const refRow = document.getElementById("sponsor-ref-row");
  const infoBox = document.getElementById("sponsor-info-box");
  const sponsorName = sponsor.name || sponsor.organization || "";
  const sponsorRef = sponsor.reference || "";
  document.getElementById("sponsor-iban").textContent = sponsor.iban || "";
  document.getElementById("sponsor-name").textContent = sponsorName;
  document.getElementById("sponsor-ref").textContent = sponsorRef;
  ibanRow.hidden = !sponsor.iban;
  nameRow.hidden = !sponsorName;
  refRow.hidden = !sponsorRef;
  infoBox.hidden = !sponsor.iban && !sponsorName && !sponsorRef;

  // Contact modal & postcard stamp
  document.getElementById("contact-email").textContent = contact.email || "";
  const stampEl = document.getElementById("contact-stamp");
  if (stampEl) {
    stampEl.textContent = contact.stamp || "BE";
  }
}

function getTextDict(lang) {
  const langDict = lang === "nl" ? config.nederlands_text : config.english_text;
  return { ...langDict, ...(config.blog_cards || {}) };
}

function extractVerses(dict) {
  const indices = new Set();
  for (const key of Object.keys(dict)) {
    const match = key.match(/^verse_(\d+)_text$/);
    if (match && dict[key]) indices.add(Number(match[1]));
  }
  const sorted = [...indices].sort((a, b) => a - b);
  if (sorted.length > 0) {
    return sorted.map((n) => ({
      tab: dict[`verse_${n}_tab`] || dict[`verse_${n}_ref`] || `#${n}`,
      ref: dict[`verse_${n}_ref`] || "",
      text: dict[`verse_${n}_text`] || ""
    }));
  }
  if (dict.verse_text) {
    return [{ tab: dict.verse_ref || "1", ref: dict.verse_ref || "", text: dict.verse_text }];
  }
  return [];
}

function renderBibleTabs(dict) {
  const verseCard = document.getElementById("verse-card");
  const tabsEl = document.getElementById("bible-tabs");
  const refEl = document.getElementById("verse-ref");
  const textEl = document.getElementById("verse-text");
  const panelEl = document.getElementById("bible-tabpanel");
  if (!verseCard || !tabsEl || !refEl || !textEl) return;

  const verses = extractVerses(dict);
  if (verses.length === 0) {
    verseCard.hidden = true;
    return;
  }

  verseCard.hidden = false;
  if (activeVerseIndex === null) {
    const defNum = parseInt(dict.verse_default, 10);
    activeVerseIndex = !isNaN(defNum) && defNum >= 1 && defNum <= verses.length ? defNum - 1 : 0;
  }
  if (activeVerseIndex >= verses.length) activeVerseIndex = 0;

  const showVerse = (idx) => {
    activeVerseIndex = idx;
    const v = verses[idx];
    setFormattedText(refEl, v.ref);
    setFormattedText(textEl, v.text);
    tabsEl.querySelectorAll(".bible-tab").forEach((btn, i) => {
      const selected = i === idx;
      btn.classList.toggle("is-active", selected);
      btn.setAttribute("aria-selected", String(selected));
      btn.tabIndex = selected ? 0 : -1;
    });
    if (panelEl) panelEl.setAttribute("aria-labelledby", `bible-tab-${idx}`);
  };

  tabsEl.innerHTML = "";
  tabsEl.hidden = verses.length <= 1;

  verses.forEach((v, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = `bible-tab-${idx}`;
    btn.className = "bible-tab";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-controls", "bible-tabpanel");
    btn.textContent = v.tab;
    btn.addEventListener("click", () => showVerse(idx));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        const next = (idx + 1) % verses.length;
        showVerse(next);
        tabsEl.children[next]?.focus();
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        const prev = (idx - 1 + verses.length) % verses.length;
        showVerse(prev);
        tabsEl.children[prev]?.focus();
      }
    });
    tabsEl.appendChild(btn);
  });

  showVerse(activeVerseIndex);
}

function setLanguage(lang) {
  currentLang = lang === "nl" ? "nl" : "en";
  document.documentElement.lang = currentLang;

  const dict = getTextDict(currentLang);
  if (dict.page_title) {
    document.title = dict.page_title;
  }
  const modalCloseBtn = document.getElementById("modal-close");
  if (modalCloseBtn && dict.close_label) {
    modalCloseBtn.setAttribute("aria-label", dict.close_label);
  }
  document.querySelectorAll("[data-field]").forEach((el) => {
    const key = el.dataset.field;
    if (Object.prototype.hasOwnProperty.call(dict, key)) {
      setFormattedText(el, dict[key]);
    }
  });

  // Hide optional elements if left empty in config.md
  const currentlyPill = document.getElementById("currently-pill");
  if (currentlyPill) {
    currentlyPill.hidden = !dict.currently_text;
  }

  renderBibleTabs(dict);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  try {
    localStorage.setItem("wren_lang", currentLang);
  } catch (_) {}
}

/* --- Modals --- */
const backdrop = document.getElementById("modal-backdrop");
const modalSponsor = document.getElementById("modal-sponsor");
const modalContact = document.getElementById("modal-contact");

function openModal(kind) {
  modalSponsor.hidden = kind !== "sponsor";
  modalContact.hidden = kind !== "contact";
  document
    .getElementById("modal-sheet")
    .setAttribute(
      "aria-labelledby",
      kind === "sponsor" ? "modal-title-sponsor" : "modal-title-contact"
    );
  backdrop.hidden = false;
  document.getElementById("modal-close").focus();
}

function closeModal() {
  backdrop.hidden = true;
}

document.getElementById("btn-sponsor").addEventListener("click", () => {
  const s = config.sponsor_info;
  if (isTrue(s.direct_link) && s.giving_url) {
    window.open(s.giving_url, "_blank", "noopener,noreferrer");
  } else {
    openModal("sponsor");
  }
});

document.getElementById("btn-contact").addEventListener("click", () => {
  const c = config.contact_info;
  if (isTrue(c.direct_link) && c.form_url) {
    window.open(c.form_url, "_blank", "noopener,noreferrer");
  } else {
    openModal("contact");
  }
});

document.getElementById("modal-close").addEventListener("click", closeModal);
backdrop.addEventListener("click", (e) => {
  if (e.target === backdrop) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !backdrop.hidden) closeModal();
});

/* --- Copy Buttons & Toast --- */
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2000);
}

async function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {}
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch (_) {
    return false;
  }
}

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const target = document.getElementById(btn.dataset.copyTarget);
    if (!target) return;
    const text = target.textContent.trim();
    const dict = getTextDict(currentLang);
    const copied = await copyText(text);
    showToast(copied ? (dict.copied_toast || "Copied!") : text);
  });
});

/* --- Language Switcher --- */
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

function detectInitialLanguage() {
  const pref = String(config.site_profile.default_language || "auto").toLowerCase();
  try {
    const saved = localStorage.getItem("wren_lang");
    if (saved === "en" || saved === "nl") return saved;
  } catch (_) {}
  if (pref === "en" || pref === "nl") return pref;
  const navLang = (navigator.language || "en").toLowerCase();
  return navLang.startsWith("nl") ? "nl" : "en";
}

/* --- Load config.md and Render --- */
async function init() {
  try {
    const res = await fetch("./config.md", { cache: "no-cache" });
    if (res.ok) {
      const mdText = await res.text();
      config = mergeConfig(DEFAULT_CONFIG, parseConfigMarkdown(mdText));
    }
  } catch (_) {
    // Falls back cleanly to DEFAULT_CONFIG when opened directly via file://
  } finally {
    applyProfileAndLinks();
    setLanguage(detectInitialLanguage());
    document.body.classList.remove("is-loading");
  }
}

init();
