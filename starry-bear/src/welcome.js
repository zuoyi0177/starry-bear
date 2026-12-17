function mountWelcome() {
  const effectKey = "starry-bear:motion";
  const starterPrompts = {
    outline: "帮我把下面的想法整理成清晰的提纲，保留关键事实，并指出还缺哪些信息：",
    plan: "帮我把这个任务拆成可以执行的步骤，列出优先级、依赖和验收标准。任务是：",
    review: "帮我检查这份方案，找出不明确的地方、可能的风险和可以改进的步骤："
  };
  let welcome;
  let firstVisit = true;
  let effects = true;
  try { effects = localStorage.getItem(effectKey) !== "off"; } catch {}
  document.body.toggleAttribute("data-sb-motion-off", !effects);

  function createWelcome() {
    const view = document.createElement("section");
    view.className = "sb-welcome-layout";
    if (firstVisit && effects && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      view.setAttribute("data-sb-intro", "");
      view.addEventListener("animationend", event => {
        if (event.animationName === "sb-arrive") view.removeAttribute("data-sb-intro");
      });
    }
    firstVisit = false;
    view.setAttribute("aria-label", "星愿工作台");
    view.innerHTML = `
      <header class="sb-welcome-heading">
        <div class="sb-brand">
          <h1 aria-label="Starry Bear"><svg aria-hidden="true" viewBox="0 0 270 50" fill="none" stroke="currentColor" stroke-width="6.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M25 10C20 4 6 5 6 14C6 23 26 18 26 29C26 38 10 39 5 33"/>
          <path d="M39 9V29Q39 37 47 35M33 17H46"/>
          <path d="M72 17V36M72 26C72 12 53 13 53 26C53 40 72 39 72 26"/>
          <path d="M83 17V36M83 26Q84 16 94 16M102 17V36M102 26Q103 16 113 16"/>
          <path d="M120 17L129 35M138 17L128 39Q126 46 120 45"/>
          <path d="M158 36V7H169C182 7 182 20 170 21H158H170C184 21 183 36 170 36Z"/>
          <path transform="translate(3 0)" d="M205 33C198 40 186 36 186 26C186 13 205 12 205 25H187"/>
          <path transform="translate(6 0)" d="M231 17V36M231 26C231 12 212 13 212 26C212 40 231 39 231 26"/>
          <path transform="translate(8 0)" d="M242 17V36M242 26Q243 16 254 16"/>
        </svg></h1>
          <span>星愿工作台</span>
        </div>
        <div class="sb-welcome-crest" aria-hidden="true">
          <i class="sb-crest-comet"></i>
          <span class="sb-sticker sb-peek"></span>
        </div>
      </header>
      <section class="sb-starters" aria-label="提问灵感">
        <div class="sb-starter-list">
          <button type="button" data-starter="outline"><span class="sb-action"><span aria-hidden="true" class="sb-starter-icon sb-icon-idea"></span><strong>整理思路</strong></span><small>提炼重点，列出提纲</small><span aria-hidden="true" class="sb-sticker sb-hug"></span></button>
          <button type="button" data-starter="plan"><span class="sb-action"><span aria-hidden="true" class="sb-starter-icon sb-icon-plan"></span><strong>拆解任务</strong></span><small>分好步骤，排好顺序</small><span aria-hidden="true" class="sb-sticker sb-laptop"></span></button>
          <button type="button" data-starter="review"><span class="sb-action"><span aria-hidden="true" class="sb-starter-icon sb-icon-review"></span><strong>检查方案</strong></span><small>查找遗漏，补充细节</small><span aria-hidden="true" class="sb-sticker sb-tea"></span></button>
        </div>
        <p class="sb-welcome-status" role="status"></p>
      </section>
      <aside class="sb-welcome-aside" aria-label="Starry Bear 主题">
        <label class="sb-motion-toggle">
          <span>星光动效</span>
          <input type="checkbox" aria-label="星光动效（开场、云朵、小熊与流星拖尾）">
          <i aria-hidden="true"></i>
        </label>
      </aside>`;

    const motionToggle = view.querySelector("input");
    motionToggle.checked = effects;
    motionToggle.addEventListener("change", () => {
      effects = motionToggle.checked;
      view.removeAttribute("data-sb-intro");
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
