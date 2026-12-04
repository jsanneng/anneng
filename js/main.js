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
    image.src = (english ? "../" : "") + "images/" + (product.photo ?? product.img);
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

  setUpNavigation();
  setUpCatalog();
  showProduct();
  setUpInquiry();
  document.querySelector("[data-year]").textContent = new Date().getFullYear();
})();
