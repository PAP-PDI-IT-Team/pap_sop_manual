(() => {
  "use strict";

  const pageRoot = document.querySelector("[data-team-page]");
  const glossaryData = window.siteScripts?.glossaryData;

  if (!(pageRoot instanceof HTMLElement)) {
    throw new Error("The AC Local page root is missing.");
  }

  if (!glossaryData?.load || !glossaryData?.appendText) {
    throw new Error("The shared glossary data module is required.");
  }

  const createElement = (tagName, className, text) => {
    const element = document.createElement(tagName);

    if (className) element.className = className;
    if (text) element.textContent = text;

    return element;
  };

  const appendText = (element, text, definitions) => {
    glossaryData.appendText(element, text, definitions);
  };

  const createTeamPageCards = (
    teamData,
    pageRoot,
    teamPages = teamData.pages,
    headingText = "Everything You Need",
    introductionText = "Quick access to AC Local workflows.",
  ) => {
    const teamRoot = pageRoot.dataset.teamRoot;
    const usesAcTeamTheme = pageRoot.dataset.teamTheme === "ac-team";
    const section = createElement("section", "mt-14 scroll-mt-24");
    const heading = createElement(
      "h2",
      "text-3xl font-semibold tracking-tight text-slate-900",
      headingText,
    );
    const introduction = createElement(
      "p",
      "mx-auto mt-3 max-w-2xl leading-relaxed text-slate-600",
      introductionText,
    );
    const cardList = createElement(
      "div",
      "mt-8 grid gap-6 text-left sm:grid-cols-2",
    );

    if (!teamRoot) {
      throw new Error("The AC Local page is missing its team root URL.");
    }

    section.id = "team-pages";
    heading.id = "team-pages-heading";
    section.setAttribute("aria-labelledby", heading.id);

    teamPages.forEach((teamPage) => {
      const pageCard = createElement(
        "article",
        "group flex min-h-60 flex-col rounded-xl border-0 bg-white p-6 shadow-[0_2px_8px_rgb(127_29_29_/_10%)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_5px_12px_rgb(127_29_29_/_11%)] motion-reduce:transition-none motion-reduce:hover:transform-none",
      );
      pageCard.setAttribute("data-team-page-card", teamPage.id);

      const iconContainer = createElement(
        "div",
        usesAcTeamTheme
          ? "mb-4 grid size-12 place-items-center rounded-full bg-red-50 text-[#ed0019] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-[1.01] motion-reduce:transition-none motion-reduce:group-hover:transform-none"
          : "mb-4 grid size-12 place-items-center rounded-full bg-blue-50 text-blue-700 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-[1.01] motion-reduce:transition-none motion-reduce:group-hover:transform-none",
      );
      const pageIcon = createElement("i", `bx ${teamPage.icon} text-2xl`);
      const pageCardLink = createElement(
        "a",
        usesAcTeamTheme
          ? "group mt-auto inline-flex min-h-11 items-center gap-2 whitespace-nowrap pt-3 font-semibold text-[#ed0019] transition-colors hover:text-[#d40018] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          : "group mt-auto inline-flex min-h-11 items-center gap-2 whitespace-nowrap pt-3 font-semibold text-blue-700 transition-colors hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700",
      );
      const pageCardLinkText = createElement(
        "span",
        usesAcTeamTheme
          ? "decoration-red-300 underline-offset-4 no-underline group-hover:underline group-focus-visible:underline"
          : "decoration-blue-300 underline-offset-4 no-underline group-hover:underline group-focus-visible:underline",
        "Open page",
      );
      const cardHeading = createElement(
        "h3",
        "text-lg font-semibold text-slate-900",
        teamPage.title,
      );
      const description = createElement(
        "p",
        "mt-2 leading-relaxed text-slate-600",
        teamPage.description,
      );
      const pageType = createElement(
        "span",
        usesAcTeamTheme
          ? "mt-4 mb-2 inline-flex w-fit rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-900"
          : "mt-4 mb-2 inline-flex w-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-900",
        teamPage.category || "Team workflow",
      );
      const arrow = createElement("i", "bx bx-right-arrow-alt text-xl");

      if (!teamPage.icon) {
        throw new Error(
          `The AC Local page "${teamPage.id}" is missing its icon.`,
        );
      }

      pageIcon.setAttribute("aria-hidden", "true");
      arrow.setAttribute("aria-hidden", "true");
      pageCardLink.href = `${teamRoot}${teamPage.id}/index.html`;
      pageCardLink.append(pageCardLinkText, arrow);
      iconContainer.append(pageIcon);
      pageCard.append(
        iconContainer,
        cardHeading,
        description,
        pageType,
        pageCardLink,
      );
      cardList.append(pageCard);
    });

    const sectionHeader = createElement("div", "mx-auto max-w-2xl text-center");

    sectionHeader.append(heading, introduction);
    section.append(sectionHeader, cardList);

    return section;
  };

  const createTeamOverviewHero = (teamData, pageRoot) => {
    const usesAcTeamTheme = pageRoot.dataset.teamTheme === "ac-team";
    const heroSection = createElement(
      "section",
      usesAcTeamTheme
        ? "overflow-hidden rounded-2xl bg-gradient-to-br from-red-950 via-red-950 to-stone-900 text-white shadow-sm"
        : "overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 text-white",
    );
    const heroContent = createElement(
      "div",
      "grid items-center gap-8 px-6 py-10 sm:px-8 sm:py-12 md:grid-cols-2 md:gap-12",
    );
    const heroCopy = createElement("div");
    const eyebrow = createElement(
      "span",
      usesAcTeamTheme
        ? "inline-flex w-fit rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-red-800"
        : "inline-flex w-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-900",
      "Team overview",
    );
    const titleRow = createElement(
      "div",
      "mt-5 flex items-center justify-between gap-4 md:block",
    );
    const heading = createElement(
      "h1",
      usesAcTeamTheme
        ? "text-4xl font-bold tracking-tight text-white sm:text-5xl"
        : "text-4xl font-bold tracking-tight sm:text-5xl",
      teamData.team.name,
    );
    const mobileIcon = createElement("span", "shrink-0 md:hidden");
    const mobileIconGlyph = createElement(
      "i",
      usesAcTeamTheme
        ? "bx bx-group text-5xl text-red-300"
        : "bx bx-group text-5xl text-cyan-300",
    );
    const scopeLabel = createElement(
      "p",
      usesAcTeamTheme
        ? "mt-5 text-sm font-semibold uppercase tracking-wide text-red-100"
        : "mt-5 text-sm font-semibold uppercase tracking-wide text-blue-100",
      "Current scope",
    );
    const scopeList = createElement("ul", "mt-3 flex flex-wrap gap-2");
    const actionList = createElement("div", "mt-8 flex flex-wrap gap-3");
    const workflowLink = createElement(
      "a",
      usesAcTeamTheme
        ? "inline-flex min-h-11 items-center justify-center rounded-lg bg-[#ed0019] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#d40018] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
        : "inline-flex min-h-11 items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300",
      "Explore team workflows",
    );
    const desktopIcon = createElement("div", "hidden justify-center md:flex");
    const desktopIconGlyph = createElement(
      "i",
      usesAcTeamTheme
        ? "bx bx-group text-[14rem] leading-none text-red-300"
        : "bx bx-group text-[14rem] leading-none text-cyan-300",
    );

    heroSection.setAttribute("aria-labelledby", "team-overview-title");
    heading.id = "team-overview-title";
    mobileIcon.setAttribute("aria-hidden", "true");
    mobileIconGlyph.setAttribute("aria-hidden", "true");
    desktopIcon.setAttribute("aria-hidden", "true");
    desktopIconGlyph.setAttribute("aria-hidden", "true");

    teamData.team.scope.forEach((scopeItem) => {
      const scopeTag = createElement(
        "li",
        usesAcTeamTheme
          ? "rounded-full bg-white px-3 py-1 text-sm font-medium text-red-900"
          : "rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium text-white",
        scopeItem,
      );

      scopeList.append(scopeTag);
    });

    workflowLink.href = "#team-pages";
    mobileIcon.append(mobileIconGlyph);
    titleRow.append(heading, mobileIcon);
    actionList.append(workflowLink);
    heroCopy.append(eyebrow, titleRow, scopeLabel, scopeList, actionList);
    desktopIcon.append(desktopIconGlyph);
    heroContent.append(heroCopy, desktopIcon);
    heroSection.append(heroContent);

    return heroSection;
  };

  const createTeamAboutSection = (teamData, definitions) => {
    const section = createElement(
      "section",
      "mt-8 rounded-xl bg-white p-6 shadow-sm",
    );
    const heading = createElement(
      "h2",
      "text-2xl font-semibold tracking-tight text-red-900",
      "About",
    );
    const description = createElement(
      "p",
      "mt-3 max-w-3xl leading-relaxed text-slate-700",
    );

    heading.id = "team-about-heading";
    section.setAttribute("aria-labelledby", heading.id);
    appendText(description, teamData.team.about, definitions);
    section.append(heading, description);

    return section;
  };

  const AC_LOCAL_VERSION_CONTROL_DIAGRAM = `%%{init: {'flowchart': {'nodeSpacing': 22, 'rankSpacing': 30, 'curve': 'basis'}}}%%
flowchart TD
    DEVELOP["develop branch"] -->|"#1 Create feature branch"| FEATURE["feature/1"]
    FEATURE -->|"#2 Merge feature into develop"| DEVELOP
    MAIN["main branch"] -->|"#3 Create release branch"| RELEASE["release/*"]
    DEVELOP -->|"#4 Git cherry-pick"| RELEASE
    RELEASE -->|"#5 Promote release"| PREPROD["pre-prod"]
    PREPROD -->|"#6 Merge into main"| MAIN
    RELEASE -->|"#7 Merge release back"| DEVELOP
    classDef branch fill:#ede9fe,stroke:#8b5cf6,color:#334155,stroke-width:1px
    class DEVELOP,FEATURE,MAIN,RELEASE,PREPROD branch
    linkStyle default stroke:#64748b,stroke-width:1px`;

  const GOPICK_MANUAL_VERSION_CONTROL_DIAGRAM = `%%{init: {'flowchart': {'nodeSpacing': 24, 'rankSpacing': 34, 'curve': 'basis'}}}%%
flowchart TD
    PREVIEW["Deploy Preview Site"] --> READY_MERGE{"Ready to Merge?"}
    READY_MERGE -->|"Yes"| SQUASH["Squash Merge into main"]
    SQUASH --> ACTIONS["GitHub Actions"] --> DEV["Deploy latest main to Dev"]
    READY_MERGE -->|"No"| DEV
    DEV --> READY_RELEASE{"Ready for Release?"}
    READY_RELEASE -->|"Yes"| SELECT["Select Release Commit"] --> TAG["Create Staging Tag"] --> STAGING["Deploy to Staging"] --> QA["QA Testing"] --> QA_PASSED{"QA Passed?"}
    READY_RELEASE -->|"No"| TICKET["New Ticket"] --> FEATURE["Create Feature Branch from main"]
    QA_PASSED -->|"No"| FEATURE
    QA_PASSED -->|"Yes"| APPROVE["Approve Production Release"] --> PRODUCTION["Deploy Same Commit to Production"] --> COMPLETE["Release Complete"]
    FEATURE --> IMPLEMENT["Developer Implements Changes"] --> PREVIEW
    classDef process fill:#ffffff,stroke:#c4b5fd,color:#334155,stroke-width:1px
    classDef decision fill:#ede9fe,stroke:#8b5cf6,color:#334155,stroke-width:1px
    classDef outcome fill:#ffffff,stroke:#c4b5fd,color:#334155,stroke-width:1px
    class PREVIEW,SQUASH,ACTIONS,DEV,SELECT,TAG,STAGING,QA,TICKET,FEATURE,APPROVE,PRODUCTION,IMPLEMENT process
    class READY_MERGE,READY_RELEASE,QA_PASSED decision
    class COMPLETE outcome
    linkStyle default stroke:#64748b,stroke-width:1px`;

  const createWorkflowDiagram = (
    diagramSource,
    headingText = "Workflow",
    sectionClass = "mt-8",
  ) => {
    const section = createElement("section", sectionClass);
    const heading = createElement(
      "h2",
      "text-2xl font-semibold tracking-tight text-red-900",
      headingText,
    );
    const article = createElement("article", "markdown-content min-w-0");
    const codeBlock = createElement("pre", "overflow-x-auto");
    const diagramCode = createElement("code", "language-mermaid");

    diagramCode.textContent = diagramSource;
    codeBlock.append(diagramCode);
    article.append(codeBlock);
    section.append(heading, article);

    return section;
  };

  const createPageSections = (sections, definitions) => {
    const article = createElement("article", "markdown-content min-w-0");

    sections.forEach((pageSection) => {
      const section = createElement("section", "mt-8");
      const heading = createElement(
        "h2",
        "text-2xl font-semibold tracking-tight text-red-900",
        pageSection.title,
      );

      section.append(heading);

      (pageSection.paragraphs || []).forEach((paragraphText) => {
        const paragraph = createElement(
          "p",
          "mt-3 leading-relaxed text-slate-700",
        );

        appendText(paragraph, paragraphText, definitions);
        section.append(paragraph);
      });

      if (pageSection.items) {
        const sectionList = createElement(
          "ul",
          "mt-3 list-disc space-y-2 pl-6 text-slate-700",
        );

        pageSection.items.forEach((itemText) => {
          const sectionItem = createElement("li", "leading-relaxed");
          appendText(sectionItem, itemText, definitions);
          sectionList.append(sectionItem);
        });

        section.append(sectionList);
      }

      article.append(section);
    });

    return article;
  };

  const SVG_NAMESPACE = "http://www.w3.org/2000/svg";

  const createSvgElement = (tagName, attributes = {}) => {
    const element = document.createElementNS(SVG_NAMESPACE, tagName);

    Object.entries(attributes).forEach(([attributeName, attributeValue]) => {
      element.setAttribute(attributeName, attributeValue);
    });

    return element;
  };

  const appendSvgText = (
    container,
    text,
    horizontalPosition,
    verticalPosition,
    attributes = {},
  ) => {
    const label = createSvgElement("text", {
      x: String(horizontalPosition),
      y: String(verticalPosition),
      ...attributes,
    });

    label.textContent = text;
    container.append(label);
    return label;
  };

  const appendSvgBox = (
    container,
    horizontalPosition,
    verticalPosition,
    width,
    height,
    text,
    fill,
    stroke,
    textColor = "#ffffff",
  ) => {
    const rectangle = createSvgElement("rect", {
      x: String(horizontalPosition),
      y: String(verticalPosition),
      width: String(width),
      height: String(height),
      rx: "8",
      fill,
      stroke,
      "stroke-width": "2",
    });
    const textElement = appendSvgText(
      container,
      text,
      horizontalPosition + width / 2,
      verticalPosition + 29,
      {
        "text-anchor": "middle",
        fill: textColor,
        "font-size": "16",
        "font-weight": "700",
      },
    );

    container.append(rectangle);
    container.append(textElement);
  };

  const appendSvgArrow = (container, pathData, stroke = "#fda4af") => {
    container.append(
      createSvgElement("path", {
        d: pathData,
        fill: "none",
        stroke,
        "stroke-width": "3",
        "marker-end": "url(#goPickArrow)",
      }),
    );
  };

  const createGoPickTrunkDiagram = (sectionClass) => {
    const section = createElement("section", sectionClass);
    const heading = createElement(
      "h2",
      "text-2xl font-semibold tracking-tight text-red-900",
      "Illustrative Version Control Flow",
    );
    const article = createElement("article", "rendered-diagram min-w-0");
    const diagramSvg = createSvgElement("svg", {
      viewBox: "0 0 800 900",
      role: "img",
      "aria-labelledby": "goPickTrunkTitle goPickTrunkDescription",
      class: "h-auto w-full max-w-full",
    });
    const title = createSvgElement("title", { id: "goPickTrunkTitle" });
    const description = createSvgElement("desc", {
      id: "goPickTrunkDescription",
    });

    title.textContent = "GoPick JFP trunk-based version control flow";
    description.textContent =
      "A vertical main trunk with feature branches, Preview, Dev, Staging, and Production steps.";

    const definitions = createSvgElement("defs");
    const marker = createSvgElement("marker", {
      id: "goPickArrow",
      markerWidth: "8",
      markerHeight: "8",
      refX: "7",
      refY: "4",
      orient: "auto",
    });
    marker.append(
      createSvgElement("path", {
        d: "M0,0 L8,4 L0,8 Z",
        fill: "#be123c",
      }),
    );
    definitions.append(marker);
    diagramSvg.append(title, description, definitions);

    diagramSvg.append(
      createSvgElement("rect", {
        x: "8",
        y: "8",
        width: "784",
        height: "884",
        rx: "14",
        fill: "#f8fafc",
        stroke: "#e2e8f0",
        "stroke-width": "2",
      }),
    );

    appendSvgText(diagramSvg, "SHORT FEATURE BRANCHES", 40, 48, {
      fill: "#9f1239",
      "font-size": "13",
      "font-weight": "700",
      "letter-spacing": "1.2",
    });
    appendSvgText(diagramSvg, "SERVERS · DEV TO PRODUCTION", 40, 330, {
      fill: "#9f1239",
      "font-size": "13",
      "font-weight": "700",
      "letter-spacing": "1.2",
    });

    appendSvgArrow(diagramSvg, "M400 120 L400 780", "#7f1d1d");
    appendSvgArrow(diagramSvg, "M400 210 C325 210 275 150 210 150");
    appendSvgArrow(diagramSvg, "M210 210 C275 210 325 260 400 260");
    appendSvgArrow(diagramSvg, "M400 210 C475 210 525 150 590 150");
    appendSvgArrow(diagramSvg, "M400 210 C475 210 525 260 590 260");
    appendSvgArrow(diagramSvg, "M400 290 L400 340");
    appendSvgArrow(diagramSvg, "M400 430 L400 480");
    appendSvgArrow(diagramSvg, "M400 570 L400 620");

    appendSvgBox(
      diagramSvg,
      320,
      75,
      160,
      45,
      "main · trunk",
      "#7f1d1d",
      "#7f1d1d",
    );
    appendSvgBox(
      diagramSvg,
      75,
      125,
      180,
      45,
      "feature/JIRA-101",
      "#be123c",
      "#9f1239",
    );
    appendSvgBox(
      diagramSvg,
      75,
      215,
      180,
      45,
      "Preview",
      "#fff1f2",
      "#fda4af",
      "#881337",
    );
    appendSvgBox(
      diagramSvg,
      545,
      125,
      180,
      45,
      "feature/JIRA-102",
      "#be123c",
      "#9f1239",
    );
    appendSvgBox(
      diagramSvg,
      545,
      215,
      180,
      45,
      "Preview",
      "#fff1f2",
      "#fda4af",
      "#881337",
    );
    appendSvgBox(
      diagramSvg,
      320,
      340,
      160,
      45,
      "Dev · newest main",
      "#9f1239",
      "#881337",
    );
    appendSvgBox(
      diagramSvg,
      320,
      480,
      160,
      45,
      "Staging · QA copy",
      "#c2410c",
      "#9a3412",
    );
    appendSvgBox(
      diagramSvg,
      320,
      620,
      160,
      45,
      "Production · users",
      "#e11d48",
      "#be123c",
    );

    appendSvgText(diagramSvg, "1. branch off", 285, 178, {
      fill: "#881337",
      "font-size": "13",
      "text-anchor": "middle",
    });
    appendSvgText(diagramSvg, "2. Preview", 165, 202, {
      fill: "#881337",
      "font-size": "13",
      "text-anchor": "middle",
    });
    appendSvgText(diagramSvg, "3. squash and merge", 300, 250, {
      fill: "#881337",
      "font-size": "13",
      "text-anchor": "middle",
    });
    appendSvgText(diagramSvg, "4. branch off", 515, 178, {
      fill: "#881337",
      "font-size": "13",
      "text-anchor": "middle",
    });
    appendSvgText(diagramSvg, "5. Preview", 635, 202, {
      fill: "#881337",
      "font-size": "13",
      "text-anchor": "middle",
    });
    appendSvgText(diagramSvg, "6. GitHub Actions", 440, 315, {
      fill: "#881337",
      "font-size": "13",
    });
    appendSvgText(diagramSvg, "7. QA copy", 440, 460, {
      fill: "#881337",
      "font-size": "13",
    });
    appendSvgText(diagramSvg, "8. same commit", 440, 600, {
      fill: "#881337",
      "font-size": "13",
    });
    appendSvgText(diagramSvg, "main trunk continues downward", 400, 725, {
      fill: "#64748b",
      "font-size": "14",
      "text-anchor": "middle",
    });

    article.append(diagramSvg);
    section.append(heading, article);
    return section;
  };

  const createProjectVersionControlView = (project, onBack) => {
    const section = createElement("section", "mt-8");
    const backButton = createElement(
      "button",
      "inline-flex min-h-11 items-center gap-2 font-semibold text-[#ed0019] transition-colors hover:text-[#d40018] hover:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700",
      "Back to Projects",
    );
    const heading = createElement(
      "h2",
      "mt-6 text-2xl font-semibold tracking-tight text-red-900",
      project.name,
    );
    const exampleNotice = createElement(
      "p",
      "mt-3 leading-relaxed text-slate-600",
      "Illustrative example only; this flow is not confirmed project information.",
    );
    const isAcLocalProject = project.name === "AC Local JFP";
    const isGoPickProject = project.name === "GoPick JFP";
    const versionControlDiagram = isAcLocalProject
      ? AC_LOCAL_VERSION_CONTROL_DIAGRAM
      : GOPICK_MANUAL_VERSION_CONTROL_DIAGRAM;

    if (!versionControlDiagram) {
      throw new Error(
        `AC Team project "${project.name}" is missing its Version Control diagram.`,
      );
    }
    const diagramSectionClass =
      "mt-8 flex min-h-0 flex-col overflow-visible rounded-xl border border-slate-200 bg-slate-50 [&>h2]:px-4 [&>h2]:pt-4 [&_.rendered-diagram]:m-0 [&_.rendered-diagram]:flex [&_.rendered-diagram]:w-full [&_.rendered-diagram]:min-w-0 [&_.rendered-diagram]:max-w-full [&_.rendered-diagram]:items-center [&_.rendered-diagram]:justify-center [&_.rendered-diagram]:overflow-x-auto [&_.rendered-diagram]:overflow-y-hidden [&_.rendered-diagram]:bg-white [&_.rendered-diagram]:p-4 [&_.rendered-diagram_svg]:h-auto [&_.rendered-diagram_svg]:w-full [&_.rendered-diagram_svg]:max-w-full max-md:[&_.rendered-diagram]:justify-start";
    const exampleDiagram = isGoPickProject
      ? createGoPickTrunkDiagram(diagramSectionClass)
      : createWorkflowDiagram(
          versionControlDiagram,
          "Illustrative Version Control Flow",
          diagramSectionClass,
        );

    backButton.type = "button";
    backButton.addEventListener("click", onBack);
    section.append(backButton, heading, exampleNotice, exampleDiagram);

    return { section, backButton };
  };

  const createProjectsDirectory = (projects, onProjectSelect) => {
    const section = createElement("section", "mt-8");
    const heading = createElement(
      "h2",
      "text-2xl font-semibold tracking-tight text-red-900",
      "Project list",
    );

    section.append(heading);

    if (projects.length === 0) {
      const emptyState = createElement(
        "p",
        "mt-4 rounded-lg bg-red-50 p-4 leading-relaxed text-slate-700",
        "Project entries have not been added yet.",
      );

      section.append(emptyState);
    } else {
      const projectList = createElement(
        "ul",
        "mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3",
      );

      projects.forEach((project) => {
        const projectItem = createElement(
          "li",
          "group relative flex min-h-40 min-w-0 flex-col items-center justify-start gap-3 rounded-xl border border-slate-200 bg-[#fafafa] p-5 text-center shadow-[0_2px_8px_rgb(15_23_42_/_6%)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_5px_12px_rgb(127_29_29_/_11%)] motion-reduce:transition-none motion-reduce:hover:transform-none",
        );
        projectItem.setAttribute("data-team-page-card", project.name);
        const projectCardSurface = createElement(
          "button",
          "flex w-full flex-1 cursor-pointer flex-col items-center gap-4 border-0 bg-transparent p-0 text-center focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ed0019]",
        );

        const projectIconContainer = createElement(
          "div",
          "grid size-14 place-items-center rounded-full border border-red-100 bg-red-50 text-red-600",
        );
        const projectIcon = createElement(
          "i",
          `bx ${project.icon} text-[1.75rem]`,
        );
        const projectHeading = createElement(
          "h3",
          "m-0 text-xl font-bold text-[#333333]",
          project.name,
        );
        const projectDescription = createElement(
          "p",
          "m-0 leading-relaxed text-[#888888]",
          project.description,
        );
        projectIcon.setAttribute("aria-hidden", "true");
        projectIconContainer.append(projectIcon);
        projectCardSurface.type = "button";
        projectCardSurface.setAttribute(
          "aria-label",
          `View ${project.name} Version Control placeholder`,
        );
        projectCardSurface.addEventListener("click", () => {
          onProjectSelect(project, projectCardSurface);
        });
        projectCardSurface.append(
          projectIconContainer,
          projectHeading,
          projectDescription,
        );
        projectItem.append(projectCardSurface);

        if (project.url) {
          const projectUrl = new URL(project.url);

          if (projectUrl.protocol !== "https:") {
            throw new Error(
              `AC Local project "${project.name}" must use HTTPS.`,
            );
          }

          const projectLinkSection = createElement("div", "mt-1");
          const projectLink = createElement(
            "a",
            "inline-flex min-h-8 items-center gap-2 text-[0.8125rem] font-semibold text-[#ed0019] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#ed0019]",
          );
          const projectArrow = createElement(
            "i",
            "bx bx-right-arrow-alt text-xl -rotate-45",
          );
          const projectLinkText = createElement(
            "span",
            "decoration-red-300 underline-offset-4 no-underline decoration-red-300 underline-offset-4 hover:underline focus-visible:underline",
            project.name,
          );

          projectArrow.setAttribute("aria-hidden", "true");
          projectLink.href = projectUrl.href;
          projectLink.target = "_blank";
          projectLink.rel = "noopener noreferrer";
          projectLink.setAttribute(
            "aria-label",
            `Open ${project.name} website in a new tab`,
          );
          projectLink.append(projectLinkText, projectArrow);
          projectLinkSection.append(projectLink);
          projectItem.append(projectLinkSection);
        } else {
          projectItem.append(
            createElement(
              "p",
              "mt-1 text-[0.8125rem] text-[#888888]",
              "Project website destination has not been provided.",
            ),
          );
        }

        projectList.append(projectItem);
      });

      section.append(projectList);
    }

    return section;
  };

  const appendWorkflowDetails = (container, workflowPage, definitions) => {
    if (workflowPage.status) {
      const status = createElement(
        "p",
        "mb-6 rounded-lg bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900",
      );

      status.setAttribute("role", "note");
      appendText(status, workflowPage.status, definitions);
      container.append(status);
    }

    if (workflowPage.diagram) {
      container.append(
        createWorkflowDiagram(workflowPage.diagram, "Delivery flow"),
        createPageSections(workflowPage.sections, definitions),
      );
    }
  };

  const createWorkflowManualSection = (workflowPage, definitions) => {
    const section = createElement("section", "mt-8");
    const heading = createElement(
      "h2",
      "text-2xl font-semibold tracking-tight text-red-900",
      workflowPage.title,
    );
    const description = createElement(
      "p",
      "mt-3 leading-relaxed text-slate-700",
    );

    appendText(description, workflowPage.description, definitions);
    section.append(heading, description);
    appendWorkflowDetails(section, workflowPage, definitions);

    return section;
  };

  const getDevTreeColumnCount = (memberCount) => {
    if (memberCount <= 3 || memberCount % 3 === 0) {
      return Math.min(memberCount, 3);
    }

    return 2;
  };

  // Development Tree member cards.
  const createDevTreeItems = (members, levelIndex) => {
    const memberList = createElement(
      "ul",
      levelIndex === 1
        ? "m-0 grid w-full max-w-[42rem] grid-cols-2 items-center gap-4 p-0 max-md:grid-cols-1 max-md:row-gap-4"
        : levelIndex === 2 || levelIndex === 3
          ? "m-0 grid w-full max-w-[26rem] grid-cols-1 items-center gap-4 p-0 max-md:row-gap-4"
          : getDevTreeColumnCount(members.length) === 2
            ? "m-0 grid w-full max-w-[42rem] grid-cols-2 items-center gap-4 p-0 max-md:max-w-[26rem] max-md:grid-cols-1 max-md:row-gap-4"
            : "m-0 grid w-full max-w-[58rem] grid-cols-3 items-center gap-x-6 gap-y-4 p-0 max-md:max-w-[26rem] max-md:grid-cols-1 max-md:row-gap-4",
    );

    members.forEach((member) => {
      const memberItem = createElement("li", "flex min-w-0 justify-center");
      const memberCard = createElement(
        "article",
        "flex h-32 w-72 min-w-0 flex-none flex-col items-center justify-center rounded-xl border border-red-100 bg-white p-5 text-center shadow-[0_2px_8px_rgb(127_29_29_/_8%)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_10px_rgb(127_29_29_/_10%)] motion-reduce:transition-none motion-reduce:hover:transform-none max-md:w-full",
      );
      const memberName = createElement(
        "h3",
        "m-0 text-base font-bold leading-6 text-red-900",
        member.name,
      );
      const memberRole = createElement(
        "p",
        "mt-2 text-sm leading-6 text-slate-500",
        member.role,
      );

      memberName.setAttribute("data-dev-tree-member-name", "true");
      memberCard.append(memberName, memberRole);
      memberItem.append(memberCard);
      memberList.append(memberItem);
    });

    return memberList;
  };

  // Development Tree hierarchy and connectors.
  const createDevTreeDirectory = (levels) => {
    const section = createElement("section", "mt-8 w-full");
    const directoryHeading = createElement(
      "h2",
      "mb-4 text-2xl font-semibold tracking-tight text-red-900",
      "Team Members and Roles",
    );
    const hierarchy = createElement(
      "div",
      "flex w-full flex-col items-center gap-0 max-md:gap-4",
    );

    levels.forEach((members, index) => {
      if (index > 0) {
        const parentMembers = levels[index - 1];
        const connectsTwoParents = parentMembers.length === 2;
        const childColumnCount = getDevTreeColumnCount(members.length);
        const connectsThreeChildren = childColumnCount === 3;
        const connectsTwoChildren =
          !connectsTwoParents && childColumnCount === 2 && members.length > 2;

        const connector = createElement(
          "div",
          connectsTwoParents || connectsTwoChildren
            ? "relative grid h-10 w-full max-w-[42rem] grid-cols-2 items-center gap-4 max-md:hidden"
            : connectsThreeChildren
              ? "relative grid h-10 w-full max-w-[58rem] grid-cols-3 items-center gap-4 max-md:hidden"
              : "h-10 w-0.5 bg-red-300 max-md:hidden",
        );

        if (
          connectsTwoParents ||
          connectsTwoChildren ||
          connectsThreeChildren
        ) {
          const branchCount = connectsThreeChildren ? 3 : 2;
          const branchPosition = connectsTwoParents ? "self-start" : "self-end";

          for (let branchIndex = 0; branchIndex < branchCount; branchIndex++) {
            connector.append(
              createElement(
                "span",
                `justify-self-center ${branchPosition} h-1/2 w-0.5 bg-red-300`,
              ),
            );
          }

          connector.append(
            createElement(
              "span",
              connectsTwoParents || connectsTwoChildren
                ? "absolute left-1/4 right-1/4 top-1/2 h-0.5 bg-red-300"
                : "absolute left-[16.666667%] right-[16.666667%] top-1/2 h-0.5 bg-red-300",
            ),
            createElement(
              "span",
              connectsTwoParents
                ? "absolute left-1/2 top-1/2 h-1/2 w-0.5 -translate-x-1/2 bg-red-300"
                : "absolute left-1/2 top-0 h-1/2 w-0.5 -translate-x-1/2 bg-red-300",
            ),
          );
        }

        hierarchy.append(connector);
      }

      const memberList = createDevTreeItems(members, index + 1);

      memberList.style.setProperty("--dev-tree-columns", members.length);
      hierarchy.append(memberList);
    });

    section.append(directoryHeading, hierarchy);

    return section;
  };

  const renderTeamPage = (teamData, definitions) => {
    const pageId = pageRoot.dataset.teamPage;
    const isOverview = pageId === "overview";
    const isWorkflowHub = pageId === "job-order-workflow";
    const isProjectsPage = pageId === "projects";
    const isDevTreePage = pageId === "dev-tree";
    pageRoot.className = isOverview
      ? "min-w-0 py-8"
      : "min-w-0 my-6 rounded-xl bg-white p-8 shadow-[0_2px_8px_rgb(127_29_29_/_8%)] max-md:my-3 max-md:p-4";
    const pageData = isOverview
      ? teamData.team
      : isWorkflowHub
        ? teamData.workflowHub
        : isProjectsPage
          ? teamData.projectsPage
          : isDevTreePage
            ? teamData.devTreePage
            : teamData.workflows[pageId];
    const pageTitleText = pageData?.title || pageData?.name;
    const pageDescription = document.querySelector('meta[name="description"]');

    if (!pageData) {
      throw new Error(`AC Local page data "${pageId}" is missing.`);
    }

    if (!pageTitleText || !pageData.description) {
      throw new Error(`AC Local page metadata "${pageId}" is incomplete.`);
    }

    document.title = `${pageTitleText} | PAP SOP Manual`;

    if (pageDescription instanceof HTMLMetaElement) {
      pageDescription.content = pageData.description;
    }

    const pageContent = createElement(
      "div",
      isOverview ? "max-w-6xl" : "max-w-4xl",
    );
    const pageHeader = createElement("header", "mb-8");
    const pageHeading = createElement(
      "h1",
      "text-3xl font-bold tracking-tight text-red-900",
      pageTitleText,
    );
    const description = createElement(
      "p",
      "mt-3 max-w-3xl leading-relaxed text-slate-600",
    );

    appendText(description, pageData.description, definitions);

    if (isOverview) {
      pageContent.append(createTeamOverviewHero(teamData, pageRoot));
      pageContent.append(createTeamAboutSection(teamData, definitions));

      if (teamData.team.note) {
        const teamNote = createElement(
          "p",
          "mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-900",
          teamData.team.note,
        );

        teamNote.setAttribute("role", "note");
        pageContent.append(teamNote);
      }

      pageContent.append(createTeamPageCards(teamData, pageRoot));
    } else {
      pageContent.append(pageHeader);
      pageHeader.append(pageHeading, description);

      if (pageData.notice) {
        const pageNotice = createElement(
          "p",
          "mb-6 rounded-lg bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-900",
        );

        pageNotice.setAttribute("role", "note");
        appendText(pageNotice, pageData.notice, definitions);
        pageContent.append(pageNotice);
      }

      if (isWorkflowHub) {
        const workflowPage = teamData.workflows[pageData.workflowPageId];

        if (!workflowPage) {
          throw new Error(
            `AC Local workflow hub guide "${pageData.workflowPageId}" is missing.`,
          );
        }

        pageContent.append(
          createWorkflowManualSection(workflowPage, definitions),
        );
      }

      if (isProjectsPage) {
        const projectsDirectory = createProjectsDirectory(
          pageData.projects,
          (project, projectCardSurface) => {
            const projectView = createProjectVersionControlView(project, () => {
              pageContent.replaceChildren(pageHeader, projectsDirectory);
              projectCardSurface.focus();
              document.dispatchEvent(new Event("markdown:rendered"));
            });

            pageContent.replaceChildren(pageHeader, projectView.section);
            projectView.backButton.focus();
            document.dispatchEvent(new Event("markdown:rendered"));
          },
        );

        pageContent.append(projectsDirectory);
      }

      if (isDevTreePage) {
        pageContent.append(createDevTreeDirectory(pageData.levels));
      }

      appendWorkflowDetails(pageContent, pageData, definitions);
    }

    pageRoot.replaceChildren(pageContent);
    pageRoot.setAttribute("aria-busy", "false");
    document.body.removeAttribute("data-team-page-loading");

    document.dispatchEvent(new Event("markdown:rendered"));
  };

  const showLoadError = (error) => {
    const errorMessage = createElement(
      "p",
      "rounded-lg bg-red-50 p-4 text-red-900",
      "AC Local page data could not be loaded. Please try again later.",
    );

    errorMessage.setAttribute("role", "alert");
    pageRoot.replaceChildren(errorMessage);
    pageRoot.setAttribute("aria-busy", "false");
    document.body.removeAttribute("data-team-page-loading");
    console.error("AC Local page rendering failed:", error);
  };

  const validateDevTreeLevels = (levels) => {
    if (!Array.isArray(levels) || levels.length === 0) {
      throw new Error("AC Local Dev Tree must contain at least one level.");
    }

    levels.forEach((members, index) => {
      if (!Array.isArray(members) || members.length === 0) {
        throw new Error(`Dev Tree level ${index + 1} must contain members.`);
      }

      members.forEach((member) => {
        if (
          !member ||
          typeof member.name !== "string" ||
          typeof member.role !== "string"
        ) {
          throw new Error(
            `Dev Tree level ${index + 1} contains an invalid member.`,
          );
        }
      });
    });
  };

  const loadTeamPageData = async () => {
    const dataPath = pageRoot.dataset.teamData;

    if (!dataPath) {
      throw new Error("The AC Local page data URL is missing.");
    }

    const response = await fetch(new URL(dataPath, document.baseURI));

    if (!response.ok) {
      throw new Error(
        `AC Local page data could not be loaded (${response.status}).`,
      );
    }

    const teamData = await response.json();
    const definitions = await glossaryData.load();

    if (
      !teamData.team ||
      !Array.isArray(teamData.team.scope) ||
      typeof teamData.team.about !== "string" ||
      !Array.isArray(teamData.pages) ||
      typeof teamData.workflowHub?.workflowPageId !== "string" ||
      !teamData.projectsPage ||
      !Array.isArray(teamData.projectsPage.projects) ||
      !teamData.devTreePage ||
      !Array.isArray(teamData.devTreePage.levels) ||
      !teamData.workflows
    ) {
      throw new Error("AC Local page data has an invalid shape.");
    }

    if (
      teamData.pages.some(
        (teamPage) =>
          !teamPage.id ||
          !teamPage.title ||
          !teamPage.description ||
          !teamPage.icon,
      )
    ) {
      throw new Error("AC Local page data contains incomplete team pages.");
    }

    if (
      teamData.projectsPage.projects.some(
        (project) =>
          !project ||
          typeof project.name !== "string" ||
          typeof project.icon !== "string" ||
          (project.description !== undefined &&
            typeof project.description !== "string") ||
          (project.url !== undefined && typeof project.url !== "string") ||
          (project.versionControl !== undefined &&
            (!project.versionControl ||
              typeof project.versionControl.status !== "string" ||
              (project.versionControl.diagram !== undefined &&
                typeof project.versionControl.diagram !== "string"))) ||
          (project.subsystems !== undefined &&
            (!Array.isArray(project.subsystems) ||
              project.subsystems.some(
                (subsystem) =>
                  !subsystem ||
                  typeof subsystem.name !== "string" ||
                  typeof subsystem.description !== "string",
              ))),
      )
    ) {
      throw new Error("AC Local project data contains an invalid entry.");
    }

    if (!teamData.workflows[teamData.workflowHub.workflowPageId]) {
      throw new Error("AC Local workflow hub guide is missing.");
    }

    validateDevTreeLevels(teamData.devTreePage.levels);

    if (
      pageRoot.dataset.teamTheme &&
      pageRoot.dataset.teamTheme !== "ac-team"
    ) {
      throw new Error(
        `AC Local page theme "${pageRoot.dataset.teamTheme}" is unsupported.`,
      );
    }

    if (pageRoot.dataset.teamTheme === "ac-team") {
      document.body.classList.add("ac-team-page");
    }

    renderTeamPage(teamData, definitions);
  };

  loadTeamPageData().catch(showLoadError);
})();
