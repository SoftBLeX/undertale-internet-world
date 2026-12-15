(function () {
  const KEY_LAST = "under_au_last_node";
  const KEY_PREV = "under_au_prev_node";
  const FALLBACK_PLACE = "тихий коридор перед комнатой с терминалом (саму комнату ты не помнишь)";

  const currentNode = document.body.dataset.node || "under://hub.root";
  const storedLast = localStorage.getItem(KEY_LAST);

  if (storedLast && storedLast !== currentNode) {
    localStorage.setItem(KEY_PREV, storedLast);
  }
  localStorage.setItem(KEY_LAST, currentNode);

  const memoryEl = document.getElementById("memory-line");
  if (memoryEl) {
    const prev = localStorage.getItem(KEY_PREV);
    memoryEl.textContent = prev
      ? "Память сохранила только предыдущий узел сети: " + prev + ". Место с самим компьютером стёрлось."
      : "Последняя локация с компьютером стёрлась. В памяти осталась только предыдущая: " + FALLBACK_PLACE + ".";
  }

  const returnBtn = document.getElementById("return-btn");
  if (returnBtn) {
    returnBtn.addEventListener("click", function () {
      const hero = document.getElementById("hero-sprite");
      const screen = document.getElementById("disconnect-screen");
      if (hero) hero.classList.add("leaving");

      setTimeout(function () {
        window.close();
        setTimeout(function () {
          if (screen) screen.classList.add("show");
        }, 180);
      }, 920);
    });
  }
})();
