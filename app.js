const fileInput = document.getElementById("fileInput");
const itemsEl = document.getElementById("items");
const exportBtn = document.getElementById("exportBtn");
const items = [];

fileInput.addEventListener("change", (e) => {
  const files = [...e.target.files];
  let pending = files.length;
  if (!pending) return;
  files.forEach((file) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      items.push({ dataUrl: ev.target.result, caption: "" });
      pending--;
      if (pending === 0) render();
    };
    reader.readAsDataURL(file);
  });
  fileInput.value = "";
});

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
    el.querySelector(".remove").addEventListener("click", () => { items.splice(index, 1); render(); });
    itemsEl.appendChild(el);
  });
  exportBtn.disabled = items.length === 0;
}

exportBtn.addEventListener("click", exportPresentation);

function exportPresentation() {
  const sections = items.map((item) => {
    const caption = escapeHtml(item.caption).replace(/\n/g, "<br />");
    return `
      <section>
        <img src="${item.dataUrl}" alt="" style="max-height:60vh;max-width:100%;border-radius:8px;" />
        <div style="margin-top:24px;font-size:20px;line-height:1.5;">${caption}</div>
      </section>`;
  }).join("\n");

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>PresentacionReport</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/reveal.js@5.1.0/dist/reveal.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/reveal.js@5.1.0/dist/theme/black.css" />
<style>
  .reveal img { box-shadow: 0 10px 30px rgba(0,0,0,.5); }
  .reveal .slides section { text-align: center; }
</style>
</head>
<body>
<div class="reveal">
  <div class="slides">
${sections}
  </div>
</div>
<script src="https://cdn.jsdelivr.net/npm/reveal.js@5.1.0/dist/reveal.js"><\/script>
<script>
  Reveal.initialize({
    autoSlide: 0,
    keyboard: true,
    controls: true,
    progress: true,
    hash: true,
    center: true,
    transition: "slide",
    width: 1200,
    height: 800,
    margin: 0.1
  });
<\/script>
</body>
</html>`;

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
