(() => {
  "use strict";

  const english = document.documentElement.lang === "en";
  const localize = (zh, en) => english ? en : zh;
  const value = (product, key) => product[english ? key + "En" : key];
  const params = new URLSearchParams(window.location.search);
  const productGroups = {
    "除尘设备": "dust",
    "VOCs 净化": "vocs",
    "输送设备": "handling",
    "粉碎设备": "handling",
    "装卸设备": "handling",
    "配套设备": "handling",
    "控制系统": "controls",
    "配件": "controls"
  };

  function setUpNavigation() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("main-nav");
    const header = toggle.closest(".header");
    const viewport = window.matchMedia("(max-width: 720px)");

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    }

    toggle.hidden = false;
    header.classList.add("menu-enabled");
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") === "false"));
    header.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    viewport.addEventListener("change", () => setOpen(false));
  }

  function setUpCatalog() {
    const catalog = document.querySelector("[data-catalog]");
    if (!catalog) return;

    const search = catalog.querySelector('input[type="search"]');
    const buttons = [...catalog.querySelectorAll("[data-category]")];
    const groups = [...catalog.querySelectorAll("[data-catalog-group]")].map((section) => ({
      section,
      cards: [...section.querySelectorAll("[data-product-card]")].map((card) => ({
        card,
        terms: card.textContent.toLowerCase() + " " + new URL(card.querySelector("a").href).searchParams.get("id")
      }))
    }));
    const result = catalog.querySelector("[data-result]");
    const empty = catalog.querySelector("[data-empty]");

    function update() {
      const category = buttons.find((button) => "#" + button.dataset.category === window.location.hash)?.dataset.category ?? "all";
      const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      let count = 0;

      for (const { section, cards } of groups) {
        let visible = 0;
        for (const { card, terms } of cards) {
          const matches = (category === "all" || category === section.id) && words.every((word) => terms.includes(word));
          card.hidden = !matches;
          if (matches) visible++;
        }
        section.hidden = visible === 0;
        count += visible;
      }

      for (const button of buttons) {
        if (button.dataset.category === category) button.setAttribute("aria-current", "true");
        else button.removeAttribute("aria-current");
      }

      result.textContent = localize("共 " + count + " 款设备", count + (count === 1 ? " product" : " products"));
      empty.hidden = count !== 0;
    }

    catalog.querySelector(".search-box").hidden = false;
    result.hidden = false;
    search.addEventListener("input", update);
    window.addEventListener("hashchange", update);
    catalog.querySelector("[data-clear]").addEventListener("click", () => {
      search.value = "";
      if (window.location.hash) history.replaceState(null, "", window.location.pathname + window.location.search);
      update();
      search.focus();
    });
    update();
  }

  function element(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content) node.textContent = content;
    return node;
  }

  function link(url, className, label) {
    const node = element("a", className, label);
    node.href = url;
    return node;
  }

  function setUpSwipeGalleries() {
    const mobile = window.matchMedia("(max-width: 720px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    for (const gallery of document.querySelectorAll("[data-scroll-gallery]")) {
      const track = gallery.querySelector("[data-gallery-track]");
      const slides = [...track.children];
      const tools = element("div", "gallery-controls");
      const dots = element("div", "gallery-dots");
      const position = element("span", "gallery-position");
      const hint = gallery.querySelector(".gallery-hint");
      let current = -1;
      let frame = 0;

      function slideOffset(slide) {
        return Math.min(slide.offsetLeft - slides[0].offsetLeft, track.scrollWidth - track.clientWidth);
      }

      function update() {
        frame = 0;
        if (!mobile.matches) return;
        const offsets = slides.map(slideOffset);
        const closest = offsets.reduce((best, offset, index) =>
          Math.abs(track.scrollLeft - offset) < Math.abs(track.scrollLeft - offsets[best]) ? index : best, 0);
        if (closest === current) return;

        buttons[current]?.removeAttribute("aria-current");
        current = closest;
        buttons[current].setAttribute("aria-current", "true");
        position.textContent = (current + 1) + " / " + slides.length;
      }

      const buttons = slides.map((slide, index) => {
        const button = element("button", "gallery-dot");
        button.type = "button";
        button.setAttribute("aria-label", localize(
          "第 " + (index + 1) + " 项，共 " + slides.length + " 项",
          "Item " + (index + 1) + " of " + slides.length
        ));
        button.addEventListener("click", () => {
          track.scrollTo({ left: slideOffset(slide), behavior: reducedMotion.matches ? "auto" : "smooth" });
        });
        return button;
      });

      function syncLayout() {
        if (mobile.matches) {
          track.tabIndex = 0;
          track.setAttribute("aria-describedby", hint.id);
          update();
        } else {
          track.removeAttribute("tabindex");
          track.removeAttribute("aria-describedby");
        }
      }

      function scheduleUpdate() {
        if (!frame) frame = requestAnimationFrame(update);
      }

      dots.append(...buttons);
      tools.append(dots, position);
      gallery.append(tools);
      track.addEventListener("scroll", scheduleUpdate, { passive: true });
      window.addEventListener("resize", scheduleUpdate, { passive: true });
      mobile.addEventListener("change", syncLayout);
      syncLayout();
    }
  }

  function setUpProjectViewer() {
    const links = [...document.querySelectorAll("[data-case-photo]")];
    if (!links.length || typeof HTMLDialogElement === "undefined" ||
        typeof HTMLDialogElement.prototype.showModal !== "function") return;

    const dialog = element("dialog", "photo-dialog");
    const title = element("h2", "sr-only", localize("项目照片", "Project photos"));
    const close = element("button", "photo-close", localize("关闭", "Close"));
    const figure = element("figure", "photo-figure");
    const image = element("img", "photo-full");
    const caption = element("figcaption", "photo-caption");
    const controls = element("div", "photo-controls");
    const previous = element("button", "button outline-light", localize("上一张", "Previous"));
    const next = element("button", "button outline-light", localize("下一张", "Next"));
    const position = element("span", "photo-position");
    let current = -1;
    let opener;
    let touchStart;

    title.id = "project-viewer-title";
    dialog.setAttribute("aria-labelledby", title.id);
    close.type = previous.type = next.type = "button";
    close.setAttribute("autofocus", "");
    caption.setAttribute("aria-live", "polite");
    image.alt = "";
    image.draggable = false;

    function showPhoto(index) {
      if (index < 0 || index >= links.length || index === current) return;
      current = index;
      image.src = links[current].href;
      caption.textContent = links[current].querySelector("img").alt;
      position.textContent = (current + 1) + " / " + links.length;
      previous.setAttribute("aria-disabled", String(current === 0));
      next.setAttribute("aria-disabled", String(current === links.length - 1));
    }

    function bindPhotoButton(button, activate) {
      let press;
      let handledTap = false;
      button.addEventListener("pointerdown", (event) => {
        handledTap = false;
        press = event.pointerType === "touch" && event.isPrimary ? event : undefined;
      });
      button.addEventListener("pointerup", (event) => {
        if (press?.pointerId !== event.pointerId) return;
        const distance = Math.hypot(press.clientX - event.clientX, press.clientY - event.clientY);
        press = undefined;
        if (distance < 12) {
          handledTap = true;
          activate();
        }
      });
      button.addEventListener("pointercancel", () => { press = undefined; });
      button.addEventListener("click", (event) => {
        if (!handledTap || event.detail === 0) activate();
        handledTap = false;
      });
    }

    for (const [index, photo] of links.entries()) {
      photo.setAttribute("aria-haspopup", "dialog");
      photo.addEventListener("click", (event) => {
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        opener = photo;
        showPhoto(index);
        dialog.showModal();
        document.documentElement.classList.add("photo-dialog-open");
      });
    }

    bindPhotoButton(close, () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      document.documentElement.classList.remove("photo-dialog-open");
      opener?.focus({ preventScroll: true });
      touchStart = undefined;
    });
    bindPhotoButton(previous, () => showPhoto(current - 1));
    bindPhotoButton(next, () => showPhoto(current + 1));
    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        showPhoto(current + (event.key === "ArrowLeft" ? -1 : 1));
      }
    });
    image.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "touch" && event.isPrimary) {
        touchStart = { x: event.clientX, y: event.clientY };
      }
    });
    image.addEventListener("pointercancel", () => { touchStart = undefined; });
    image.addEventListener("pointerup", (event) => {
      if (!touchStart || event.pointerType !== "touch" || !event.isPrimary) return;
      const horizontal = event.clientX - touchStart.x;
      const vertical = event.clientY - touchStart.y;
      touchStart = undefined;
      if (Math.abs(horizontal) > 45 && Math.abs(horizontal) > 1.5 * Math.abs(vertical)) {
        showPhoto(current + (horizontal < 0 ? 1 : -1));
      }
    });

    controls.append(previous, position, next);
    figure.append(image, caption);
    dialog.append(title, close, figure, controls);
    document.body.append(dialog);
  }

  function showProduct() {
    const view = document.querySelector("[data-product-detail]");
    if (!view) return;

    const product = getProduct(params.get("id"));
    if (!product) {
      const empty = element("div", "empty-state");
      empty.append(
        element("h1", "", localize("未找到该产品", "Product not found")),
        element("p", "", localize("请返回产品中心查看设备。", "Return to the catalog to find equipment.")),
        link("products.html", "button outline", localize("返回产品中心", "Back to catalog"))
      );
      view.replaceChildren(empty);
      return;
    }

    const id = product.id;
    const name = value(product, "name");
    const category = productGroups[product.tag];
    document.title = name + localize("｜江苏安能环保", " | Anneng Environmental");
    document.querySelector('meta[name="description"]').content = value(product, "short");
    document.querySelector("[data-detail-crumb]").textContent = "/ " + name;
    document.getElementById("language-link").search = new URLSearchParams({ id }).toString();

    const photo = element("figure", "detail-photo");
    const image = element("img");
    image.src = (english ? "../" : "") + "images/" + (product.detailPhoto ?? product.photo ?? product.img);
    image.alt = name;
    photo.append(image);

    const actions = element("div", "actions");
    const query = new URLSearchParams({ product: id });
    actions.append(
      link("contact.html?" + query + "#inquiry", "button primary", localize("咨询该设备", "Inquire about this equipment")),
      link("products.html#" + category, "button outline", localize("浏览同类产品", "Browse this category"))
    );
    if (id === "baghouse") {
      actions.append(link((english ? "../" : "") + "dust-collector-3d/", "button outline",
        localize("查看 3D 结构与规格", "3D view and specifications (Chinese)")));
    }

    const copy = element("div", "detail-copy");
    copy.append(
      element("p", "product-type", value(product, "tag")),
      element("h1", "", name),
      element("p", "detail-summary", value(product, "short")),
      actions
    );
    const heading = element("div", "detail-grid");
    heading.append(photo, copy);

    const details = element("section", "detail-body");
    details.append(
      element("h2", "", localize("设备说明", "Equipment overview")),
      element("p", "", value(product, "desc"))
    );
    view.replaceChildren(heading, details);
  }

  function setUpInquiry() {
    const form = document.getElementById("inquiry-form");
    if (!form) return;

    const fields = form.elements;
    const status = form.querySelector("[data-inquiry-status]");
    const fallback = form.querySelector("[data-copy-fallback]");
    const product = getProduct(params.get("product"));
    if (product) {
      fields.interest.value = productGroups[product.tag] ?? "";
      const info = document.querySelector("[data-inquiry-product]");
      info.textContent = localize("咨询设备：", "Equipment: ") + value(product, "name");
      info.hidden = false;
      document.getElementById("language-link").search = new URLSearchParams({ product: product.id }).toString();
      document.getElementById("language-link").hash = "inquiry";
    }

    function check() {
      for (const field of [fields.name, fields.contact, fields.requirements]) {
        const message = field.value.trim() ? "" : localize("请填写此项。", "Please complete this field.");
        field.setCustomValidity(message);
      }
      return form.reportValidity();
    }

    function inquiryText() {
      const interest = fields.interest.value ? fields.interest.selectedOptions[0].textContent : "";
      return [
        localize("姓名或公司：", "Name or company: ") + fields.name.value.trim(),
        localize("电话或邮箱：", "Phone or email: ") + fields.contact.value.trim(),
        interest && localize("咨询方向：", "Product category: ") + interest,
        product && localize("咨询设备：", "Equipment: ") + value(product, "name"),
        localize("项目需求：", "Project requirements: ") + "\r\n" + fields.requirements.value.trim()
      ].filter(Boolean).join("\r\n");
    }

    form.addEventListener("input", (event) => {
      event.target.setCustomValidity?.("");
      status.textContent = "";
      fallback.hidden = true;
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!check()) return;
      const subject = localize("安能环保项目询盘", "Anneng project inquiry");
      const to = "mailto:1598385417@qq.com?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(inquiryText());
      status.textContent = localize(
        "请在打开的邮件应用中确认并发送。若邮件应用未打开，可复制询盘内容。",
        "Confirm and send the draft in your email app. If the app does not open, copy the inquiry instead."
      );
      window.location.href = to;
    });

    form.querySelector("[data-copy]").addEventListener("click", async () => {
      if (!check()) return;
      const text = localize("收件人：", "To: ") + "1598385417@qq.com\r\n\r\n" + inquiryText();
      try {
        await navigator.clipboard.writeText(text);
        fallback.hidden = true;
        status.textContent = localize("已复制询盘内容。", "Inquiry copied.");
      } catch {
        fallback.value = text;
        fallback.hidden = false;
        fallback.focus();
        fallback.select();
        status.textContent = localize("请复制下方已选中的询盘内容。", "Copy the selected inquiry text below.");
      }
    });

    form.hidden = false;
  }

  function setUpScrollEntrance() {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sections = document.querySelectorAll([
      ".section-heading", ".catalog-group .product-card", ".scroll-gallery", ".editorial",
      ".detail-body", ".workshop-photo", ".about-photos", ".cert-grid", ".contact-info", ".consult-layout"
    ].join(", "));
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRect.height === 0) continue;
        entry.target.classList.add("scroll-entered");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -8% 0px" });

    for (const section of sections) {
      const bounds = section.getBoundingClientRect();
      const initiallyVisible = bounds.height > 0 && bounds.top < window.innerHeight && bounds.bottom > 0;
      if (!initiallyVisible) observer.observe(section);
    }
  }

  setUpNavigation();
  setUpCatalog();
  showProduct();
  setUpInquiry();
  setUpSwipeGalleries();
  setUpProjectViewer();
  document.querySelector("[data-year]").textContent = new Date().getFullYear();
  setUpScrollEntrance();
})();
