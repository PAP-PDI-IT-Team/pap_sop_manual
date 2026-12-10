(() => {
  "use strict";

  let contentsTargets = [];
  let contentsLinks = [];
  let sectionObserver = null;
  let pendingTargetId = "";
  let pendingTeamPageCard;
  let scrollTimer;

  const teamPageCardHighlightTimeouts = new WeakMap();

  const baseClass =
    "block border-l-2 py-1.5 pl-3 text-sm transition hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700";

  const idleClasses = ["border-transparent", "text-slate-600"];

  const activeClasses = ["border-blue-600", "font-semibold", "text-blue-700"];

  const createHeadingId = (heading, usedIds) => {
    const headingSlug = (heading.textContent || "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/gu, "-")
      .replace(/^-|-$/gu, "");

    const baseId = headingSlug || "section";
    let headingId = baseId;
    let suffix = 2;

    while (usedIds.has(headingId)) {
      headingId = `${baseId}-${suffix}`;
      suffix += 1;
    }

    heading.id = headingId;
    usedIds.add(headingId);
  };

  const highlightTarget = (targetId) => {
    contentsLinks.forEach(({ anchor, targetId: linkTarget }) => {
      const isActive = linkTarget === targetId;

      anchor.classList.remove(...(isActive ? idleClasses : activeClasses));

      anchor.classList.add(...(isActive ? activeClasses : idleClasses));

      if (isActive) {
        anchor.setAttribute("aria-current", "location");
      } else {
        anchor.removeAttribute("aria-current");
      }
    });
  };

  const showTeamPageCardHighlight = (teamPageCard) => {
    const previousTimeout = teamPageCardHighlightTimeouts.get(teamPageCard);

    if (previousTimeout) {
      window.clearTimeout(previousTimeout);
    }

    const highlightClasses = [
      "bg-red-50",
      "shadow-[0_0_0_2px_rgb(237_0_25_/_20%)]",
    ];

    teamPageCard.classList.remove(...highlightClasses);
    teamPageCard.classList.add(...highlightClasses);

    const timeout = window.setTimeout(() => {
      teamPageCard.classList.remove(...highlightClasses);
      teamPageCardHighlightTimeouts.delete(teamPageCard);
    }, 500);

    teamPageCardHighlightTimeouts.set(teamPageCard, timeout);
  };

  const isHeadingInActiveRegion = (heading) => {
    const bounds = heading.getBoundingClientRect();
    const activeRegionBottom = window.innerHeight * 0.35;

    return bounds.bottom > 96 && bounds.top < activeRegionBottom;
  };

  const isHeadingInViewport = (heading) => {
    const bounds = heading.getBoundingClientRect();

    return bounds.bottom > 0 && bounds.top < window.innerHeight;
  };

  const findFragmentTarget = (fragmentId) => {
    if (!fragmentId) return undefined;

    const exactTarget = contentsTargets.find(
      ({ heading }) => heading.id === fragmentId,
    );

    if (exactTarget) return exactTarget;

    const fragmentElement = document.getElementById(fragmentId);

    if (!fragmentElement) return undefined;

    for (let index = contentsTargets.length - 1; index >= 0; index -= 1) {
      const heading = contentsTargets[index].heading;

      if (
        heading.compareDocumentPosition(fragmentElement) &
        Node.DOCUMENT_POSITION_FOLLOWING
      ) {
        return contentsTargets[index];
      }
    }

    return undefined;
  };

  const findVisibleFragmentTarget = () => {
    const fragmentId = decodeURIComponent(window.location.hash.slice(1));

    const target = findFragmentTarget(fragmentId);
    const element = document.getElementById(fragmentId);

    if (!target || !element) return undefined;

    return isHeadingInActiveRegion(element) ? target.heading : undefined;
  };

  const handleScrollEnd = () => {
    pendingTargetId = "";

    if (pendingTeamPageCard) {
      const { card, heading } = pendingTeamPageCard;

      if (isHeadingInViewport(heading)) {
        showTeamPageCardHighlight(card);
      }

      pendingTeamPageCard = undefined;
    }

    const activeFragmentTarget = findVisibleFragmentTarget();

    if (activeFragmentTarget) {
      highlightTarget(activeFragmentTarget.id);
      return;
    }

    if (!sectionObserver && contentsTargets.length > 0) {
      const visibleHeadings = contentsTargets
        .filter(({ heading }) => isHeadingInActiveRegion(heading))
        .map(({ heading }) => heading);

      if (visibleHeadings.length > 0) {
        const activeHeading = visibleHeadings[0];

        highlightTarget(activeHeading.id);
      }
    }
  };

  const handleContentsClick = (event) => {
    const anchor = event.target.closest("a[href^='#']");

    if (!anchor) return;

    const targetId = decodeURIComponent(anchor.getAttribute("href").slice(1));

    const target = contentsTargets.find(
      ({ heading }) => heading.id === targetId,
    );

    if (!target) return;

    pendingTargetId = isHeadingInActiveRegion(target.heading) ? "" : targetId;

    pendingTeamPageCard = undefined;

    const teamPageCard = target.heading.closest("[data-team-page-card]");

    if (teamPageCard) {
      if (isHeadingInViewport(target.heading)) {
        showTeamPageCardHighlight(teamPageCard);
      } else {
        pendingTeamPageCard = {
          card: teamPageCard,
          heading: target.heading,
        };
      }
    }

    highlightTarget(targetId);
  };

  const handleScroll = () => {
    window.clearTimeout(scrollTimer);

    scrollTimer = window.setTimeout(handleScrollEnd, 150);
  };

  const handleIntersection = (entries) => {
    const intersectingHeadings = handleIntersection.intersectingHeadings;

    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        intersectingHeadings.add(entry.target);
      } else {
        intersectingHeadings.delete(entry.target);
      }
    });

    if (
      pendingTeamPageCard &&
      isHeadingInViewport(pendingTeamPageCard.heading)
    ) {
      showTeamPageCardHighlight(pendingTeamPageCard.card);
      pendingTeamPageCard = undefined;
    }

    const visibleHeadings = Array.from(intersectingHeadings).sort(
      (first, second) =>
        first.getBoundingClientRect().top - second.getBoundingClientRect().top,
    );

    const pendingTarget = contentsTargets.find(
      ({ heading }) => heading.id === pendingTargetId,
    );

    const activeFragmentTarget = findVisibleFragmentTarget();

    const activeHeading =
      pendingTarget?.heading || activeFragmentTarget || visibleHeadings[0];

    if (activeHeading) {
      highlightTarget(activeHeading.id);
    }
  };

  handleIntersection.intersectingHeadings = new Set();

  const initializeTableOfContents = () => {
    const contentsContainers = document.querySelectorAll("[data-toc]");

    const headingElements = Array.from(
      document.querySelectorAll("main h2, main h3"),
    ).filter(
      (heading) =>
        !heading.closest("aside") &&
        !heading.closest("[data-glossary-entry]") &&
        !heading.hasAttribute("data-dev-tree-member-name") &&
        !(
          heading.tagName === "H3" && heading.closest("[data-topic-navigation]")
        ),
    );

    // Remove the previous observer before rebuilding the navigation.
    if (sectionObserver) {
      sectionObserver.disconnect();
      sectionObserver = null;
    }

    handleIntersection.intersectingHeadings.clear();

    pendingTargetId = "";
    pendingTeamPageCard = undefined;

    // Reset the navigation links before rebuilding.
    contentsTargets = [];
    contentsLinks = [];

    if (contentsContainers.length === 0 || headingElements.length === 0) {
      contentsContainers.forEach((container) => {
        container.replaceChildren();
      });

      return;
    }

    const usedIds = new Set(
      Array.from(document.querySelectorAll("[id]"), (element) => element.id),
    );

    contentsTargets = headingElements.map((heading) => {
      if (!heading.id) {
        createHeadingId(heading, usedIds);
      }

      heading.classList.add("scroll-mt-24");

      return {
        heading,
        label: (heading.textContent || "").trim(),
        level: Number(heading.tagName.substring(1)),
      };
    });

    contentsContainers.forEach((container) => {
      const listElement = document.createElement("ul");

      let parentListItem;
      let nestedList;

      listElement.className = "space-y-0.5";

      contentsTargets.forEach(({ heading, label, level }) => {
        const listItem = document.createElement("li");
        const anchor = document.createElement("a");

        anchor.href = `#${heading.id}`;
        anchor.textContent = label;
        anchor.className = `${baseClass} ${level === 3 ? "text-xs" : "text-sm"}`;

        anchor.classList.add(...idleClasses);

        contentsLinks.push({
          anchor,
          targetId: heading.id,
        });

        if (level === 3 && parentListItem) {
          if (!nestedList) {
            nestedList = document.createElement("ul");
            nestedList.className = "ml-3 space-y-0.5";

            parentListItem.append(nestedList);
          }

          listItem.append(anchor);
          nestedList.append(listItem);

          return;
        }

        listItem.append(anchor);
        listElement.append(listItem);

        parentListItem = listItem;
        nestedList = undefined;
      });

      container.replaceChildren(listElement);
    });

    // Restore the active navigation state.
    const initialFragment = decodeURIComponent(window.location.hash.slice(1));

    const initialTarget = findFragmentTarget(initialFragment);

    highlightTarget(
      initialTarget ? initialTarget.heading.id : contentsTargets[0].heading.id,
    );

    // Observe the newly rendered headings.
    if ("IntersectionObserver" in window) {
      sectionObserver = new IntersectionObserver(handleIntersection, {
        rootMargin: "-96px 0px -65% 0px",
      });

      contentsTargets.forEach(({ heading }) => {
        sectionObserver.observe(heading);
      });
    }
  };

  // Register global event listeners only once.
  document.addEventListener("markdown:rendered", initializeTableOfContents);

  document.addEventListener("click", handleContentsClick);

  document.addEventListener("scroll", handleScroll, { passive: true });

  if ("onscrollend" in window) {
    document.addEventListener("scrollend", handleScrollEnd);
  }

  // Initialize static pages immediately.
  // Markdown pages wait for their rendering event.
  if (!document.querySelector("[data-markdown-content]")) {
    initializeTableOfContents();
  }
})();
