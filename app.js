const fields = {
  brand: document.querySelector("#brand"),
  headline: document.querySelector("#headline"),
  copy: document.querySelector("#copy"),
  accent: document.querySelector("#accent"),
  industry: document.querySelector("#industry")
};

function updatePreview() {
  document.querySelectorAll("[data-bind]").forEach((node) => {
    node.textContent = fields[node.dataset.bind].value;
  });
  document.querySelector("#industryBadge").textContent = fields.industry.value;
  document.documentElement.style.setProperty("--accent", fields.accent.value);
  localStorage.setItem("qfc-front-end-atelier", JSON.stringify(Object.fromEntries(Object.entries(fields).map(([key, field]) => [key, field.value]))));
}

function exportHTML() {
  const style = getComputedStyle(document.documentElement);
  const html = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${fields.brand.value}</title>
  <style>
    body{margin:0;font-family:Inter,Arial,sans-serif;background:#f5f5f2;color:#151515}
    nav{display:flex;justify-content:space-between;padding:24px 6vw;border-bottom:1px solid #d9d8d1}
    a{color:#151515;text-decoration:none;font-weight:900}
    .hero{padding:90px 6vw}
    span{color:${style.getPropertyValue("--accent")};font-size:12px;font-weight:900;letter-spacing:.16em;text-transform:uppercase}
    h1{max-width:860px;font-size:clamp(46px,8vw,96px);line-height:.9;margin:18px 0;letter-spacing:0}
    p{max-width:640px;color:#64645f;font-size:19px;line-height:1.7}
    .cta{display:inline-block;margin-top:18px;background:${style.getPropertyValue("--accent")};color:#fff;border-radius:6px;padding:14px 18px}
  </style>
</head>
<body>
  <nav><strong>${fields.brand.value}</strong><a href="#contato">Contato</a></nav>
  <main class="hero">
    <span>${fields.industry.value}</span>
    <h1>${fields.headline.value}</h1>
    <p>${fields.copy.value}</p>
    <a class="cta" id="contato" href="mailto:contato@exemplo.com">Solicitar proposta</a>
  </main>
</body>
</html>`;
  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${fields.brand.value.toLowerCase().replace(/\W+/g, "-") || "landing"}.html`;
  link.click();
  URL.revokeObjectURL(url);
}

Object.values(fields).forEach((field) => field.addEventListener("input", updatePreview));
document.querySelector("#exportBtn").addEventListener("click", exportHTML);
document.querySelector("#resetBtn").addEventListener("click", () => {
  localStorage.removeItem("qfc-front-end-atelier");
  location.reload();
});

const saved = JSON.parse(localStorage.getItem("qfc-front-end-atelier") || "{}");
Object.entries(saved).forEach(([key, value]) => {
  if (fields[key]) fields[key].value = value;
});
updatePreview();
