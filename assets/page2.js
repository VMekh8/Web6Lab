(() => {
  const serverStage = document.getElementById("serverStage");
  const verOut = document.getElementById("verOut");
  const timeOut = document.getElementById("timeOut");
  const pollOut = document.getElementById("pollOut");

  let currentVersion = 0;

  init();

  async function init() {
    await loadAndRender(true);
    startPolling();
  }

  async function loadAndRender(first) {
    pollOut.textContent = first ? "початкове завантаження" : "оновлення";

    const res = await fetch("api/get.php", { cache: "no-store" });
    const data = await res.json();

    if (!res.ok) {
      pollOut.textContent = `помилка: ${data?.error || "get failed"}`;
      return;
    }

    currentVersion = data.version || 0;
    verOut.textContent = String(currentVersion);
    timeOut.textContent = String(data.updatedAt || "—");

    renderItems(Array.isArray(data.items) ? data.items : []);
    pollOut.textContent = "ok";
  }

  function startPolling() {
    const intervalMs = 2500;

    setInterval(async () => {
      try {
        pollOut.textContent = "перевірка змін...";
        const res = await fetch(`api/get.php?since=${encodeURIComponent(String(currentVersion))}`, { cache: "no-store" });
        const data = await res.json();

        if (!res.ok) {
          pollOut.textContent = `помилка: ${data?.error || "poll failed"}`;
          return;
        }

        if (data.changed) {
          currentVersion = data.version || currentVersion;
          verOut.textContent = String(currentVersion);
          timeOut.textContent = String(data.updatedAt || "—");
          renderItems(Array.isArray(data.items) ? data.items : []);
          pollOut.textContent = "оновлено";
        } else {
          pollOut.textContent = "без змін";
        }
      } catch (e) {
        pollOut.textContent = `помилка: ${String(e.message || e)}`;
      }
    }, intervalMs);
  }

  function renderItems(items) {
    serverStage.innerHTML = "";

    if (items.length === 0) {
      const empty = document.createElement("div");
      empty.className = "obj";
      empty.textContent = "На сервері поки немає збережених об’єктів. Перейди на 1-шу сторінку і збережи набір.";
      serverStage.appendChild(empty);
      return;
    }

    for (const [idx, item] of items.entries()) {
      const card = document.createElement("div");
      card.className = "obj";

      const top = document.createElement("div");
      top.className = "obj__top";

      const name = document.createElement("div");
      name.className = "obj__name";
      name.textContent = `Glitch Text #${idx + 1}`;

      const meta = document.createElement("div");
      meta.className = "obj__meta";
      meta.textContent = item?.text ? String(item.text) : "—";

      top.append(name, meta);

      const center = document.createElement("div");
      center.className = "obj__center";
      applyCenterBackground(center, item?.css || {});

      const h = buildGlitchNode(item);
      center.appendChild(h);

      card.append(top, center);
      serverStage.appendChild(card);
    }
  }

  function buildGlitchNode(item) {
    const id = String(item?.id || `${Date.now()}-${Math.random().toString(16).slice(2)}`);
    const text = String(item?.text || "HELLO!");
    const css = item?.css || {};

    const el = document.createElement("h2");
    el.textContent = text;
    el.setAttribute("data-text", text);

    const cls = `glitch-${sanitize(id)}`;
    el.className = `glitch ${cls}`;

    injectGlitchCss(cls, css);
    return el;
  }

  function injectGlitchCss(cls, css) {
    const styleId = `style-${cls}`;
    let style = document.getElementById(styleId);
    if (!style) {
      style = document.createElement("style");
      style.id = styleId;
      document.head.appendChild(style);
    }

    const duration = `${clampInt(css.durationMs, 6, 80)}ms`;
    const px = (n, min, max) => `${clampInt(n, min, max)}px`;

    const fontSize = px(css.fontSize, 16, 220);
    const padX = px(css.paddingX, 0, 120);
    const padY = px(css.paddingY, 0, 80);

    const base = css.baseColor || "#f6d8d5";
    const ghost = css.ghostColor || "#e0ffff";
    const a = css.shadowA || "#ec2225";
    const b = css.shadowB || "#00c2cb";

    const hoverOnly = css.hoverOnly === true;
    const activeSel = hoverOnly ? `.${cls}:hover` : `.${cls}`;
    const activeBeforeSel = hoverOnly ? `.${cls}:hover::before` : `.${cls}::before`;

    style.textContent = `
      .${cls}{
        position:relative;
        display:inline-block;
        font-weight:900;
        letter-spacing:0.5px;
        line-height:1.05;
        padding:${padY} ${padX};
        font-size:${fontSize};
        color:${base};
        user-select:none;
      }

      ${activeSel}{
        opacity:0.92;
        text-shadow:0 -5px ${a}, 0 5px ${b}, -5px 0 ${a}, 5px 0 ${b};
      }

      .${cls}::before{
        content:attr(data-text);
        position:absolute;
        top:0;
        left:0;
        color:${ghost};
        z-index:-1;
        pointer-events:none;
      }

      ${activeBeforeSel}{
        z-index:1;
        animation:${cls}-jitter ${duration} ease-in-out infinite;
      }

      @keyframes ${cls}-jitter{
        0%,100%{top:-7px;left:0;opacity:1}
        20%{top:0;left:-10px;opacity:.7}
        40%{top:7px;left:0;opacity:.2}
        60%{top:0;left:10px;opacity:.3}
        80%{top:0;left:0;opacity:.9}
      }
    `;
  }

  function applyCenterBackground(node, css) {
    const bgA = css.bgA || "#480d35";
    const bgB = css.bgB || "#17151d";
    node.style.background = `radial-gradient(${bgA}, ${bgB})`;
  }

  function clampInt(n, min, max) {
    const x = Number.isFinite(Number(n)) ? Math.trunc(Number(n)) : min;
    return Math.max(min, Math.min(max, x));
  }

  function sanitize(s) {
    return String(s).replace(/[^a-zA-Z0-9_-]/g, "_");
  }
})();
