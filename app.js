const fileInput = document.getElementById("fileInput");
const logoInput = document.getElementById("logoInput");
const importInput = document.getElementById("importInput");
const logoPreview = document.getElementById("logoPreview");
const logoImg = document.getElementById("logoImg");
const removeLogoBtn = document.getElementById("removeLogo");
const itemsEl = document.getElementById("items");
const exportBtn = document.getElementById("exportBtn");
const newBtn = document.getElementById("newBtn");
const lupaOverlay = document.getElementById("lupaOverlay");
const lupaImg = document.getElementById("lupaImg");
const lupaClose = document.getElementById("lupaClose");
const countImagesEl = document.getElementById("countImages");
const logoStatusEl = document.getElementById("logoStatus");

const items = [];
let logoDataUrl = null;

const cfg = {
  title: document.getElementById("presTitle"),
  author: document.getElementById("authorName"),
  institution: document.getElementById("institution"),
  date: document.getElementById("presDate"),
  transition: document.getElementById("transition"),
  transitionSpeed: document.getElementById("transitionSpeed"),
  fragmentEffect: document.getElementById("fragmentEffect"),
  autoAnimate: document.getElementById("autoAnimate"),
  enableZoom: document.getElementById("enableZoom"),
};

fileInput.addEventListener("change", (e) => {
  const files = [...e.target.files];
  if (!files.length) return;
  let pending = files.length;
  files.forEach((file) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      items.push({ dataUrl: ev.target.result, caption: "" });
      pending--;
      if (pending === 0) render();
    };
    reader.onerror = () => {
      pending--;
      if (pending === 0) render();
    };
    reader.readAsDataURL(file);
  });
  fileInput.value = "";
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
  };
  reader.readAsDataURL(file);
  logoInput.value = "";
});

removeLogoBtn.addEventListener("click", () => {
  logoDataUrl = null;
  logoImg.src = "";
  logoPreview.hidden = true;
  updateCounters();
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
        alert("Este archivo HTML no contiene datos de edición (fue generado con una versión anterior). Solo se puede visualizar.");
        return;
      }
      const data = JSON.parse(match[1]);
      if (!Array.isArray(data.items)) {
        alert("El archivo no tiene un formato de datos válido.");
        return;
      }
      items.length = 0;
      data.items.forEach((it) => items.push({ dataUrl: it.dataUrl || "", caption: it.caption || "" }));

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
      cfg.transition.value = c.transition || "slide";
      cfg.transitionSpeed.value = c.transitionSpeed || "default";
      cfg.fragmentEffect.value = c.fragmentEffect || "none";
      cfg.autoAnimate.checked = !!c.autoAnimate;
      cfg.enableZoom.checked = c.enableZoom !== false;

      render();
    } catch (err) {
      alert("No se pudo leer el archivo de presentación: " + err.message);
    }
  };
  reader.readAsText(file);
  importInput.value = "";
});

newBtn.addEventListener("click", () => {
  if (items.length > 0 && !confirm("¿Limpiar todas las imágenes y configuración?")) return;
  items.length = 0;
  logoDataUrl = null;
  logoImg.src = "";
  logoPreview.hidden = true;
  cfg.title.value = "";
  cfg.author.value = "";
  cfg.institution.value = "";
  cfg.date.value = "";
  cfg.transition.value = "slide";
  cfg.transitionSpeed.value = "default";
  cfg.fragmentEffect.value = "none";
  cfg.autoAnimate.checked = false;
  cfg.enableZoom.checked = true;
  render();
});

function updateCounters() {
  if (countImagesEl) countImagesEl.textContent = String(items.length);
  if (logoStatusEl) logoStatusEl.textContent = logoDataUrl ? "Sí" : "No";
}

function render() {
  itemsEl.innerHTML = "";
  items.forEach((item, index) => {
    const el = document.createElement("div");
    el.className = "item";
    el.innerHTML = `
      <img src="${item.dataUrl}" alt="Imagen ${index + 1}" />
      <textarea placeholder="Escribe el reporte de esta imagen..."></textarea>
      <button class="remove" data-index="${index}">Eliminar</button>
    `;
    const textarea = el.querySelector("textarea");
    textarea.value = item.caption;
    textarea.addEventListener("input", (e) => { items[index].caption = e.target.value; });
    el.querySelector(".remove").addEventListener("click", () => {
      items.splice(index, 1);
      render();
    });
    el.querySelector("img").addEventListener("click", () => {
      lupaImg.src = item.dataUrl;
      lupaOverlay.hidden = false;
    });
    itemsEl.appendChild(el);
  });
  exportBtn.disabled = items.length === 0;
  updateCounters();
}

lupaClose.addEventListener("click", () => { lupaOverlay.hidden = true; });
lupaOverlay.addEventListener("click", (e) => {
  if (e.target === lupaOverlay) lupaOverlay.hidden = true;
});

exportBtn.addEventListener("click", exportPresentation);

function exportPresentation() {
  const title = cfg.title.value.trim() || "Presentación";
  const author = cfg.author.value.trim();
  const institution = cfg.institution.value.trim();
  const date = cfg.date.value.trim();
  const fragmentEffect = cfg.fragmentEffect.value;
  const useAutoAnimate = cfg.autoAnimate.checked;
  const transition = cfg.transition.value;
  const transitionSpeed = cfg.transitionSpeed.value;
  const useZoom = cfg.enableZoom.checked;

  const logoCoverHtml = logoDataUrl
    ? '<img src="' + logoDataUrl + '" alt="Logo" class="logo-cover" />'
    : "";

  const cover = `
    <section class="cover-slide" data-background-gradient="linear-gradient(135deg, #0a1024 0%, #13234a 45%, #2b124d 100%)">
      <div class="cover-card">
        ${logoCoverHtml}
        <div class="cover-kicker">PRESENTACIÓN</div>
        <h1 class="cover-title">${escapeHtml(title)}</h1>
        ${author ? '<h3 class="cover-author">' + escapeHtml(author) + '</h3>' : ""}
        ${institution ? '<p class="cover-meta">' + escapeHtml(institution) + '</p>' : ""}
        ${date ? '<p class="cover-meta">' + escapeHtml(date) + '</p>' : ""}
      </div>
    </section>`;

  const sections = items.map((item) => {
    const lines = item.caption.split("\n").filter((l) => l.trim() !== "");
    const captionHtml = lines
      .map((line) => {
        const content = escapeHtml(line);
        if (fragmentEffect === "none") return "<p>" + content + "</p>";
        return '<p class="' + fragmentEffect + '">' + content + "</p>";
      })
      .join("");
    const aa = useAutoAnimate ? ' data-auto-animate' : "";
    return `
      <section${aa} class="content-slide">
        <div class="slide-frame">
          <img src="${item.dataUrl}" alt="" class="slide-img" />
          <div class="slide-caption">${captionHtml}</div>
        </div>
      </section>`;
  }).join("\n");

  const footerLogoHtml = logoDataUrl
    ? '<img src="' + logoDataUrl + '" alt="Logo" class="logo-footer" />'
    : "";

  const footerText = escapeHtml(author || "") + (author && title ? " · " : "") + escapeHtml(title);
  const footerHtml = (author || title || logoDataUrl)
    ? '<div class="custom-footer">' + footerLogoHtml + "<span>" + footerText + "</span></div>"
    : "";

  let zoomCss = "";
  let zoomHtml = "";
  let zoomJs = "";

  if (useZoom) {
    zoomCss = [
      ".zoom-overlay { position: fixed; inset: 0; background: rgba(0,0,0,.92); display: none; align-items: center; justify-content: center; z-index: 9999; cursor: zoom-out; }",
      ".zoom-overlay.active { display: flex; }",
      ".zoom-overlay img { max-width: 92vw; max-height: 92vh; border-radius: 14px; box-shadow: 0 20px 60px rgba(0,0,0,.8), 0 0 50px rgba(79,140,255,.35); }",
      ".slide-img { cursor: zoom-in; transition: transform .25s ease, box-shadow .25s ease; }",
      ".slide-img:hover { transform: scale(1.02); box-shadow: 0 16px 50px rgba(79,140,255,.35); }",
      ".zoom-hint { position: fixed; bottom: 14px; left: 20px; font-size: 12px; color: rgba(230,232,238,.45); font-family: Inter, system-ui, sans-serif; z-index: 10; pointer-events: none; }"
    ].join("\n");

    zoomHtml = '<div class="zoom-overlay" id="zoomOverlay"><img id="zoomImg" alt="Zoom" /></div>\n<div class="zoom-hint">Clic en una imagen para ampliar</div>';

    zoomJs = [
      "",
      "  var zoomOverlay = document.getElementById('zoomOverlay');",
      "  var zoomImg = document.getElementById('zoomImg');",
      "  document.querySelectorAll('.slide-img').forEach(function (img) {",
      "    img.addEventListener('click', function () {",
      "      zoomImg.src = img.src;",
      "      zoomOverlay.classList.add('active');",
      "    });",
      "  });",
      "  zoomOverlay.addEventListener('click', function () { zoomOverlay.classList.remove('active'); });"
    ].join("\n");
  }

  const dataJson = JSON.stringify({
    items: items.map((it) => ({ dataUrl: it.dataUrl, caption: it.caption })),
    logo: logoDataUrl,
    config: {
      title, author, institution, date,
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
    '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">',
    '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/reveal.js@5.1.0/dist/reveal.css" />',
    '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/reveal.js@5.1.0/dist/theme/black.css" />',
    "<style>",
    "  :root { --accent: #4f8cff; --accent2: #9b5cff; }",
    "  body { background: #05070e; font-family: Inter, system-ui, sans-serif; }",
    "  .reveal { font-family: Inter, system-ui, sans-serif; color: #eaf0ff; }",
    "  .reveal h1, .reveal h2, .reveal h3 { font-family: 'Space Grotesk', Inter, sans-serif; letter-spacing: -0.5px; }",
    "  .reveal .slides section { text-align: center; }",
    "  .cover-card { padding: 44px 54px; border-radius: 24px; background: rgba(10,16,36,.55); border: 1px solid rgba(255,255,255,.12); backdrop-filter: blur(18px); box-shadow: 0 30px 80px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.08); }",
    "  .cover-kicker { font-size: 12px; letter-spacing: 6px; color: #8fb3ff; margin-bottom: 14px; font-weight: 700; }",
    "  .cover-title { font-size: 56px; line-height: 1.05; margin: 0 0 18px; background: linear-gradient(90deg,#fff,#bcd2ff,#d6b6ff); -webkit-background-clip: text; background-clip: text; color: transparent; }",
    "  .cover-author { font-size: 22px; color: #cfd9f5; margin: 8px 0 4px; font-weight: 600; }",
    "  .cover-meta { font-size: 15px; color: #8b95ab; margin: 4px 0; }",
    "  .logo-cover { max-height: 86px; max-width: 260px; object-fit: contain; margin-bottom: 22px; background: #fff; padding: 8px 14px; border-radius: 14px; box-shadow: 0 12px 30px rgba(0,0,0,.4); }",
    "  .slide-frame { display: flex; flex-direction: column; align-items: center; gap: 22px; padding: 26px 30px; border-radius: 24px; background: rgba(10,16,36,.55); border: 1px solid rgba(255,255,255,.1); backdrop-filter: blur(16px); box-shadow: 0 30px 80px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.06); }",
    "  .slide-frame img { max-height: 52vh; max-width: 100%; border-radius: 14px; box-shadow: 0 18px 50px rgba(0,0,0,.55); }",
    "  .slide-caption { font-size: 20px; line-height: 1.55; color: #e6ecff; max-width: 900px; }",
    "  .slide-caption p { margin: 6px 0; }",
    "  .custom-footer { position: fixed; bottom: 14px; right: 20px; font-size: 12px; color: rgba(230,238,255,.55); font-family: Inter, system-ui, sans-serif; z-index: 10; pointer-events: none; display: flex; align-items: center; gap: 8px; }",
    "  .logo-footer { max-height: 24px; max-width: 72px; object-fit: contain; background: #fff; padding: 2px 6px; border-radius: 5px; }",
    "  .reveal .progress { color: #4f8cff; height: 3px; }",
    "  .reveal .controls { color: #4f8cff; }",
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