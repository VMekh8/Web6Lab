(() => {
  const state = {
    items: [],
  };

  const $ = (id) => document.getElementById(id);

  const form = $("glitchForm");
  const preview = $("preview");
  const status = $("status");
  const countOut = $("countOut");

  const addBtn = $("addBtn");
  const saveBtn = $("saveBtn");
  const clearBtn = $("clearBtn");

  addBtn.addEventListener("click", () => {
    const cfg = readConfig();
    const count = clampInt(Number(cfg.count), 1, 20);

    for (let i = 0; i < count; i++) {
      state.items.push({
        id: cryptoId(),
        text: cfg.text,
        css: {
          fontSize: cfg.fontSize,
          paddingX: cfg.paddingX,
          paddingY: cfg.paddingY,
          durationMs: cfg.durationMs,
          baseColor: cfg.baseColor,
          ghostColor: cfg.ghostColor,
          shadowA: cfg.shadowA,
          shadowB: cfg.shadowB,
          bgA: cfg.bgA,
          bgB: cfg.bgB,
          hoverOnly: cfg.hoverOnly,
        },
      });
    }

    render();
    setStatus(`додано: +${count}`);
  });

  clearBtn.addEventListener("click", () => {
    state.items = [];
    render();
    setStatus("очищено");
  });

  saveBtn.addEventListener("click", async () => {
    if (state.items.length === 0) {
      setStatus("немає що зберігати");
      return;
    }

    setStatus("збереження...");
    saveBtn.disabled = true;

    try {
      const payload = {
        updatedAt: new Date().toISOString(),
        items: state.items,
      };

      const res = await fetch("api/save.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Save failed");

      setStatus(`збережено. версія: ${data.version}`);
    } catch (e) {
      setStatus(`помилка: ${String(e.message || e)}`);
    } finally {
      saveBtn.disabled = false;
    }
  });

  form.addEventListener("submit", (e) => e.preventDefault());

  function render() {
    preview.innerHTML = "";
    countOut.textContent = String(state.items.length);

    for (const [idx, item] of state.items.entries()) {
      const card = document.createElement("div");
      card.className = "obj";

      const top = document.createElement("div");
      top.className = "obj__top";

      const name = document.createElement("div");
      name.className = "obj__name";
      name.textContent = `Glitch Text #${idx + 1}`;

      const meta = document.createElement("div");
      meta.className = "obj__meta";
      meta.textContent = item.text.length > 22 ? `${item.text.slice(0, 22)}…` : item.text;

      top.append(name, meta);

      const center = document.createElement("div");
      center.className = "obj__center";
      applyCenterBackground(center, item.css);

      const h = buildGlitchNode(item);
      center.appendChild(h);

      card.append(top, center);
      preview.appendChild(card);
    }
  }

  function buildGlitchNode(item) {
    const el = document.createElement("h2");
    el.textContent = item.text;
    el.setAttribute("data-text", item.text);

    const cls = `glitch-${item.id}`;
    el.className = `glitch ${cls}`;

    injectGlitchCss(cls, item.css);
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

    const activeSel = css.hoverOnly === true ? `.${cls}:hover` : `.${cls}`;
    const activeBeforeSel = css.hoverOnly === true ? `.${cls}:hover::before` : `.${cls}::before`;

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

  function readConfig() {
    const fd = new FormData(form);

    return {
      text: String(fd.get("text") || "").trim() || "HELLO!",
      fontSize: Number(fd.get("fontSize") || 96),
      paddingX: Number(fd.get("paddingX") || 14),
      paddingY: Number(fd.get("paddingY") || 10),
      durationMs: Number(fd.get("durationMs") || 12),
      baseColor: String(fd.get("baseColor") || "#f6d8d5"),
      ghostColor: String(fd.get("ghostColor") || "#e0ffff"),
      shadowA: String(fd.get("shadowA") || "#ec2225"),
      shadowB: String(fd.get("shadowB") || "#00c2cb"),
      bgA: String(fd.get("bgA") || "#480d35"),
      bgB: String(fd.get("bgB") || "#17151d"),
      hoverOnly: String(fd.get("hoverOnly") || "true") === "true",
      count: Number(fd.get("count") || 1),
    };
  }

  function setStatus(s) {
    status.textContent = s;
  }

  function clampInt(n, min, max) {
    const x = Number.isFinite(n) ? Math.trunc(n) : min;
    return Math.max(min, Math.min(max, x));
  }

  function cryptoId() {
    if (crypto?.randomUUID) return crypto.randomUUID();
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }
})();
