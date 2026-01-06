// widget.js
export default function initWidget() {
  if (window.__widgetAppended) return;
  window.__widgetAppended = true;

  const div = document.createElement("div");
  div.textContent = "Привет! Я виджет с сервера";
  div.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: #222;
    color: #fff;
    padding: 12px 20px;
    border-radius: 8px;
    font-family: sans-serif;
    font-size: 14px;
    z-index: 999999;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    display: block; /* виджет сразу виден */
    cursor: grab;
  `;
  document.body.appendChild(div);

  // Переключение видимости
  const toggleVisibility = () => {
    div.style.display = div.style.display === "none" ? "block" : "none";
  };

  // Клавиши
  const handleKeyDown = (e) => {
    if (e.key === "a") toggleVisibility();
    if (e.key === "i") logInputs();
    if (e.key === "o") logGlobalObjects();
  };

  document.addEventListener("keydown", handleKeyDown);

  // Клик по виджету
  div.addEventListener("click", toggleVisibility);

  // Вывод всех input
  function logInputs() {
    const inputs = document.querySelectorAll("input");
    if (inputs.length === 0)
      return console.log("На странице нет input элементов");
    inputs.forEach((input, i) => console.log(`Input[${i}]:`, input.value));
  }

  // Рекурсивный вывод объектов
  function printObject(obj, indent = 0, seen = new WeakSet()) {
    const padding = " ".repeat(indent);

    if (seen.has(obj)) {
      console.log(`${padding}[цикл обнаружен]`);
      return;
    }

    seen.add(obj);

    for (const key in obj) {
      try {
        const value = obj[key];

        if (typeof value === "object" && value !== null) {
          console.log(
            `${padding}${key} (${Array.isArray(value) ? "array" : "object"}):`
          );
          printObjectSafe(value, indent + 2, seen);
        } else {
          console.log(`${padding}${key}:`, value);
        }
      } catch {
        console.log(`${padding}${key}: [не доступно]`);
      }
    }
  }

  function logGlobalObjects() {
    console.log("Все глобальные объекты (тип object):");
    for (const key in window) {
      try {
        const value = window[key];
        if (typeof value === "object" && value !== null) {
          console.log(`${key}:`);
          printObject(value, 2);
        }
      } catch {
        console.log(`${key}: [не доступно]`);
      }
    }
  }

  // Drag & Drop
  let isDragging = false,
    offsetX = 0,
    offsetY = 0;

  div.addEventListener("mousedown", (e) => {
    isDragging = true;
    offsetX = e.clientX - div.getBoundingClientRect().left;
    offsetY = e.clientY - div.getBoundingClientRect().top;
    div.style.cursor = "grabbing";
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    div.style.left = e.clientX - offsetX + "px";
    div.style.top = e.clientY - offsetY + "px";
    div.style.bottom = "auto";
    div.style.right = "auto";
  });

  document.addEventListener("mouseup", () => {
    if (isDragging) {
      isDragging = false;
      div.style.cursor = "grab";
    }
  });
}
