// Increase backing pixels without changing the game's logical viewport or art.
export class HiDpiRenderer {
  constructor(canvas, game, locale) {
    this.canvas = canvas;
    this.context = canvas.getContext("2d");
    this.key = game + ".hidpi.v1";
    this.enabled = false;
    this.width = canvas.width;
    this.height = canvas.height;
    this.saved = true;
    try { this.enabled = localStorage.getItem(this.key) === "true"; } catch {}
    this.copy = locale.startsWith("zh") ? {
      label: "高清屏渲染",
      help: "提高高清屏上文字和细线的清晰度，最高 2 倍。默认关闭，开启会增加绘制量和显存占用。",
      saved: "已自动保存", temporary: "已生效；浏览器无法保存此设置",
    } : locale.startsWith("es") ? {
      label: "Renderizado de alta densidad",
      help: "Texto y líneas más nítidos en pantallas de alta densidad, hasta 2×. Desactivado por defecto; aumenta el trabajo gráfico y la memoria.",
      saved: "Guardado automáticamente", temporary: "Aplicado; el navegador no pudo guardar este ajuste",
    } : {
      label: "High DPI rendering",
      help: "Sharper text and lines on high-density screens, up to 2×. Off by default; increases drawing work and graphics memory.",
      saved: "Saved automatically", temporary: "Applied; your browser could not save this setting",
    };
  }
  resize(width, height) {
    this.width = width;
    this.height = height;
    const ratio = this.enabled ? Math.min(2, Math.max(1, Number(globalThis.devicePixelRatio) || 1)) : 1;
    const w = Math.round(width * ratio), h = Math.round(height * ratio);
    if (this.canvas.width !== w) this.canvas.width = w;
    if (this.canvas.height !== h) this.canvas.height = h;
    this.context.setTransform(w / width, 0, 0, h / height, 0, 0);
  }
  setEnabled(enabled) {
    this.enabled = enabled === true;
    try { localStorage.setItem(this.key, String(this.enabled)); this.saved = true; }
    catch { this.saved = false; }
    this.resize(this.width, this.height);
  }
  mount(container) {
    const root = document.createElement("div"), label = document.createElement("label"),
      input = document.createElement("input"), title = document.createElement("span"),
      help = document.createElement("small"), status = document.createElement("small");
    root.style.cssText = "margin:12px 0;padding-top:10px;border-top:1px solid #756649;text-align:left";
    label.style.cssText = "display:block;cursor:pointer;font:14px/1.5 system-ui,sans-serif";
    input.type = "checkbox";
    input.dataset.hidpi = "";
    input.checked = this.enabled;
    input.style.cssText = "width:20px;height:20px;vertical-align:middle;margin:0 8px 0 0";
    title.textContent = this.copy.label;
    help.textContent = this.copy.help;
    help.style.cssText = "display:block;color:#b9b197;margin-top:4px";
    status.style.display = "block";
    status.setAttribute("role", "status");
    input.onchange = () => {
      this.setEnabled(input.checked);
      status.textContent = this.saved ? this.copy.saved : this.copy.temporary;
    };
    label.append(input, title, help);
    root.append(label, status);
    container.append(root);
  }
}
