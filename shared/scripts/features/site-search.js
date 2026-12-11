(() => {
  const createElement = (tagName, className, textContent) => {
    const element = document.createElement(tagName);
    element.className = className;

    if (textContent) {
      element.textContent = textContent;
    }

    return element;
  };

  const siteHeader = document.querySelector(".site-header");

  if (!(siteHeader instanceof HTMLElement)) {
    return;
  }

  const siteRootPath = new URL("../../../", document.currentScript.src)
    .pathname;
  const currentPagePath = window.location.pathname.replace(/index\.html$/, "");
  const isLandingPage = currentPagePath === siteRootPath;
  const LANDING_SEARCH_TRIGGER_CLASS =
    "inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-slate-100 px-3 text-sm text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:w-64 sm:justify-start lg:w-72";
  const INNER_PAGE_SEARCH_TRIGGER_CLASS =
    "inline-flex h-11 w-11 items-center justify-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-600 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:w-[min(20rem,45vw)] sm:justify-start sm:px-4";

  const triggerContainer = createElement(
    "div",
    isLandingPage
      ? "ml-auto flex items-center md:ml-0"
      : "ml-auto flex items-center md:ml-4",
  );
  const trigger = createElement(
    "button",
    isLandingPage
      ? LANDING_SEARCH_TRIGGER_CLASS
      : INNER_PAGE_SEARCH_TRIGGER_CLASS,
  );
  trigger.type = "button";
  trigger.setAttribute("aria-label", "Search manual");

  const searchIcon = createElement(
    "i",
    `bx bx-search ${isLandingPage ? "text-base text-slate-500" : "text-lg text-slate-500"}`,
  );
  searchIcon.setAttribute("aria-hidden", "true");
  trigger.append(searchIcon);

  const searchLabel = createElement(
    "span",
    "hidden whitespace-nowrap sm:inline",
    "Search manual",
  );
  trigger.append(searchLabel);

  const shortcutClass = isLandingPage
    ? "ml-auto hidden whitespace-nowrap rounded-md bg-white px-1.5 py-0.5 text-[11px] font-medium text-slate-500 md:inline"
    : "ml-auto hidden whitespace-nowrap rounded bg-white px-2 py-1 text-xs font-medium text-slate-600 sm:inline";
  const shortcut = createElement("kbd", shortcutClass, "Ctrl K");
  trigger.append(shortcut);

  triggerContainer.append(trigger);

  const navigation = siteHeader.querySelector('[aria-label="Primary"]');
  if (navigation) {
    navigation.parentElement.insertBefore(
      triggerContainer,
      navigation.nextSibling,
    );
  } else {
    siteHeader.append(triggerContainer);
  }

  const searchBackdrop = createElement(
    "div",
    "fixed inset-x-0 bottom-0 z-30 bg-slate-950/40 backdrop-blur-sm",
  );
  searchBackdrop.hidden = true;
  searchBackdrop.setAttribute("aria-hidden", "true");
  document.body.append(searchBackdrop);

  const dialog = createElement(
    "dialog",
    "fixed left-1/2 top-24 m-0 max-h-[80vh] w-[calc(100%-2rem)] max-w-[60rem] -translate-x-1/2 overflow-hidden rounded-xl border-0 bg-white p-5 text-slate-900 shadow-2xl backdrop:bg-transparent backdrop:backdrop-blur-none",
  );
  dialog.setAttribute("aria-labelledby", "site-search-title");

  const searchPanel = createElement("div", "flex flex-col gap-5");
  const inputWrapper = createElement("div", "flex items-center gap-3");
  const inputIcon = createElement("i", "bx bx-search text-2xl text-slate-400");
  inputIcon.setAttribute("aria-hidden", "true");
  const input = createElement(
    "input",
    "h-12 min-w-0 flex-1 border-0 bg-transparent text-lg outline-none placeholder:text-slate-400",
  );
  input.type = "search";
  input.placeholder = "Search page or section";
  input.setAttribute("aria-label", "Search page or section");

  const closeButton = createElement(
    "button",
    "grid size-11 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-500 transition hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700",
  );
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "Close search");
  const closeIcon = createElement("i", "bx bx-x text-2xl");
  closeIcon.setAttribute("aria-hidden", "true");
  closeButton.append(closeIcon);

  inputWrapper.append(inputIcon, input, closeButton);
  const dialogTitle = createElement("h2", "sr-only", "Search manual");
  dialogTitle.id = "site-search-title";
  const searchDescription = createElement(
    "p",
    "text-base text-slate-600",
    "Search page titles and descriptions.",
  );
  const resultStatus = createElement(
    "p",
    "text-base text-slate-600",
    "Type at least 2 characters.",
  );
  searchPanel.append(inputWrapper);

  const resultRegion = createElement(
    "div",
    "mt-4 max-h-[60vh] overflow-y-auto",
  );
  const resultList = createElement("ul", "flex flex-col gap-1");
  resultRegion.append(resultStatus, resultList);

  dialog.append(dialogTitle, searchPanel, searchDescription, resultRegion);
  document.body.append(dialog);

  const normalizedNavigationItems =
    window.siteScripts && Array.isArray(window.siteScripts.navigationItems)
      ? window.siteScripts.navigationItems
      : [];

  if (!normalizedNavigationItems.length) {
    throw new Error("Manual search requires shared site navigation data.");
  }

  const searchItems = normalizedNavigationItems
    .map((item) => {
      if (
        typeof item.label !== "string" ||
        !item.label.trim() ||
        typeof item.description !== "string" ||
        !item.description.trim() ||
        typeof item.url !== "string" ||
        !item.url.trim()
      ) {
        throw new Error(
          "Every searchable navigation item needs a title, description, and URL.",
        );
      }

      return {
        title: item.label,
        description: item.description,
        url: item.url,
      };
    })
    .filter((item) => !new URL(item.url).hash);

  const openSearch = () => {
    if (!dialog.open) {
      updateSearchBackdropPosition();
      dialog.showModal();
      searchBackdrop.hidden = false;
    }
    input.value = "";
    renderResults("");
    window.requestAnimationFrame(() => input.focus());
  };

  const closeSearch = () => {
    if (dialog.open) {
      dialog.close();
      trigger.focus();
    }
  };

  const updateSearchBackdropPosition = () => {
    const headerBottom = siteHeader.getBoundingClientRect().bottom;
    searchBackdrop.style.top = `${Math.max(0, headerBottom)}px`;
  };

  const handleSearchViewportResize = () => {
    if (dialog.open) {
      updateSearchBackdropPosition();
    }
  };

  trigger.addEventListener("click", openSearch);
  closeButton.addEventListener("click", closeSearch);
  window.addEventListener("resize", handleSearchViewportResize);

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      closeSearch();
    }
  });

  dialog.addEventListener("close", () => {
    searchBackdrop.hidden = true;
    trigger.focus();
  });

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openSearch();
    }

    if (event.key === "Escape" && dialog.open) {
      event.preventDefault();
      closeSearch();
    }
  });

  function renderResults(query) {
    resultList.replaceChildren();
    const normalizedQuery = query.trim().toLowerCase();

    if (normalizedQuery.length < 2) {
      resultStatus.textContent = "Type at least 2 characters.";
      resultStatus.classList.remove("hidden");
      return;
    }

    const matchingItems = searchItems.filter((item) => {
      return (
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery)
      );
    });

    if (!matchingItems.length) {
      resultStatus.textContent = "No matching pages found.";
      resultStatus.classList.remove("hidden");
      return;
    }

    const visibleItems = matchingItems.slice(0, 12);
    resultStatus.textContent =
      matchingItems.length > visibleItems.length
        ? `Showing ${visibleItems.length} of ${matchingItems.length} matching pages.`
        : `${matchingItems.length} matching page${matchingItems.length === 1 ? "" : "s"}.`;
    resultStatus.classList.remove("hidden");

    visibleItems.forEach((item) => {
      const listItem = document.createElement("li");
      const anchor = createElement(
        "a",
        "flex flex-col gap-1 rounded-lg px-3 py-3 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-blue-700",
      );
      anchor.href = item.url;

      const resultContent = createElement("span", "min-w-0");
      resultContent.append(
        createElement(
          "span",
          "block text-sm font-medium text-slate-500",
          "Page",
        ),
        createElement("span", "block font-semibold text-slate-900", item.title),
        createElement(
          "span",
          "mt-0.5 block text-sm text-slate-600",
          item.description,
        ),
      );

      anchor.append(resultContent);
      anchor.addEventListener("click", () => dialog.close());
      listItem.append(anchor);
      resultList.append(listItem);
    });
  }

  input.addEventListener("input", () => renderResults(input.value));

  renderResults("");
})();
