export default function initWidget() {
  if (window.__gptWidgetLoaded) return;
  window.__gptWidgetLoaded = true;

  const root = document.createElement("div");
  root.style.cssText = `
    position:fixed;
    bottom:20px;
    right:20px;
    width:300px;
    height:360px;
    background:#1e1e1e;
    color:#fff;
    border-radius:10px;
    box-shadow:0 10px 30px rgba(0,0,0,.4);
    font-family:sans-serif;
    z-index:2147483647;
    display:flex;
    flex-direction:column;
    pointer-events:auto;
  `;

  root.innerHTML = `
    <div id="hdr" style="
      padding:8px;
      background:#111;
      cursor:grab;
      user-select:none;
    ">GPT Widget</div>

    <div id="msgs" style="
      flex:1;
      padding:8px;
      overflow:auto;
      font-size:13px;
    "></div>

    <div style="display:flex;padding:6px;gap:6px">
      <input id="inp" autocomplete="off" spellcheck="false"
        placeholder="Вопрос..."
        style="
          flex:1;
          padding:6px;
          border:none;
          border-radius:4px;
          outline:none;
          pointer-events:auto;
        ">
      <button id="btn">➤</button>
    </div>
  `;

  document.body.appendChild(root);

  const msgs = root.querySelector("#msgs");
  const inp = root.querySelector("#inp");
  const btn = root.querySelector("#btn");
  const hdr = root.querySelector("#hdr");

  // 🟢 принудительный фокус
  setTimeout(() => inp.focus(), 100);

  function add(text, who) {
    const d = document.createElement("div");
    d.textContent = text;
    d.style.margin = "4px 0";
    d.style.color = who === "user" ? "#0f0" : "#0af";
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }

  async function send() {
    const text = inp.value.trim();
    if (!text) return;
    inp.value = "";
    add("Ты: " + text, "user");

    try {
      const r = await fetch(
        "https://widget-mt1s.onrender.com/chat",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text }),
        }
      );
      const data = await r.json();
      add("GPT: " + data.reply, "bot");
    } catch {
      add("Ошибка соединения", "bot");
    }

    setTimeout(() => inp.focus(), 50);
  }

  btn.onclick = send;
  inp.addEventListener("keydown", e => {
    e.stopPropagation();
    if (e.key === "Enter") send();
  });

  // 🟢 drag ТОЛЬКО по header
  let drag = false, ox = 0, oy = 0;

  hdr.addEventListener("mousedown", e => {
    drag = true;
    ox = e.clientX - root.offsetLeft;
    oy = e.clientY - root.offsetTop;
    e.preventDefault();
  });

  document.addEventListener("mousemove", e => {
    if (!drag) return;
    root.style.left = e.clientX - ox + "px";
    root.style.top = e.clientY - oy + "px";
    root.style.right = "auto";
    root.style.bottom = "auto";
  });

  document.addEventListener("mouseup", () => drag = false);
}
