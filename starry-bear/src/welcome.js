function mountWelcome() {
  const effectKey = "starry-bear:motion";
  const starterPrompts = {
    outline: "帮我把下面的想法整理成清晰的提纲，保留关键事实，并指出还缺哪些信息：",
    plan: "帮我把这个任务拆成可以执行的步骤，列出优先级、依赖和验收标准。任务是：",
    review: "帮我检查这份方案，找出不明确的地方、可能的风险和可以改进的步骤："
  };
  let welcome;
  let effects = true;
  try { effects = localStorage.getItem(effectKey) !== "off"; } catch {}
  document.body.toggleAttribute("data-sb-motion-off", !effects);

  function createWelcome() {
    const view = document.createElement("section");
    view.className = "sb-welcome-layout";
    view.setAttribute("aria-label", "星愿工作台");
    view.innerHTML = `
      <header class="sb-welcome-heading">
        <i class="sb-welcome-star" aria-hidden="true"></i>
        <h1>星愿工作台</h1>
        <p>从一个问题，开始今天的探索。</p>
      </header>
      <section class="sb-starters" aria-label="提问灵感">
        <h2>提问灵感</h2>
        <div class="sb-starter-list">
          <button type="button" data-starter="outline"><span aria-hidden="true">✧</span>整理思路</button>
          <button type="button" data-starter="plan"><span aria-hidden="true">✧</span>拆解任务</button>
          <button type="button" data-starter="review"><span aria-hidden="true">✧</span>检查方案</button>
        </div>
        <p class="sb-welcome-status" role="status"></p>
      </section>
      <aside class="sb-welcome-aside" aria-label="Starry Bear 主题">
        <div class="sb-cloud-scene" aria-hidden="true">
          <i class="sb-cloud sb-cloud-high"></i><i class="sb-cloud sb-cloud-low"></i>
          <i class="sb-scene-star sb-scene-star-one"></i><i class="sb-scene-star sb-scene-star-two"></i>
          <i class="sb-scene-star sb-scene-star-three"></i>
          <span class="sb-sticker sb-hug"></span>
          <span class="sb-sticker sb-sleep"></span>
        </div>
        <label class="sb-motion-toggle">
          <span>星光动效</span>
          <input type="checkbox" aria-label="星光动效（星星闪烁与流星拖尾）">
          <i aria-hidden="true"></i>
        </label>
      </aside>`;

    const motionToggle = view.querySelector("input");
    motionToggle.checked = effects;
    motionToggle.addEventListener("change", () => {
      effects = motionToggle.checked;
      document.body.toggleAttribute("data-sb-motion-off", !effects);
      try { localStorage.setItem(effectKey, effects ? "on" : "off"); } catch {}
    });

    const status = view.querySelector(".sb-welcome-status");
    view.addEventListener("click", event => {
      const key = event.target.closest("[data-starter]")?.dataset.starter;
      if (!key || !Object.hasOwn(starterPrompts, key)) return;
      const field = view.parentElement?.querySelector("[data-composer-input]");
      if (!field) return;
      field.focus();
      if (field.textContent.trim()) {
        status.textContent = "输入框里已有草稿，已保留。";
        return;
      }
      if (document.execCommand("insertText", false, starterPrompts[key])) {
        status.textContent = "";
      } else {
        status.textContent = "请在输入框补充想要讨论的内容。";
      }
    });
    return view;
  }

  function syncWelcome() {
    const hero = document.querySelector(".an3WzG_composerHero");
    if (welcome?.parentNode === hero) return;
    welcome?.remove();
    welcome = hero ? createWelcome() : null;
    if (welcome) hero.prepend(welcome);
  }

  const observer = new MutationObserver(syncWelcome);
  observer.observe(document.body, { childList: true, subtree: true });
  syncWelcome();
  return () => {
    observer.disconnect();
    welcome?.remove();
    document.body.removeAttribute("data-sb-motion-off");
  };
}
