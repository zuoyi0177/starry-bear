window.__ModuleLoader__.load({
  id: "dsh-theme-starry-bear",
  factory: () => {
    const module = { exports: {} };
    const exports = module.exports;

    const PLUGIN_ID = "dsh-theme-starry-bear";
    const STYLE_ID = "dsh-theme-starry-bear/styles";
    const REFERENCE = "__REFERENCE_DATA_URI__";
    const STAR = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cpath d='M17 5q3-5 6 0l4 8 8 1q5 1 2 6l-6 6 1 8q0 5-5 3l-7-4-7 4q-5 2-5-3l1-8-6-6q-3-5 2-6l8-1z' fill='%23ffe88a' stroke='%23364763' stroke-width='2.7' stroke-linejoin='round'/%3E%3C/svg%3E";
    const SPARK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath d='M16 4v8m0 8v8M4 16h8m8 0h8' fill='none' stroke='%2326374e' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E";
    // Trimmed viewport regions of the transparent 1536×1024 atlas.
    const stickers = {
      spoon: [81, 89, 373, 373],
      peek: [581, 153, 337, 270],
      laptop: [1046, 107, 408, 340],
      hug: [115, 571, 310, 381],
      sleep: [549, 591, 410, 346],
      tea: [1077, 575, 362, 373]
    };

    function spriteRule(name, [x, y, width, height]) {
      return `.sb-${name}{aspect-ratio:${width}/${height};background-size:${153600 / width}% ${102400 / height}%;background-position:${100 * x / (1536 - width)}% ${100 * y / (1024 - height)}%}`;
    }

    const pair = (value) => ({ light: value, dark: value });
    const tokens = {
      "--dsw-alias-bg-base": pair("#edf5ff"),
      "--dsw-alias-bg-layer-1": pair("rgba(255, 255, 255, 0.90)"),
      "--dsw-alias-bg-layer-2": pair("rgba(248, 252, 255, 0.92)"),
      "--dsw-alias-bg-layer-3": pair("rgba(255, 255, 255, 0.96)"),
      "--dsw-alias-bg-module-platform": pair("#eef7ff"),
      "--dsw-alias-bg-multi-select": pair("#e8f4ff"),
      "--dsw-alias-bg-overlay": pair("rgba(255, 255, 255, 0.86)"),
      "--dsw-alias-border-l1": pair("rgba(126, 177, 224, 0.18)"),
      "--dsw-alias-border-l2": pair("rgba(126, 177, 224, 0.28)"),
      "--dsw-alias-border-l3": pair("rgba(101, 158, 211, 0.36)"),
      "--dsw-alias-border-l4": pair("rgba(101, 158, 211, 0.48)"),
      "--dsw-alias-brand-primary": pair("#75aee8"),
      "--dsw-alias-brand-primary-invert": pair("#ffffff"),
      "--dsw-alias-brand-text": pair("#3979b6"),
      "--dsw-alias-button-primary-fill": pair("#548fdd"),
      "--dsw-alias-button-primary-hover": pair("#377cca"),
      "--dsw-alias-button-primary-dimmed": pair("#dcecff"),
      "--dsw-alias-button-info-fill": pair("#82b8ed"),
      "--dsw-alias-button-info-hover": pair("#6da8e3"),
      "--dsw-alias-button-elevated-fill": pair("rgba(255, 255, 255, 0.92)"),
      "--dsw-alias-button-floating-fill": pair("rgba(255, 255, 255, 0.94)"),
      "--dsw-alias-button-floating-hover": pair("#e8f4ff"),
      "--dsw-alias-button-ghost-active-border": pair("#9bc5ed"),
      "--dsw-alias-button-ghost-active-fill": pair("#e7f3ff"),
      "--dsw-alias-button-ghost-active-hover": pair("#dcecff"),
      "--dsw-alias-interactive-bg-hover": pair("rgba(117, 174, 232, 0.10)"),
      "--dsw-alias-interactive-bg-hover-accent": pair("rgba(117, 174, 232, 0.18)"),
      "--dsw-alias-interactive-bg-hover-solid": pair("#eaf5ff"),
      "--dsw-alias-interactive-bg-active": pair("rgba(117, 174, 232, 0.22)"),
      "--dsw-alias-label-primary": pair("#24384c"),
      "--dsw-alias-label-primary-bluish": pair("#315f8d"),
      "--dsw-alias-label-secondary": pair("#58738d"),
      "--dsw-alias-label-tertiary": pair("#5f7791"),
      "--dsw-alias-label-caption": pair("#65798f"),
      "--dsw-alias-link": pair("#397fbe"),
      "--dsw-alias-markdown-code-block": pair("#fbfdff"),
      "--dsw-alias-markdown-code-block-banner": pair("#edf4ff"),
      "--dsw-alias-markdown-inline-code": pair("#f8fbff"),
      "--dsw-alias-markdown-tag": pair("#e7f3ff"),
      "--dsw-alias-markdown-citation": pair("#e6f2ff"),
      "--dsw-alias-scrollbar-bg-l1": pair("#cfe3f5"),
      "--dsw-alias-scrollbar-bg-l2": pair("#c4dcf1"),
      "--dsw-alias-scrollbar-hover-l1": pair("#a9cce9"),
      "--dsw-alias-scrollbar-hover-l2": pair("#98c0e1"),
      "--dsw-specific-bubble": pair("#fbfdff"),
      "--dsw-specific-bubble-highlight": pair("#eef6ff"),
      "--dsw-specific-input-major": pair("rgba(255, 255, 255, 0.94)"),
      "--dsw-specific-menu": pair("rgba(255, 255, 255, 0.94)"),
      "--dsw-specific-selector": pair("#edf7ff"),
      "--dsw-specific-sidebar-fill": pair("rgba(238, 247, 255, 0.94)"),
      "--dsw-specific-sidebar-nav-item-active": pair("#dceeff"),
      "--dsw-specific-sidebar-nav-item-active-accent": pair("#cce5ff"),
      "--dsw-specific-sidebar-nav-item-hover": pair("#e7f3ff"),
      "--dsw-specific-tip": pair("#edf7ff")
    };

    const css = `
      :root {
        --sb-type-page: 22px;
        --sb-type-section: 15px;
        --sb-type-body: 14px;
        --sb-type-control: 13px;
        --sb-type-caption: 12px;
        --sb-paper: rgba(255, 255, 255, .9);
        --sb-paper-line: #c2d7ef;
        --sb-focus-line: #659be0;
        --sb-sky:
          url("${SPARK}") 5% 18% / 14px no-repeat,
          url("${STAR}") 97% 30% / 18px no-repeat,
          url("${SPARK}") 96% 56% / 12px no-repeat,
          url("${STAR}") 5% 73% / 15px no-repeat,
          url("${SPARK}") 9% 88% / 10px no-repeat,
          url("${STAR}") 94% 96% / 14px no-repeat,
          radial-gradient(ellipse 8% 6% at 4% 100%, #ffffffb8 0 96%, transparent 100%),
          radial-gradient(ellipse 8% 8% at 11% 103%, #ffffffb0 0 96%, transparent 100%),
          radial-gradient(ellipse 13% 12% at 100% 104%, #f5faffc9 0 96%, transparent 100%),
          radial-gradient(ellipse 10% 8% at 89% 102%, #f5faffb9 0 96%, transparent 100%),
          linear-gradient(147deg, #fbfdff 0%, #eef7ff 38%, #dfedff 73%, #cfe3fc 100%);
      }
      body {
        color-scheme: light !important;
        background:
          radial-gradient(circle at 14% 16%, rgba(255, 222, 112, .52) 0 3px, transparent 4px),
          radial-gradient(circle at 82% 11%, rgba(255, 222, 112, .42) 0 2px, transparent 3px),
          radial-gradient(circle at 74% 76%, rgba(255, 222, 112, .34) 0 3px, transparent 4px),
          linear-gradient(145deg, #fafdff 0%, #edf7ff 52%, #f7fbff 100%) !important;
        background-attachment: fixed !important;
      }
      /* Version-scoped mapping to verified Harness 0.3.0-rc.1 surfaces. */
      .mP3x-q_frame {
        background:
          radial-gradient(ellipse at 50% 3%, #fff9 0, transparent 55%),
          linear-gradient(145deg, #e0efff 0%, #edf6ff 46%, #cbdff8 100%) !important;
      }
      .mP3x-q_mainPanel {
        position: relative;
        isolation: isolate;
        margin: 7px 9px 9px 5px;
        box-sizing: border-box;
        border: 1px solid #9cbde9;
        border-radius: 22px;
        background: var(--sb-sky) !important;
        box-shadow: 0 3px 14px #5f8cc51e, inset 0 0 0 1px #ffffffc9;
      }
      .mP3x-q_mainPanel[data-global-panel] > :not(.sb-mascot),
      .mP3x-q_mainPanel .olCj9W_page,
      .mP3x-q_mainPanel .V7pFBG_page {
        background: transparent !important;
        border-radius: inherit;
      }
      .mP3x-q_centerCol { background: transparent !important; }
      .mP3x-q_rightbarCol, .olCj9W_detail {
        background: linear-gradient(147deg, #f7fbff, #e3efff) !important;
      }
      .AnXs9G_panel {
        isolation: isolate;
        background: var(--sb-sky) !important;
      }
      .AnXs9G_options .RmVo8q_card {
        background: rgba(255, 255, 255, .73);
      }
      .mP3x-q_sidebarCol {
        background: linear-gradient(155deg, #f0f7ff, #e2effe 64%, #d9eaff) !important;
      }
      .mP3x-q_mainPanel, .AnXs9G_panel { font-size: var(--sb-type-body); }
      .olCj9W_pageHeading h1, .V7pFBG_pageTitle, .mP3x-q_mainPanel[data-global-panel] h1 {
        font-size: var(--sb-type-page); line-height: 1.3; font-weight: 650; letter-spacing: -.015em;
      }
      .AnXs9G_navTitle { font-size: 17px; line-height: 1.4; font-weight: 650; }
      .V7pFBG_groupTitle, .V7pFBG_sectionTitle, .m2i3Fa_sectionTitle, .RmVo8q_groupTitle {
        font-size: var(--sb-type-section); line-height: 1.45; font-weight: 630;
      }
      .olCj9W_headerAction, .an3WzG_tab, .V7pFBG_pageIntro, .AnXs9G_navCell {
        font-size: var(--sb-type-control);
      }
      .wtg9ga_newSessionLabel, .wtg9ga_panelTitle, .wnFoaW_title { font-size: var(--sb-type-body); line-height: 1.42; }
      .wnFoaW_time, .wnFoaW_timestamp { font-size: var(--sb-type-caption); line-height: 1.35; }
      .an3WzG_titleCluster { font-size: var(--sb-type-body); }
      .wtg9ga_brandIdentity::after {
        content: "";
        display: inline-block;
        flex: 0 0 15px;
        width: 15px;
        height: 15px;
        margin-inline-start: 6px;
        background: center / contain no-repeat url("${STAR}");
      }
      .wtg9ga_panelEntryActive {
        background: linear-gradient(135deg, #ffffff, #e7f2ff) !important;
        box-shadow: inset 3px 0 #80ade6, inset 0 0 0 1px #b3cfef;
        border-radius: 12px;
      }
      .wnFoaW_sessionRow.wnFoaW_selected, .AnXs9G_navCell.AnXs9G_active {
        background: linear-gradient(135deg, #ffffff, #e9f3ff) !important;
        box-shadow: inset 3px 0 #80ade6, inset 0 0 0 1px #b9d2ee;
      }
      .an3WzG_header {
        border-bottom: 1px solid #c1d7f0;
        background: linear-gradient(110deg, #ffffffa6, #e0efff76) !important;
        border-radius: 21px 21px 0 0;
      }
      .an3WzG_root {
        border-radius: inherit;
        background: transparent !important;
      }
      ._0b_jRq_bubble, .twcAya_card, .CZiK_q_block, .hSzSIW_root {
        box-shadow: inset 0 0 0 1px var(--sb-paper-line), 0 3px 9px #5c7fa117;
      }
      ._0b_jRq_bubble { background: linear-gradient(150deg, #fff, #f3f8ff) !important; }
      .twcAya_header {
        --dsl-code-block-background: #eff6ff;
        box-shadow: inset 0 -1px #d6e5f6, inset 0 1px #d3e2f4;
      }
      .mP3x-q_mainPanel :not(pre) > code:not([class]) {
        outline: 1px solid #d2e1f2;
      }
      .olCj9W_recommendationGrid { gap: 10px 14px; }
      .olCj9W_recommendation {
        background: linear-gradient(150deg, #fff, #f3f8ff) !important;
        box-shadow: inset 0 0 0 1px var(--sb-paper-line), 0 3px 8px #5c7fa112;
      }
      .olCj9W_recommendation:hover, .olCj9W_recommendation:focus-visible {
        background: #ffffff !important;
        box-shadow: inset 0 0 0 1px #78a8e4, 0 4px 11px #557caf24;
      }
      .olCj9W_recommendationTitle { font-size: var(--sb-type-body); font-weight: 650; }
      .V7pFBG_card {
        background: var(--sb-paper);
        box-shadow: inset 0 0 0 1px #d2e1f3, 0 2px 6px #5c7fa10d;
      }
      .mP3x-q_mainPanel .olCj9W_searchField {
        background: #fbfdff !important;
        box-shadow: inset 0 0 0 1px var(--sb-paper-line);
      }
      .mP3x-q_mainPanel .olCj9W_searchField input {
        background: transparent !important;
      }
      .mP3x-q_mainPanel [role="tab"][aria-selected="true"] {
        color: #245b9d; font-weight: 650;
      }
      [data-composer-card] {
        border-radius: 20px !important;
        background: linear-gradient(150deg, #fff 20%, #f1f8ff) !important;
        box-shadow: inset 0 0 0 1px #aacaf0, 0 7px 22px #557aab26 !important;
      }
      [data-composer-card]:focus-within {
        box-shadow: inset 0 0 0 1.5px var(--sb-focus-line), 0 7px 24px #557aab3b !important;
      }
      :root { --sb-art:url("${REFERENCE}"); }
      :root { --sb-star:url("${STAR}"); --sb-spark:url("${SPARK}"); }
      .sb-decor { pointer-events: none; user-select: none; }
      .sb-sticker { display: block; flex: none; background-image: var(--sb-art); background-repeat: no-repeat; }
      ${Object.entries(stickers).map(([name, box]) => spriteRule(name, box)).join("\n")}
      .sb-cloud-card {
        display: flex; flex: none; align-items: flex-end; justify-content: center; gap: 12px;
        box-sizing: border-box; border: 1px solid #bad1f0; border-radius: 17px;
        box-shadow: inset 0 1px 1px #fff, 0 4px 12px #6f97ca22;
        background:
          url("${STAR}") 8% 27% / 20px no-repeat,
          url("${STAR}") 93% 58% / 15px no-repeat,
          url("${SPARK}") 18% 58% / 14px no-repeat,
          url("${SPARK}") 84% 18% / 11px no-repeat,
          radial-gradient(ellipse at 5% 113%, #fff 0 40%, transparent 41%),
          radial-gradient(ellipse at 84% 122%, #e1edfd 0 50%, transparent 51%),
          linear-gradient(150deg,#f3f8ff,#dae9fd);
      }
      .sb-sidebar { height: 125px; margin: 3px 4px 8px; padding-bottom: 7px; }
      .sb-sidebar .sb-sticker { width: 109px; }
      .sb-mascot {
        position: absolute; z-index: 3; inset: 7px clamp(145px, 17%, 245px) auto auto;
        display: flex; align-items: center; gap: 8px;
      }
      .sb-mascot::before {
        content: ""; flex: none; width: 17px; height: 17px; margin-top: 17px;
        background: var(--sb-star) center/contain no-repeat;
      }
      .sb-mascot .sb-sticker { width: clamp(72px, 7.8vw, 103px); transform-origin: 55% 89%; }
      .mP3x-q_mainPanel[data-global-panel] > .sb-mascot { right: clamp(175px, 23%, 270px); }
      .AnXs9G_panel .sb-mascot { right: clamp(155px, 24%, 225px); top: 8px; }
      .AnXs9G_panel .sb-mascot .sb-sticker { width: 79px; }
      .sb-desktop {
        position: fixed; z-index: 220; right: var(--sb-bear-right, 8px); bottom: var(--sb-bear-bottom, 13px);
        width: var(--sb-bear-size, 95px); padding: 0;
        filter: drop-shadow(0 3px 3px #7197cb26);
      }
      body:has(.AnXs9G_panel) .sb-desktop { display: none; }
      .sb-desktop .sb-sticker { width: 100%; }
      .wtg9ga_newSession {
        border: 1px solid #adc9ee !important; border-radius: 14px !important;
        background: linear-gradient(#fff,#eaf3ff) !important; color: #183457 !important;
        box-shadow: 0 2px 6px #608bc31e;
      }
      .wtg9ga_newSession:hover { background: linear-gradient(#edf6ff,#d7eaff) !important; }
      button.GRgSLq_primary:not(:disabled), .GRgSLq_primary button:not(:disabled), button.O0EOaW_primary:not(:disabled) {
        background: linear-gradient(#74acf0,#4688da) !important;
        color: white !important; border-radius: 999px !important;
        box-shadow: inset 0 1px #fff5, 0 2px 5px #4885ce30;
      }
      button.GRgSLq_primary:not(:disabled):hover, .GRgSLq_primary button:not(:disabled):hover,
      button.O0EOaW_primary:not(:disabled):hover { background: linear-gradient(#62a0ea,#3777c9) !important; }
      [data-composer-card] { position: relative; }
      [data-composer-card]::after {
        content: ""; position: absolute; top: -11px; right: 22px; width: 19px; height: 19px;
        pointer-events: none; background: center / contain no-repeat url("${STAR}");
      }
      .sb-meteor {
        position: fixed; inset: 0; width: 100%; height: 100%;
        z-index: 2147483000; pointer-events: none;
      }
      body[data-sb-pointer], body[data-sb-pointer] * { cursor: none !important; }
      [role="dialog"], [role="menu"], [role="listbox"], [role="tooltip"] {
        border-radius: 18px !important;
        border-color: rgba(117, 174, 232, .24) !important;
        box-shadow: 0 12px 32px rgba(61, 113, 160, .13) !important;
        backdrop-filter: blur(18px) saturate(1.08);
      }
      [role="dialog"], [role="menu"], [role="listbox"] {
        background-color: rgba(255, 255, 255, .88) !important;
      }
      @media (max-width: 660px) {
        .mP3x-q_mainPanel { margin: 0; border-radius: 0; border: 0; }
        .an3WzG_header { border-radius: 0; }
        .sb-mascot { display: none; }
      }
      /* WELCOME_CSS */
    `;

    /* WELCOME_CODE */

    function mountComposerBear() {
      let main;
      let composer;
      let card;
      let frame = 0;
      let sizeObserver;

      function sync() {
        frame = 0;
        const nextMain = document.querySelector(".mP3x-q_mainPanel");
        const conversation = nextMain?.querySelector(".an3WzG_root:not(:has(.an3WzG_composerHero))");
        const nextComposer = conversation?.querySelector("[data-composer-card]");
        if (nextMain !== main || nextComposer !== composer) {
          card?.remove();
          card = undefined;
          sizeObserver?.disconnect();
          main = nextMain;
          composer = nextComposer;
          if (main && composer) {
            card = document.createElement("div");
            card.className = "sb-decor sb-desktop";
            card.setAttribute("aria-hidden", "true");
            const bear = document.createElement("span");
            bear.className = "sb-sticker sb-laptop";
            card.append(bear);
            document.body.append(card);
            sizeObserver ||= new ResizeObserver(queue);
            sizeObserver.observe(main);
            sizeObserver.observe(composer);
          }
        }
        if (!card) return;
        const panelBox = main.getBoundingClientRect();
        const inputBox = composer.getBoundingClientRect();
        const gutter = Math.max(0, panelBox.right - inputBox.right);
        const roomBeside = gutter >= 72;
        const size = roomBeside ? Math.min(103, gutter - 13) : 57;
        const bottom = roomBeside ? Math.max(14, window.innerHeight - inputBox.bottom + 4)
          : Math.max(15, window.innerHeight - inputBox.top + 9);
        const right = Math.max(8, window.innerWidth - panelBox.right + 8);
        card.style.setProperty("--sb-bear-size", `${Math.round(size)}px`);
        card.style.setProperty("--sb-bear-bottom", `${Math.round(bottom)}px`);
        card.style.setProperty("--sb-bear-right", `${Math.round(right)}px`);
      }

      function queue() {
        if (!frame) frame = requestAnimationFrame(sync);
      }
      const observer = new MutationObserver(queue);
      observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-global-panel", "data-conversation-session"] });
      window.addEventListener("resize", queue);
      sync();
      return () => {
        if (frame) cancelAnimationFrame(frame);
        observer.disconnect();
        window.removeEventListener("resize", queue);
        sizeObserver?.disconnect();
        card?.remove();
      };
    }

    function mountPageMascot() {
      let frame = 0;
      let panel;
      let surface;
      let screen;
      let mascot;
      let animation;
      const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      function sync() {
        frame = 0;
        const target = document.querySelector(".AnXs9G_panel") || document.querySelector(".mP3x-q_mainPanel");
        if (!target) {
          animation?.cancel();
          mascot?.remove();
          panel = surface = screen = mascot = animation = undefined;
          return;
        }
        const mounted = Array.from(target.children).find(child => child !== mascot);
        const session = target.querySelector("[data-conversation-session]")?.getAttribute("data-conversation-session");
        const tab = target.querySelector('.an3WzG_tabs [aria-selected="true"], .V7pFBG_page [role="tab"][aria-selected="true"], .olCj9W_page [role="tab"][aria-selected="true"], .AnXs9G_nav .AnXs9G_active');
        const view = [target.hasAttribute("data-global-panel"), session || "", tab?.textContent.trim() || ""].join("|");
        const changed = Boolean(panel) && (panel !== target || surface !== mounted || screen !== view);

        if (panel !== target || mascot?.parentNode !== target) {
          animation?.cancel();
          mascot?.remove();
          mascot = document.createElement("div");
          mascot.className = "sb-decor sb-mascot";
          mascot.setAttribute("aria-hidden", "true");
          const bear = document.createElement("span");
          bear.className = "sb-sticker sb-peek";
          mascot.append(bear);
          target.append(mascot);
        }
        panel = target;
        surface = mounted;
        screen = view;

        if (changed && !reducedMotion() && !document.body.hasAttribute("data-sb-motion-off")) {
          animation?.cancel();
          animation = mascot.firstElementChild.animate([
            { transform: "translateY(0) rotate(0)" },
            { transform: "translateY(-5px) rotate(-3deg)", offset: .44 },
            { transform: "translateY(1px) rotate(1deg)", offset: .76 },
            { transform: "translateY(0) rotate(0)" }
          ], { duration: 340, easing: "ease-in-out" });
        }
      }

      const observer = new MutationObserver(() => {
        if (!frame) frame = requestAnimationFrame(sync);
      });
      observer.observe(document.body, {
        childList: true, subtree: true, attributes: true,
        attributeFilter: ["data-global-panel", "data-conversation-session", "aria-selected", "aria-current"]
      });
      sync();
      return () => {
        observer.disconnect();
        if (frame) cancelAnimationFrame(frame);
        animation?.cancel();
        mascot?.remove();
      };
    }

    function mountDecorations() {
      const placements = [["[data-sidebar-scrollport] .wtg9ga_panelList", "sb-sidebar sb-cloud-card", ["spoon"]]];
      const cards = new Map();

      function sync() {
        for (const [selector, classes, poses] of placements) {
          const target = document.querySelector(selector);
          const previous = cards.get(selector);
          if (previous && previous.parentNode === target) continue;
          previous?.remove();
          cards.delete(selector);
          if (!target) continue;

          const card = document.createElement("div");
          card.className = `sb-decor ${classes}`;
          card.setAttribute("aria-hidden", "true");
          for (const pose of poses) {
            const image = document.createElement("span");
            image.className = `sb-sticker sb-${pose}`;
            card.append(image);
          }
          target.prepend(card);
          cards.set(selector, card);
        }
      }

      const observer = new MutationObserver(sync);
      observer.observe(document.body, { childList: true, subtree: true });
      sync();
      return () => {
        observer.disconnect();
        for (const card of cards.values()) card.remove();
      };
    }

    function mountMeteorCursor() {
      const canvas = document.createElement("canvas");
      const paint = canvas.getContext("2d");
      if (!paint) return;
      const body = document.body;
      const signal = new AbortController();
      const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
      const trailDuration = 435;
      let points = [];
      let head = null;
      let frame = 0;
      let width = 0;
      let height = 0;
      canvas.className = "sb-meteor";
      canvas.setAttribute("aria-hidden", "true");
      body.append(canvas);

      function star(x, y, radius, fill, outline = false) {
        paint.beginPath();
        for (let corner = 0; corner < 10; corner++) {
          const angle = corner * Math.PI / 5 - Math.PI / 2;
          const length = radius * (corner % 2 ? 0.5 : 1);
          const px = x + Math.cos(angle) * length;
          const py = y + Math.sin(angle) * length;
          if (corner === 0) paint.moveTo(px, py);
          else paint.lineTo(px, py);
        }
        paint.closePath();
        paint.fillStyle = fill;
        paint.fill();
        if (outline) {
          paint.lineWidth = 1.7;
          paint.lineJoin = "round";
          paint.strokeStyle = "#243550";
          paint.stroke();
        }
      }

      function render(now) {
        frame = 0;
        paint.clearRect(0, 0, width, height);
        points = body.hasAttribute("data-sb-motion-off") ? [] : points.filter(point => now - point.at < trailDuration);
        for (let index = 1; index < points.length; index++) {
          const before = points[index - 1];
          const point = points[index];
          const next = points[index + 1] || point;
          const opacity = Math.max(0, 1 - (now - point.at) / trailDuration) ** 1.7;
          const taper = Math.min(1, index / 7);
          if (Math.hypot(point.x - before.x, point.y - before.y) > 115) continue;
          paint.beginPath();
          paint.moveTo(index === 1 ? before.x : (before.x + point.x) / 2, index === 1 ? before.y : (before.y + point.y) / 2);
          paint.quadraticCurveTo(point.x, point.y, (point.x + next.x) / 2, (point.y + next.y) / 2);
          paint.lineCap = "round";
          paint.lineWidth = 1 + 9 * taper * opacity;
          paint.strokeStyle = `rgba(143,194,252,${opacity * 0.24})`;
          paint.shadowColor = "#a5ceff";
          paint.shadowBlur = 8;
          paint.stroke();
          paint.shadowBlur = 0;
          paint.lineWidth = 0.8 + 2.4 * taper * opacity;
          paint.strokeStyle = `rgba(255,235,158,${opacity * 0.68})`;
          paint.stroke();
          if (index % 3 === 0) {
            const age = (now - point.at) / trailDuration;
            const bend = Math.sin(point.x * .19 + point.y * .15) * (3 + 12 * age);
            star(point.x + bend, point.y + 13 * age, 1 + opacity * 2, `rgba(252,213,106,${opacity * 0.75})`);
          }
        }
        if (head) star(head.x, head.y, 10, "#ffe889", true);
        if (points.length) frame = requestAnimationFrame(render);
      }

      function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        const scale = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.ceil(width * scale);
        canvas.height = Math.ceil(height * scale);
        paint.setTransform(scale, 0, 0, scale, 0, 0);
        clear();
      }

      function clear() {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        head = null;
        points = [];
        body.removeAttribute("data-sb-pointer");
        paint.clearRect(0, 0, width, height);
      }

      function move(event) {
        if (event.pointerType !== "mouse" || event.target?.closest?.(
          'input:not([type="button"]):not([type="checkbox"]), textarea, [contenteditable="true"], [role="separator"], iframe'
        )) {
          clear();
          return;
        }
        const at = performance.now();
        const previousHead = head;
        head = { x: event.clientX, y: event.clientY, at };
        if (!motion.matches && !body.hasAttribute("data-sb-motion-off")) {
          const previous = points.at(-1);
          if (!previous || Math.hypot(head.x - previous.x, head.y - previous.y) >= 3) {
            if (!previous && previousHead) {
              const dx = previousHead.x - head.x;
              const dy = previousHead.y - head.y;
              const distance = Math.hypot(dx, dy);
              if (distance > 3) {
                const length = Math.min(1, 65 / distance);
                for (let step = 5; step >= 1; step--) {
                  const fraction = length * step / 5;
                  points.push({ x: head.x + dx * fraction, y: head.y + dy * fraction, at: at - step * 21 });
                }
              }
            }
            points.push(head);
            if (points.length > 24) points.shift();
          }
        }
        body.setAttribute("data-sb-pointer", "");
        if (!frame) frame = requestAnimationFrame(render);
      }

      resize();
      window.addEventListener("pointermove", move, { passive: true, capture: true, signal: signal.signal });
      window.addEventListener("resize", resize, { signal: signal.signal });
      window.addEventListener("blur", clear, { signal: signal.signal });
      document.documentElement.addEventListener("pointerleave", clear, { signal: signal.signal });
      motion.addEventListener("change", clear, { signal: signal.signal });
      return () => {
        signal.abort();
        clear();
        canvas.remove();
      };
    }

    exports.inject = ["theme"];
    exports.apply = (ctx) => {
      ctx.effect(() => ctx.theme.overrideTokens(PLUGIN_ID, tokens), "Starry Bear theme tokens");
      ctx.effect(() => {
        const old = document.querySelector(`style[data-plugin-css="${STYLE_ID}"]`);
        old?.remove();
        const style = document.createElement("style");
        style.dataset.plugin = PLUGIN_ID;
        style.dataset.pluginCss = STYLE_ID;
        style.textContent = css;
        document.head.appendChild(style);
        return () => style.remove();
      }, "Starry Bear decorative styles");
      ctx.effect(mountDecorations, "Starry Bear reference stickers");
      ctx.effect(mountPageMascot, "Starry Bear page mascot");
      ctx.effect(mountComposerBear, "Starry Bear composer mascot");
      ctx.effect(mountWelcome, "Starry Bear welcome workspace");
      ctx.effect(mountMeteorCursor, "Starry Bear meteor cursor");
    };

    return module.exports;
  }
});

//# sourceURL=dsh-theme-starry-bear/client.js
