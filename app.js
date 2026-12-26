const fileInput = document.getElementById("fileInput");
const logoInput = document.getElementById("logoInput");
const importInput = document.getElementById("importInput");
const logoPreview = document.getElementById("logoPreview");
const logoImg = document.getElementById("logoImg");
const removeLogoBtn = document.getElementById("removeLogo");
const itemsEl = document.getElementById("items");
const exportBtn = document.getElementById("exportBtn");
const newBtn = document.getElementById("newBtn");
const addTextSlideBtn = document.getElementById("addTextSlideBtn");
const lupaOverlay = document.getElementById("lupaOverlay");
const lupaImg = document.getElementById("lupaImg");
const lupaClose = document.getElementById("lupaClose");
const lupaViewport = document.getElementById("lupaViewport");
const lupaZoomIn = document.getElementById("lupaZoomIn");
const lupaZoomOut = document.getElementById("lupaZoomOut");
const lupaZoomReset = document.getElementById("lupaZoomReset");
const lupaZoomLabel = document.getElementById("lupaZoomLabel");
const countSlidesEl = document.getElementById("countSlides");
const logoStatusEl = document.getElementById("logoStatus");

const previewStage = document.getElementById("previewStage");
const previewSlide = document.getElementById("previewSlide");
const previewCounter = document.getElementById("previewCounter");
const previewLabel = document.getElementById("previewLabel");
const previewPrev = document.getElementById("previewPrev");
const previewNext = document.getElementById("previewNext");

const items = [];
let logoDataUrl = null;
let previewIndex = 0;

const cfg = {
  title: document.getElementById("presTitle"),
  author: document.getElementById("authorName"),
  institution: document.getElementById("institution"),
  date: document.getElementById("presDate"),
  fontFamily: document.getElementById("fontFamily"),
  textSize: document.getElementById("textSize"),
  background: document.getElementById("background"),
  transition: document.getElementById("transition"),
  transitionSpeed: document.getElementById("transitionSpeed"),
  fragmentEffect: document.getElementById("fragmentEffect"),
  autoAnimate: document.getElementById("autoAnimate"),
  enableZoom: document.getElementById("enableZoom"),
};

const bgThemes = {
  aurora: {
    body: "radial-gradient(1200px 800px at 15% -10%, #16306b 0%, transparent 55%), radial-gradient(1000px 700px at 110% 10%, #4a1d7a 0%, transparent 50%), #070a12",
    text: "#eaf0ff", muted: "#8b95ab",
    card: "rgba(10,16,36,.55)", cardBorder: "rgba(255,255,255,.12)",
    titleGrad: "linear-gradient(90deg,#fff,#bcd2ff,#d6b6ff)",
    progress: "#4f8cff", controls: "#4f8cff"
  },
  midnight: {
    body: "radial-gradient(900px 600px at 50% -10%, #0e2a5c 0%, transparent 60%), linear-gradient(180deg, #040814 0%, #081226 100%)",
    text: "#e6eefc", muted: "#8390aa",
    card: "rgba(8,18,38,.6)", cardBorder: "rgba(120,170,255,.18)",
    titleGrad: "linear-gradient(90deg,#fff,#9fc3ff,#6f9bff)",
    progress: "#6fa8ff", controls: "#6fa8ff"
  },
  nebula: {
    body: "radial-gradient(900px 600px at 20% 0%, #3a0f6b 0%, transparent 55%), radial-gradient(900px 700px at 90% 100%, #6b0f4a 0%, transparent 55%), #0a0614",
    text: "#f3e9ff", muted: "#a894c4",
    card: "rgba(28,12,48,.55)", cardBorder: "rgba(200,140,255,.18)",
    titleGrad: "linear-gradient(90deg,#fff,#e2b8ff,#ff9ad5)",
    progress: "#c77dff", controls: "#c77dff"
  },
  emerald: {
    body: "radial-gradient(900px 600px at 10% 0%, #064e3b 0%, transparent 55%), radial-gradient(800px 600px at 100% 100%, #052e2b 0%, transparent 55%), #04100e",
    text: "#e6fff5", muted: "#7fb8a3",
    card: "rgba(6,30,26,.55)", cardBorder: "rgba(60,220,170,.18)",
    titleGrad: "linear-gradient(90deg,#fff,#8ef0c8,#3ee6a0)",
    progress: "#34d399", controls: "#34d399"
  },
  sunset: {
    body: "linear-gradient(135deg, #2a1024 0%, #4a1a2a 35%, #7a2e2a 70%, #b4532a 100%)",
    text: "#fff1e6", muted: "#d9a58c",
    card: "rgba(40,14,20,.5)", cardBorder: "rgba(255,190,140,.2)",
    titleGrad: "linear-gradient(90deg,#fff,#ffd2a8,#ff9a6b)",
    progress: "#ff9a6b", controls: "#ff9a6b"
  },
  grid: {
    body: "linear-gradient(rgba(120,170,255,.08) 1px, transparent 1px) 0 0/48px 48px, linear-gradient(90deg, rgba(120,170,255,.08) 1px, transparent 1px) 0 0/48px 48px, radial-gradient(900px 600px at 50% 0%, #0d1e3d 0%, transparent 60%), #050912",
    text: "#e6eefc", muted: "#7f8da8",
    card: "rgba(8,14,28,.7)", cardBorder: "rgba(120,170,255,.22)",
    titleGrad: "linear-gradient(90deg,#fff,#9fc3ff,#5f8cff)",
    progress: "#5f8cff", controls: "#5f8cff"
  },
  glass: {
    body: "radial-gradient(1000px 700px at 0% 0%, #1b2748 0%, transparent 55%), radial-gradient(900px 700px at 100% 100%, #2b1a4a 0%, transparent 55%), #0b0f1a",
    text: "#eef2fb", muted: "#93a0ba",
    card: "rgba(255,255,255,.06)", cardBorder: "rgba(255,255,255,.16)",
    titleGrad: "linear-gradient(90deg,#fff,#dbe6ff,#c3d2ff)",
    progress: "#8fb3ff", controls: "#8fb3ff"
  },
  minimal: {
    body: "linear-gradient(180deg, #f7f9fc 0%, #eef2f8 100%)",
    text: "#111827", muted: "#5b6474",
    card: "rgba(255,255,255,.85)", cardBorder: "rgba(17,24,39,.12)",
    titleGrad: "linear-gradient(90deg,#111827,#334155,#1d4ed8)",
    progress: "#1d4ed8", controls: "#1d4ed8"
  },
  neon: {
    body: "radial-gradient(700px 500px at 10% 0%, #063b3b 0%, transparent 55%), radial-gradient(700px 500px at 100% 100%, #3b0640 0%, transparent 55%), #03040a",
    text: "#eafffb", muted: "#7fb8b3",
    card: "rgba(4,10,14,.65)", cardBorder: "rgba(34,211,238,.25)",
    titleGrad: "linear-gradient(90deg,#fff,#7ff7ff,#ff7df0)",
    progress: "#22d3ee", controls: "#22d3ee"
  },
  ocean: {
    body: "radial-gradient(900px 600px at 20% 0%, #0b3d5c 0%, transparent 55%), radial-gradient(900px 700px at 90% 100%, #06263d 0%, transparent 55%), #02101a",
    text: "#e6f7ff", muted: "#7fb3c9",
    card: "rgba(4,24,38,.6)", cardBorder: "rgba(90,200,255,.2)",
    titleGrad: "linear-gradient(90deg,#fff,#9fe0ff,#38bdf8)",
    progress: "#38bdf8", controls: "#38bdf8"
  },
  cyberpunk: {
    body: "radial-gradient(800px 600px at 0% 0%, #3b0764 0%, transparent 55%), radial-gradient(800px 600px at 100% 100%, #083344 0%, transparent 55%), #05020a",
    text: "#ffe6ff", muted: "#b48fc9",
    card: "rgba(12,4,24,.7)", cardBorder: "rgba(255,0,200,.28)",
    titleGrad: "linear-gradient(90deg,#fff,#ff7df0,#22d3ee)",
    progress: "#ff2fd0", controls: "#22d3ee"
  },
  forest: {
    body: "radial-gradient(900px 600px at 10% 0%, #14532d 0%, transparent 55%), radial-gradient(900px 700px at 100% 100%, #052e16 0%, transparent 55%), #04120a",
    text: "#ecfdf3", muted: "#86b89a",
    card: "rgba(6,28,16,.6)", cardBorder: "rgba(80,220,140,.2)",
    titleGrad: "linear-gradient(90deg,#fff,#a7f3c8,#22c55e)",
    progress: "#22c55e", controls: "#22c55e"
  },
  royal: {
    body: "radial-gradient(900px 600px at 50% 0%, #1e3a8a 0%, transparent 55%), linear-gradient(180deg, #060b1f 0%, #0b1433 100%)",
    text: "#eef2ff", muted: "#8f9bc4",
    card: "rgba(12,20,48,.65)", cardBorder: "rgba(250,204,21,.25)",
    titleGrad: "linear-gradient(90deg,#fff,#fde68a,#facc15)",
    progress: "#facc15", controls: "#facc15"
  },
  rose: {
    body: "radial-gradient(900px 600px at 20% 0%, #fbcfe8 0%, transparent 60%), radial-gradient(900px 700px at 100% 100%, #f9a8d4 0%, transparent 55%), #fff1f7",
    text: "#4a1d36", muted: "#9d5c7e",
    card: "rgba(255,255,255,.72)", cardBorder: "rgba(190,24,93,.15)",
    titleGrad: "linear-gradient(90deg,#4a1d36,#be185d,#e11d48)",
    progress: "#e11d48", controls: "#e11d48"
  },
  mono: {
    body: "linear-gradient(180deg, #ffffff 0%, #f1f1f1 100%)",
    text: "#111111", muted: "#5c5c5c",
    card: "rgba(255,255,255,.9)", cardBorder: "rgba(0,0,0,.14)",
    titleGrad: "linear-gradient(90deg,#000,#333,#666)",
    progress: "#111111", controls: "#111111"
  },
  sky: {
    body: "radial-gradient(900px 600px at 30% 0%, #bae6fd 0%, transparent 60%), linear-gradient(180deg, #f0f9ff 0%, #dbeafe 100%)",
    text: "#0c2a44", muted: "#4a6a85",
    card: "rgba(255,255,255,.75)", cardBorder: "rgba(2,132,199,.18)",
    titleGrad: "linear-gradient(90deg,#0c2a44,#0369a1,#0ea5e9)",
    progress: "#0284c7", controls: "#0284c7"
  },
  lava: {
    body: "radial-gradient(800px 600px at 15% 0%, #7f1d1d 0%, transparent 55%), radial-gradient(800px 600px at 100% 100%, #450a0a 0%, transparent 55%), #120404",
    text: "#ffecec", muted: "#c98f8f",
    card: "rgba(30,6,6,.65)", cardBorder: "rgba(255,90,60,.25)",
    titleGrad: "linear-gradient(90deg,#fff,#ffb199,#ff4d2e)",
    progress: "#ff4d2e", controls: "#ff4d2e"
  },
  ice: {
    body: "radial-gradient(900px 600px at 20% 0%, #cffafe 0%, transparent 60%), linear-gradient(180deg, #f8fdff 0%, #e0f2fe 100%)",
    text: "#0b2b3a", muted: "#4b6b7a",
    card: "rgba(255,255,255,.78)", cardBorder: "rgba(14,116,144,.18)",
    titleGrad: "linear-gradient(90deg,#0b2b3a,#0e7490,#22d3ee)",
    progress: "#0891b2", controls: "#0891b2"
  }
};

const sizeMap = {
  small: "16px",
  normal: "20px",
  large: "26px",
  xlarge: "32px"
};

/* ===== Utilidad: dividir texto largo en varias diapositivas ===== */
const MAX_CHARS_PER_SLIDE = 500; // aprox. 8-10 líneas normales
const MAX_LINES_PER_SLIDE = 10;

function splitTextForSlides(caption) {
  const rawLines = caption.split("\n").map((l) => l.trim()).filter((l) => l !== "");
  const totalChars = rawLines.join(" ").length;
  if (rawLines.length <= MAX_LINES_PER_SLIDE && totalChars <= MAX_CHARS_PER_SLIDE) {
    return [{ caption, continuation: 0, totalParts: 1 }];
  }

  const parts = [];
  let current = [];
  let currentChars = 0;

  for (const line of rawLines) {
    const lineLen = line.length;
    if (
      current.length > 0 &&
      (current.length + 1 > MAX_LINES_PER_SLIDE || currentChars + lineLen > MAX_CHARS_PER_SLIDE)
    ) {
      parts.push(current.join("\n"));
      current = [];
      currentChars = 0;
    }
    current.push(line);
    currentChars += lineLen + 1;
  }
  if (current.length) parts.push(current.join("\n"));

  return parts.map((cap, i) => ({
    caption: cap,
    continuation: i,
    totalParts: parts.length
  }));
}

/* ===== Vista previa ===== */
function updatePreview(resetIndex) {
  const total = items.length + 1;
  if (resetIndex) previewIndex = 0;
  if (previewIndex >= total) previewIndex = total - 1;
  if (previewIndex < 0) previewIndex = 0;

  const theme = bgThemes[cfg.background.value] || bgThemes.aurora;
  const font = cfg.fontFamily.value || "Inter";
  const title = cfg.title.value.trim() || "Mi presentación";
  const author = cfg.author.value.trim();
  const institution = cfg.institution.value.trim();
  const date = cfg.date.value.trim();
  const fragmentEffect = cfg.fragmentEffect.value;
  const textSize = sizeMap[cfg.textSize.value] || "20px";

  previewStage.style.background = theme.body;
  previewStage.style.color = theme.text;
  previewSlide.style.fontFamily = "'" + font + "', Inter, system-ui, sans-serif";

  const isCover = previewIndex === 0;
  previewCounter.textContent = isCover ? "Portada" : "Diapositiva " + previewIndex + " / " + items.length;
  previewLabel.textContent = isCover ? "Portada" : "Diapositiva " + previewIndex;
  previewPrev.disabled = previewIndex === 0;
  previewNext.disabled = previewIndex >= total - 1;

  let inner = "";
  if (isCover) {
    const logoHtml = logoDataUrl
      ? '<img src="' + logoDataUrl + '" alt="Logo" class="pv-logo-cover" />'
      : "";
    inner = `
      <div class="pv-cover-card" style="background:${theme.card};border:1px solid ${theme.cardBorder};">
        ${logoHtml}
        <div class="pv-kicker" style="color:${theme.progress};">PRESENTACIÓN</div>
        <h1 class="pv-title" style="background:${theme.titleGrad};-webkit-background-clip:text;background-clip:text;color:transparent;">${escapeHtml(title)}</h1>
        ${author ? '<h3 class="pv-author" style="color:' + theme.text + ';">' + escapeHtml(author) + '</h3>' : ""}
        ${institution ? '<p class="pv-meta" style="color:' + theme.muted + ';">' + escapeHtml(institution) + '</p>' : ""}
        ${date ? '<p class="pv-meta" style="color:' + theme.muted + ';">' + escapeHtml(date) + '</p>' : ""}
      </div>`;
  } else {
    const item = items[previewIndex - 1];
    if (item.kind === "text") {
      const parts = splitTextForSlides(item.caption || "");
      const part = parts[0];
      const lines = part.caption.split("\n").filter((l) => l.trim() !== "");
      const bodyHtml = lines
        .map((line) => {
          const content = escapeHtml(line);
          if (fragmentEffect === "none") return "<p>" + content + "</p>";
          return '<p class="' + fragmentEffect + '">' + content + "</p>";
        })
        .join("");
      inner = `
        <div class="pv-cover-card" style="background:${theme.card};border:1px solid ${theme.cardBorder};">
          ${item.title ? '<h2 style="margin:0 0 10px;color:' + theme.text + ';font-size:22px;">' + escapeHtml(item.title) + '</h2>' : ""}
          <div class="pv-caption" style="font-size:${textSize};color:${theme.text};">${bodyHtml}</div>
          ${parts.length > 1 ? '<div style="margin-top:10px;font-size:11px;color:' + theme.muted + ';">Este texto se dividirá automáticamente en ' + parts.length + ' diapositivas.</div>' : ""}
        </div>`;
    } else {
      const lines = item.caption.split("\n").filter((l) => l.trim() !== "");
      const captionHtml = lines
        .map((line) => {
          const content = escapeHtml(line);
          if (fragmentEffect === "none") return "<p>" + content + "</p>";
          return '<p class="' + fragmentEffect + '">' + content + "</p>";
        })
        .join("");
      inner = `
        <div class="pv-frame" style="background:${theme.card};border:1px solid ${theme.cardBorder};">
          <img src="${item.dataUrl}" alt="" style="max-height: 46%;" />
          <div class="pv-caption" style="font-size:${textSize};color:${theme.text};">${captionHtml}</div>
        </div>`;
    }
  }

  previewSlide.innerHTML = inner;
  previewSlide.classList.add("fade-in");
  requestAnimationFrame(() => previewSlide.classList.remove("fade-in"));
}

function updatePreviewControls() {
  const total = items.length + 1;
  previewCounter.textContent = previewIndex === 0
    ? "Portada"
    : "Diapositiva " + previewIndex + " / " + items.length;
  previewLabel.textContent = previewIndex === 0 ? "Portada" : "Diapositiva " + previewIndex;
  previewPrev.disabled = previewIndex === 0;
  previewNext.disabled = previewIndex >= total - 1;
}

previewPrev.addEventListener("click", () => {
  if (previewIndex > 0) { previewIndex--; updatePreview(false); }
});
previewNext.addEventListener("click", () => {
  const total = items.length + 1;
  if (previewIndex < total - 1) { previewIndex++; updatePreview(false); }
});

/* ===== Lupa ===== */
const MIN_ZOOM = 1;
const MAX_ZOOM = 5;
const ZOOM_STEP = 0.25;
let zoomScale = 1, panX = 0, panY = 0;
let dragging = false, dragStartX = 0, dragStartY = 0, dragOriginX = 0, dragOriginY = 0;

function applyLupaTransformWithBase() {
  const base = parseFloat(lupaImg.dataset.baseScale || "1");
  const totalScale = base * zoomScale;
  lupaImg.style.transform =
    "translate3d(calc(-50% + " + panX + "px), calc(-50% + " + panY + "px), 0) scale(" + totalScale + ")";
  lupaZoomLabel.textContent = Math.round(zoomScale * 100) + "%";
  lupaViewport.style.cursor = zoomScale > 1 ? (dragging ? "grabbing" : "grab") : "default";
}

function fitLupaImageToViewport() {
  if (!lupaImg.naturalWidth || !lupaImg.naturalHeight) return;
  const vw = lupaViewport.clientWidth;
  const vh = lupaViewport.clientHeight;
  const nw = lupaImg.naturalWidth;
  const nh = lupaImg.naturalHeight;
  const fitScale = Math.min(vw / nw, vh / nh);
  lupaImg.style.width = nw + "px";
  lupaImg.style.height = nh + "px";
  lupaImg.style.position = "absolute";
  lupaImg.style.top = "50%";
  lupaImg.style.left = "50%";
  lupaImg.dataset.baseScale = String(fitScale);
  applyLupaTransformWithBase();
}

function setZoom(next) {
  const clamped = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, next));
  if (clamped === zoomScale) return;
  zoomScale = clamped;
  if (zoomScale === 1) { panX = 0; panY = 0; }
  applyLupaTransformWithBase();
}

function openLupa(dataUrl) {
  zoomScale = 1; panX = 0; panY = 0; dragging = false;
  lupaImg.onload = () => {
    fitLupaImageToViewport();
    applyLupaTransformWithBase();
  };
  lupaImg.src = dataUrl;
  lupaOverlay.hidden = false;
}

function closeLupa() {
  lupaOverlay.hidden = true;
  dragging = false;
  lupaImg.onload = null;
  lupaImg.src = "";
}

lupaZoomIn.addEventListener("click", () => setZoom(zoomScale + ZOOM_STEP));
lupaZoomOut.addEventListener("click", () => setZoom(zoomScale - ZOOM_STEP));
lupaZoomReset.addEventListener("click", () => { zoomScale = 1; panX = 0; panY = 0; applyLupaTransformWithBase(); });
lupaViewport.addEventListener("wheel", (e) => {
  e.preventDefault();
  const delta = e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP;
  setZoom(zoomScale + delta);
}, { passive: false });
lupaViewport.addEventListener("dblclick", () => {
  if (zoomScale > 1) { zoomScale = 1; panX = 0; panY = 0; }
  else { zoomScale = 2; }
  applyLupaTransformWithBase();
});
lupaViewport.addEventListener("mousedown", (e) => {
  if (zoomScale <= 1) return;
  dragging = true;
  dragStartX = e.clientX; dragStartY = e.clientY;
  dragOriginX = panX; dragOriginY = panY;
  lupaViewport.classList.add("dragging");
  applyLupaTransformWithBase();
});
window.addEventListener("mousemove", (e) => {
  if (!dragging) return;
  panX = dragOriginX + (e.clientX - dragStartX);
  panY = dragOriginY + (e.clientY - dragStartY);
  applyLupaTransformWithBase();
});
window.addEventListener("mouseup", () => {
  if (!dragging) return;
  dragging = false;
  lupaViewport.classList.remove("dragging");
  applyLupaTransformWithBase();
});
window.addEventListener("keydown", (e) => {
  if (lupaOverlay.hidden) return;
  if (e.key === "Escape") closeLupa();
  else if (e.key === "+" || e.key === "=") setZoom(zoomScale + ZOOM_STEP);
  else if (e.key === "-" || e.key === "_") setZoom(zoomScale - ZOOM_STEP);
  else if (e.key === "0") { zoomScale = 1; panX = 0; panY = 0; applyLupaTransformWithBase(); }
});
window.addEventListener("resize", () => {
  if (!lupaOverlay.hidden && lupaImg.naturalWidth) {
    fitLupaImageToViewport();
    applyLupaTransformWithBase();
  }
});
lupaClose.addEventListener("click", closeLupa);
lupaOverlay.addEventListener("click", (e) => {
  if (e.target === lupaOverlay) closeLupa();
});

/* ===== Configuración reactiva ===== */
[cfg.title, cfg.author, cfg.institution, cfg.date, cfg.fontFamily, cfg.textSize, cfg.background, cfg.fragmentEffect].forEach((el) => {
  if (!el) return;
  el.addEventListener("input", () => updatePreview(false));
  el.addEventListener("change", () => updatePreview(false));
});

/* ===== Subida de imágenes ===== */
fileInput.addEventListener("change", (e) => {
  const files = [...e.target.files];
  if (!files.length) return;
  let pending = files.length;
  files.forEach((file) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      items.push({ kind: "image", dataUrl: ev.target.result, caption: "", title: "", notes: "" });
      pending--;
      if (pending === 0) { render(); updatePreview(true); }
    };
    reader.onerror = () => {
      pending--;
      if (pending === 0) { render(); updatePreview(true); }
    };
    reader.readAsDataURL(file);
  });
  fileInput.value = "";
});

/* ===== Nueva diapositiva de texto ===== */
addTextSlideBtn.addEventListener("click", () => {
  items.push({ kind: "text", dataUrl: "", caption: "", title: "", notes: "" });
  render();
  previewIndex = items.length;
  updatePreview(false);
});

logoInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    logoDataUrl = ev.target.result;
    logoImg.src = logoDataUrl;
    logoPreview.hidden = false;
    updateCounters();
    updatePreview(false);
  };
  reader.readAsDataURL(file);
  logoInput.value = "";
});

removeLogoBtn.addEventListener("click", () => {
  logoDataUrl = null;
  logoImg.src = "";
  logoPreview.hidden = true;
  updateCounters();
  updatePreview(false);
});

importInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const text = ev.target.result;
      const match = text.match(/<script[^>]*id=["']presentacion-data["'][^>]*>([\s\S]*?)<\/script>/i);
      if (!match) {
        alert("Este archivo HTML no contiene datos de edición. Solo se puede visualizar.");
        return;
      }
      const data = JSON.parse(match[1]);
      if (!Array.isArray(data.items)) {
        alert("El archivo no tiene un formato de datos válido.");
        return;
      }
      items.length = 0;
      data.items.forEach((it) => {
        const kind = it.kind === "text" || (!it.dataUrl && it.title) ? "text" : "image";
        items.push({
          kind,
          dataUrl: it.dataUrl || "",
          caption: it.caption || "",
          title: it.title || "",
          notes: it.notes || ""
        });
      });

      logoDataUrl = data.logo || null;
      if (logoDataUrl) {
        logoImg.src = logoDataUrl;
        logoPreview.hidden = false;
      } else {
        logoImg.src = "";
        logoPreview.hidden = true;
      }

      const c = data.config || {};
      cfg.title.value = c.title || "";
      cfg.author.value = c.author || "";
      cfg.institution.value = c.institution || "";
      cfg.date.value = c.date || "";
      cfg.fontFamily.value = c.fontFamily || "Inter";
      cfg.textSize.value = c.textSize || "normal";
      cfg.background.value = c.background || "aurora";
      cfg.transition.value = c.transition || "slide";
      cfg.transitionSpeed.value = c.transitionSpeed || "default";
      cfg.fragmentEffect.value = c.fragmentEffect || "none";
      cfg.autoAnimate.checked = !!c.autoAnimate;
      cfg.enableZoom.checked = c.enableZoom !== false;

      render();
      updatePreview(true);
    } catch (err) {
      alert("No se pudo leer el archivo de presentación: " + err.message);
    }
  };
  reader.readAsText(file);
  importInput.value = "";
});

newBtn.addEventListener("click", () => {
  if (items.length > 0 && !confirm("¿Limpiar todas las diapositivas y configuración?")) return;
  items.length = 0;
  logoDataUrl = null;
  logoImg.src = "";
  logoPreview.hidden = true;
  cfg.title.value = "";
  cfg.author.value = "";
  cfg.institution.value = "";
  cfg.date.value = "";
  cfg.fontFamily.value = "Inter";
  cfg.textSize.value = "normal";
  cfg.background.value = "aurora";
  cfg.transition.value = "slide";
  cfg.transitionSpeed.value = "default";
  cfg.fragmentEffect.value = "none";
  cfg.autoAnimate.checked = false;
  cfg.enableZoom.checked = true;
  render();
  previewIndex = 0;
  updatePreview(true);
});

function updateCounters() {
  if (countSlidesEl) countSlidesEl.textContent = String(items.length);
  if (logoStatusEl) logoStatusEl.textContent = logoDataUrl ? "Sí" : "No";
}

/* ===== Render de tarjetas con drag & drop ===== */
let dragFromIndex = null;

function render() {
  itemsEl.innerHTML = "";
  items.forEach((item, index) => {
    const el = document.createElement("div");
    el.className = "item" + (item.kind === "text" ? " item-text" : "");
    el.draggable = true;
    el.dataset.index = index;

    if (item.kind === "text") {
      el.innerHTML = `
        <div class="drag-handle" title="Arrastrar para reordenar">⋮⋮</div>
        <div class="item-fields">
          <input type="text" class="slide-title" placeholder="Título de la diapositiva (opcional)" />
          <textarea class="slide-caption" placeholder="Escribe enunciados, párrafos o listas..."></textarea>
          <textarea class="slide-notes" placeholder="Notas del orador (opcional, se ven con S en la presentación)"></textarea>
        </div>
        <div class="item-actions">
          <button class="move-up" title="Subir">↑</button>
          <button class="move-down" title="Bajar">↓</button>
          <button class="remove" data-index="${index}">Eliminar</button>
        </div>
      `;
      const titleInput = el.querySelector(".slide-title");
      const captionArea = el.querySelector(".slide-caption");
      const notesArea = el.querySelector(".slide-notes");
      titleInput.value = item.title;
      captionArea.value = item.caption;
      notesArea.value = item.notes;
      titleInput.addEventListener("input", (e) => { items[index].title = e.target.value; updatePreview(false); });
      captionArea.addEventListener("input", (e) => { items[index].caption = e.target.value; updatePreview(false); });
      notesArea.addEventListener("input", (e) => { items[index].notes = e.target.value; });
    } else {
      el.innerHTML = `
        <div class="drag-handle" title="Arrastrar para reordenar">⋮⋮</div>
        <img src="${item.dataUrl}" alt="Imagen ${index + 1}" />
        <div class="item-fields">
          <textarea class="slide-caption" placeholder="Escribe el reporte de esta imagen..."></textarea>
          <textarea class="slide-notes" placeholder="Notas del orador (opcional)"></textarea>
        </div>
        <div class="item-actions">
          <button class="move-up" title="Subir">↑</button>
          <button class="move-down" title="Bajar">↓</button>
          <button class="remove" data-index="${index}">Eliminar</button>
        </div>
      `;
      const captionArea = el.querySelector(".slide-caption");
      const notesArea = el.querySelector(".slide-notes");
      captionArea.value = item.caption;
      notesArea.value = item.notes;
      captionArea.addEventListener("input", (e) => { items[index].caption = e.target.value; updatePreview(false); });
      notesArea.addEventListener("input", (e) => { items[index].notes = e.target.value; });
      el.querySelector("img").addEventListener("click", () => openLupa(item.dataUrl));
    }

    el.querySelector(".remove").addEventListener("click", () => {
      items.splice(index, 1);
      render();
      updatePreview(true);
    });
    el.querySelector(".move-up").addEventListener("click", () => {
      if (index === 0) return;
      [items[index - 1], items[index]] = [items[index], items[index - 1]];
      render();
      updatePreview(false);
    });
    el.querySelector(".move-down").addEventListener("click", () => {
      if (index === items.length - 1) return;
      [items[index + 1], items[index]] = [items[index], items[index + 1]];
      render();
      updatePreview(false);
    });

    el.addEventListener("dragstart", (e) => {
      dragFromIndex = index;
      el.classList.add("dragging");
      e.dataTransfer.effectAllowed = "move";
    });
    el.addEventListener("dragend", () => {
      el.classList.remove("dragging");
      dragFromIndex = null;
      document.querySelectorAll(".item.drag-over").forEach((n) => n.classList.remove("drag-over"));
    });
    el.addEventListener("dragover", (e) => {
      e.preventDefault();
      if (dragFromIndex === null || dragFromIndex === index) return;
      el.classList.add("drag-over");
    });
    el.addEventListener("dragleave", () => el.classList.remove("drag-over"));
    el.addEventListener("drop", (e) => {
      e.preventDefault();
      el.classList.remove("drag-over");
      if (dragFromIndex === null || dragFromIndex === index) return;
      const [moved] = items.splice(dragFromIndex, 1);
      items.splice(index, 0, moved);
      render();
      updatePreview(false);
    });

    itemsEl.appendChild(el);
  });

  exportBtn.disabled = items.length === 0;
  updateCounters();
  updatePreviewControls();
}

exportBtn.addEventListener("click", exportPresentation);

function exportPresentation() {
  const title = cfg.title.value.trim() || "Presentación";
  const author = cfg.author.value.trim();
  const institution = cfg.institution.value.trim();
  const date = cfg.date.value.trim();
  const fontFamily = cfg.fontFamily.value || "Inter";
  const textSize = cfg.textSize.value || "normal";
  const background = cfg.background.value || "aurora";
  const fragmentEffect = cfg.fragmentEffect.value;
  const useAutoAnimate = cfg.autoAnimate.checked;
  const transition = cfg.transition.value;
  const transitionSpeed = cfg.transitionSpeed.value;
  const useZoom = cfg.enableZoom.checked;

  const captionFontSize = sizeMap[textSize] || "20px";

  const fontQuery = fontFamily.replace(/ /g, "+");
  const fontUrl = "https://fonts.googleapis.com/css2?family=" + fontQuery + ":wght@400;600;700&family=Inter:wght@400;600;800&display=swap";

  const logoCoverHtml = logoDataUrl
    ? '<img src="' + logoDataUrl + '" alt="Logo" class="logo-cover" />'
    : "";

  const cover = `
    <section class="cover-slide">
      <div class="cover-card">
        ${logoCoverHtml}
        <div class="cover-kicker">PRESENTACIÓN</div>
        <h1 class="cover-title">${escapeHtml(title)}</h1>
        ${author ? '<h3 class="cover-author">' + escapeHtml(author) + '</h3>' : ""}
        ${institution ? '<p class="cover-meta">' + escapeHtml(institution) + '</p>' : ""}
        ${date ? '<p class="cover-meta">' + escapeHtml(date) + '</p>' : ""}
      </div>
    </section>`;

  /* Construir secciones, dividiendo diapositivas de texto largas */
  const sectionParts = [];
  items.forEach((item) => {
    if (item.kind === "text") {
      const parts = splitTextForSlides(item.caption || "");
      parts.forEach((part) => {
        sectionParts.push({
          kind: "text",
          title: part.totalParts > 1
            ? (item.title ? item.title + " (" + (part.continuation + 1) + "/" + part.totalParts + ")" : "Continuación " + (part.continuation + 1) + "/" + part.totalParts)
            : item.title,
          caption: part.caption,
          notes: part.continuation === 0 ? (item.notes || "") : "",
          dataUrl: ""
        });
      });
    } else {
      sectionParts.push({
        kind: "image",
        title: "",
        caption: item.caption || "",
        notes: item.notes || "",
        dataUrl: item.dataUrl
      });
    }
  });

  const sections = sectionParts.map((part) => {
    const aa = useAutoAnimate ? ' data-auto-animate' : "";
    const notesHtml = part.notes
      ? '<aside class="notes">' + escapeHtml(part.notes).replace(/\n/g, "<br />") + '</aside>'
      : "";
    const lines = part.caption.split("\n").filter((l) => l.trim() !== "");
    const captionHtml = lines
      .map((line) => {
        const content = escapeHtml(line);
        if (fragmentEffect === "none") return "<p>" + content + "</p>";
        return '<p class="' + fragmentEffect + '">' + content + "</p>";
      })
      .join("");

    if (part.kind === "text") {
      return `
        <section${aa} class="text-slide">
          <div class="text-frame">
            ${part.title ? '<h2 class="text-title">' + escapeHtml(part.title) + '</h2>' : ""}
            <div class="text-body" style="font-size:${captionFontSize};">${captionHtml}</div>
          </div>
          ${notesHtml}
        </section>`;
    }

    return `
      <section${aa} class="content-slide">
        <div class="slide-frame">
          <img src="${part.dataUrl}" alt="" class="slide-img" />
          <div class="slide-caption" style="font-size:${captionFontSize};">${captionHtml}</div>
        </div>
        ${notesHtml}
      </section>`;
  }).join("\n");

  const footerLogoHtml = logoDataUrl
    ? '<img src="' + logoDataUrl + '" alt="Logo" class="logo-footer" />'
    : "";

  const footerText = escapeHtml(author || "") + (author && title ? " · " : "") + escapeHtml(title);
  const footerHtml = (author || title || logoDataUrl)
    ? '<div class="custom-footer">' + footerLogoHtml + "<span>" + footerText + "</span></div>"
    : "";

  const theme = bgThemes[background] || bgThemes.aurora;

  let zoomCss = "", zoomHtml = "", zoomJs = "";
  if (useZoom) {
    zoomCss = [
      ".zoom-overlay { position: fixed; inset: 0; background: rgba(0,0,0,.94); display: none; align-items: center; justify-content: center; z-index: 9999; cursor: zoom-out; }",
      ".zoom-overlay.active { display: flex; }",
      ".zoom-overlay img { max-width: 92vw; max-height: 92vh; border-radius: 14px; box-shadow: 0 20px 60px rgba(0,0,0,.8); transform-origin: center center; will-change: transform; image-rendering: high-quality; }",
      ".slide-img { cursor: zoom-in; transition: transform .25s ease, box-shadow .25s ease; }",
      ".slide-img:hover { transform: scale(1.02); box-shadow: 0 16px 50px " + theme.progress + "55; }",
      ".zoom-hint { position: fixed; bottom: 14px; left: 20px; font-size: 12px; color: " + theme.muted + "; font-family: var(--font-main); z-index: 10; pointer-events: none; }",
      ".zoom-overlay img.zoomed { max-width: none; max-height: none; transform: scale(2.5); cursor: grab; }",
      ".zoom-overlay img.zoomed.dragging { cursor: grabbing; }"
    ].join("\n");

    zoomHtml = '<div class="zoom-overlay" id="zoomOverlay"><img id="zoomImg" alt="Zoom" /></div>\n<div class="zoom-hint">Clic en una imagen para ampliar · Clic de nuevo para más zoom · Arrastra para mover</div>';

    zoomJs = [
      "",
      "  var zoomOverlay = document.getElementById('zoomOverlay');",
      "  var zoomImg = document.getElementById('zoomImg');",
      "  var zScale = 1, zX = 0, zY = 0, zDrag = false, zsx = 0, zsy = 0, zox = 0, zoy = 0;",
      "  function applyZoom() {",
      "    zoomImg.style.transform = 'translate(' + zX + 'px,' + zY + 'px) scale(' + zScale + ')';",
      "    zoomImg.classList.toggle('zoomed', zScale > 1);",
      "  }",
      "  function resetZoom() { zScale = 1; zX = 0; zY = 0; applyZoom(); }",
      "  document.querySelectorAll('.slide-img').forEach(function (img) {",
      "    img.addEventListener('click', function () {",
      "      zoomImg.src = img.src;",
      "      resetZoom();",
      "      zoomOverlay.classList.add('active');",
      "    });",
      "  });",
      "  zoomImg.addEventListener('click', function (e) {",
      "    e.stopPropagation();",
      "    if (zScale === 1) { zScale = 2.5; applyZoom(); }",
      "    else if (zScale === 2.5) { zScale = 4; applyZoom(); }",
      "    else { resetZoom(); }",
      "  });",
      "  zoomImg.addEventListener('wheel', function (e) {",
      "    e.preventDefault();",
      "    zScale = Math.max(1, Math.min(4, zScale + (e.deltaY < 0 ? 0.25 : -0.25)));",
      "    if (zScale === 1) { zX = 0; zY = 0; }",
      "    applyZoom();",
      "  }, { passive: false });",
      "  zoomImg.addEventListener('mousedown', function (e) {",
      "    if (zScale <= 1) return;",
      "    zDrag = true; zsx = e.clientX; zsy = e.clientY; zox = zX; zoy = zY;",
      "    zoomImg.classList.add('dragging');",
      "    e.stopPropagation();",
      "  });",
      "  window.addEventListener('mousemove', function (e) {",
      "    if (!zDrag) return;",
      "    zX = zox + (e.clientX - zsx);",
      "    zY = zoy + (e.clientY - zsy);",
      "    applyZoom();",
      "  });",
      "  window.addEventListener('mouseup', function () {",
      "    if (!zDrag) return;",
      "    zDrag = false;",
      "    zoomImg.classList.remove('dragging');",
      "  });",
      "  zoomOverlay.addEventListener('click', function () { zoomOverlay.classList.remove('active'); resetZoom(); });"
    ].join("\n");
  }

  const dataJson = JSON.stringify({
    items: items.map((it) => ({
      kind: it.kind,
      dataUrl: it.dataUrl || "",
      caption: it.caption || "",
      title: it.title || "",
      notes: it.notes || ""
    })),
    logo: logoDataUrl,
    config: {
      title, author, institution, date,
      fontFamily, textSize, background,
      transition, transitionSpeed, fragmentEffect,
      autoAnimate: useAutoAnimate, enableZoom: useZoom
    }
  }).replace(/<\/script/gi, "<\\/script");

  const html = [
    "<!DOCTYPE html>",
    '<html lang="es">',
    "<head>",
    '<meta charset="UTF-8" />',
    '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
    "<title>" + escapeHtml(title) + "</title>",
    '<link rel="preconnect" href="https://fonts.googleapis.com">',
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
    '<link href="' + fontUrl + '" rel="stylesheet">',
    '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/reveal.js@5.1.0/dist/reveal.css" />',
    '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/reveal.js@5.1.0/dist/theme/black.css" />',
    "<style>",
    "  :root { --accent: " + theme.progress + "; --font-main: '" + fontFamily + "', Inter, system-ui, sans-serif; }",
    "  body { background: " + theme.body + "; color: " + theme.text + "; font-family: var(--font-main); }",
    "  .reveal { font-family: var(--font-main); color: " + theme.text + "; }",
    "  .reveal .slide-background { background: transparent !important; }",
    "  .reveal h1, .reveal h2, .reveal h3 { font-family: var(--font-main); letter-spacing: -0.5px; color: " + theme.text + "; }",
    "  .reveal .slides section { text-align: center; }",
    "  .cover-card { padding: 44px 54px; border-radius: 24px; background: " + theme.card + "; border: 1px solid " + theme.cardBorder + "; backdrop-filter: blur(18px); box-shadow: 0 30px 80px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.08); }",
    "  .cover-kicker { font-size: 12px; letter-spacing: 6px; color: " + theme.progress + "; margin-bottom: 14px; font-weight: 700; }",
    "  .cover-title { font-size: 56px; line-height: 1.05; margin: 0 0 18px; background: " + theme.titleGrad + "; -webkit-background-clip: text; background-clip: text; color: transparent; }",
    "  .cover-author { font-size: 22px; color: " + theme.text + "; margin: 8px 0 4px; font-weight: 600; opacity: .92; }",
    "  .cover-meta { font-size: 15px; color: " + theme.muted + "; margin: 4px 0; }",
    "  .logo-cover { max-height: 86px; max-width: 260px; object-fit: contain; margin-bottom: 22px; background: #fff; padding: 8px 14px; border-radius: 14px; box-shadow: 0 12px 30px rgba(0,0,0,.25); }",
    "  .slide-frame { display: flex; flex-direction: column; align-items: center; gap: 22px; padding: 26px 30px; border-radius: 24px; background: " + theme.card + "; border: 1px solid " + theme.cardBorder + "; backdrop-filter: blur(16px); box-shadow: 0 30px 80px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.06); max-height: 90%; overflow: auto; }",
    "  .slide-frame img { max-height: 52vh; max-width: 100%; border-radius: 14px; box-shadow: 0 18px 50px rgba(0,0,0,.4); }",
    "  .slide-caption { line-height: 1.55; color: " + theme.text + "; max-width: 900px; }",
    "  .slide-caption p { margin: 6px 0; }",
    "  .text-slide { display: flex; justify-content: center; align-items: center; }",
    "  .text-frame { padding: 40px 48px; border-radius: 24px; background: " + theme.card + "; border: 1px solid " + theme.cardBorder + "; backdrop-filter: blur(16px); box-shadow: 0 30px 80px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.06); max-width: 1000px; max-height: 86%; overflow: auto; }",
    "  .text-title { font-size: 40px; margin: 0 0 18px; background: " + theme.titleGrad + "; -webkit-background-clip: text; background-clip: text; color: transparent; }",
    "  .text-body { line-height: 1.5; color: " + theme.text + "; }",
    "  .text-body p { margin: 6px 0; }",
    "  .notes { display: none; }",
    "  .custom-footer { position: fixed; bottom: 14px; right: 20px; font-size: 12px; color: " + theme.muted + "; font-family: var(--font-main); z-index: 10; pointer-events: none; display: flex; align-items: center; gap: 8px; }",
    "  .logo-footer { max-height: 24px; max-width: 72px; object-fit: contain; background: #fff; padding: 2px 6px; border-radius: 5px; }",
    "  .reveal .progress { color: " + theme.progress + "; height: 3px; }",
    "  .reveal .controls { color: " + theme.controls + "; }",
    zoomCss,
    "</style>",
    "</head>",
    "<body>",
    '<div class="reveal">',
    '  <div class="slides">',
    cover,
    sections,
    "  </div>",
    "</div>",
    footerHtml,
    zoomHtml,
    '<script src="https://cdn.jsdelivr.net/npm/reveal.js@5.1.0/dist/reveal.js"></' + "script>",
    '<script type="application/json" id="presentacion-data">' + dataJson + "</" + "script>",
    "<script>",
    "  Reveal.initialize({",
    "    autoSlide: 0,",
    "    keyboard: true,",
    "    controls: true,",
    "    progress: true,",
    "    hash: true,",
    "    center: true,",
    '    transition: "' + transition + '",',
    '    transitionSpeed: "' + transitionSpeed + '",',
    "    width: 1280,",
    "    height: 800,",
    "    margin: 0.08",
    "  });" + zoomJs,
    "</" + "script>",
    "</body>",
    "</html>"
  ].join("\n");

  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "presentacion-report.html";
  a.click();
  URL.revokeObjectURL(url);
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

render();
updatePreview(true);