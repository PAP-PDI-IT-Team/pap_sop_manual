(() => {
  "use strict";

  const pageRoot = document.querySelector("[data-team-page]");
  const glossaryData = window.siteScripts?.glossaryData;

  if (!(pageRoot instanceof HTMLElement)) {
    throw new Error("The AC Team page root is missing.");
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
    introductionText = "Quick access to AC Team workflows.",
  ) => {
    const teamRoot = pageRoot.dataset.teamRoot;
    const usesAcTeamTheme = pageRoot.dataset.teamTheme === "ac-team";
    const section = createElement("section", "mt-14 scroll-mt-24", undefined);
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
      undefined,
    );

    if (!teamRoot) {
      throw new Error("The AC Team page is missing its team root URL.");
    }

    section.id = "team-pages";
    heading.id = "team-pages-heading";
    section.setAttribute("aria-labelledby", heading.id);

    teamPages.forEach((teamPage) => {
      const pageCard = createElement(
        "article",
        "interactive-card flex min-h-60 flex-col rounded-xl bg-white p-6 shadow-sm",
      );
      pageCard.setAttribute("data-team-page-card", teamPage.id);
      const iconContainer = createElement(
        "div",
        usesAcTeamTheme
          ? "feature-icon mb-4 grid size-12 place-items-center rounded-full bg-red-50 text-[#ed0019]"
          : "feature-icon mb-4 grid size-12 place-items-center rounded-full bg-blue-50 text-blue-700",
      );
      const pageIcon = createElement("i", `bx ${teamPage.icon} text-2xl`);
      const pageCardLink = createElement(
        "a",
        usesAcTeamTheme
          ? "mt-auto inline-flex min-h-11 items-center gap-2 whitespace-nowrap pt-3 font-semibold text-[#ed0019] underline decoration-red-300 underline-offset-4 transition-colors hover:text-[#d40018] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          : "mt-auto inline-flex min-h-11 items-center gap-2 whitespace-nowrap pt-3 font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700",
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
          `The AC Team page "${teamPage.id}" is missing its icon.`,
        );
      }

      pageIcon.setAttribute("aria-hidden", "true");
      arrow.setAttribute("aria-hidden", "true");
      pageCardLink.href = `${teamRoot}${teamPage.id}/index.html`;
      pageCardLink.append(arrow);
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
        ? "team-overview-hero overflow-hidden rounded-2xl bg-gradient-to-br from-red-950 via-red-950 to-stone-900 text-white shadow-sm"
        : "overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 text-white",
    );
    const heroContent = createElement(
      "div",
      "grid items-center gap-8 px-6 py-10 sm:px-8 sm:py-12 md:grid-cols-2 md:gap-12",
    );
    const heroCopy = createElement("div", "", undefined);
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

  const createWorkflowDiagram = (diagramSource, headingText = "Workflow") => {
    const section = createElement("section", "mt-8");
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

  const createProjectVersionControlView = (project, onBack) => {
    const section = createElement("section", "mt-8");
    const backButton = createElement(
      "button",
      "inline-flex min-h-11 items-center gap-2 font-semibold text-[#ed0019] underline decoration-red-300 underline-offset-4 transition-colors hover:text-[#d40018] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700",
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
    const exampleDiagram = createWorkflowDiagram(
      'flowchart LR\n    A["Change"] --> B["Review"] --> C["Updated version"]',
      "Illustrative Version Control Flow",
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
        "mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2",
      );

      projects.forEach((project) => {
        const isStandaloneManual = project.name === "GoPick Manual";
        const projectItem = createElement(
          "li",
          "project-card rounded-xl border border-slate-200 bg-white p-5 shadow-sm",
        );
        projectItem.setAttribute("data-team-page-card", project.name);

        if (isStandaloneManual) {
          projectItem.classList.add("project-card-manual");
        }

        const projectCardLink = createElement(
          "a",
          "block rounded-md text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700",
        );
        const projectCategory = createElement(
          "p",
          "text-xs font-semibold uppercase tracking-wide text-red-700",
          "Project",
        );
        const projectHeading = createElement(
          "h3",
          "mt-1 text-xl font-semibold !text-red-900",
          project.name,
        );

        projectCardLink.href = "#project-version-control";
        projectCardLink.setAttribute(
          "aria-label",
          `View ${project.name} Version Control placeholder`,
        );
        projectCardLink.addEventListener("click", (event) => {
          event.preventDefault();
          onProjectSelect(project, projectCardLink);
        });
        projectCardLink.append(projectCategory, projectHeading);

        if (project.description) {
          projectCardLink.append(
            createElement(
              "p",
              "mt-2 leading-relaxed text-slate-600",
              project.description,
            ),
          );
        }

        if (project.subsystems?.length) {
          const subsystemList = createElement(
            "ul",
            "mt-3 space-y-3 border-l-2 border-red-100 pl-4",
          );

          project.subsystems.forEach((subsystem) => {
            const subsystemItem = createElement("li");
            const subsystemHeading = createElement(
              "h4",
              "text-sm font-semibold text-slate-800",
              subsystem.name,
            );
            const subsystemDescription = createElement(
              "p",
              "mt-1 text-sm leading-relaxed text-slate-600",
              subsystem.description,
            );

            subsystemItem.append(subsystemHeading, subsystemDescription);
            subsystemList.append(subsystemItem);
          });

          projectCardLink.append(subsystemList);
        }

        projectItem.append(projectCardLink);

        if (project.url) {
          const projectUrl = new URL(project.url);

          if (projectUrl.protocol !== "https:") {
            throw new Error(
              `AC Team project "${project.name}" must use HTTPS.`,
            );
          }

          const projectLinkSection = createElement(
            "div",
            "mt-4 border-t border-red-100 pt-4",
          );
          const projectLink = createElement(
            "a",
            "inline-flex min-h-11 items-center gap-2 font-semibold text-[#ed0019] transition-colors hover:text-[#d40018] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700",
          );
          const projectArrow = createElement(
            "i",
            "bx bx-right-arrow-alt text-xl -rotate-45",
          );
          const projectLinkText = createElement(
            "span",
            "decoration-red-300 underline-offset-4 hover:underline",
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
              "mt-4 border-t border-red-100 pt-4 text-sm text-slate-600",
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

  const createDevTreeItems = (members) => {
    const memberList = createElement(
      "ul",
      "mt-4 space-y-3 border-l-2 border-slate-200 pl-5",
    );

    members.forEach((member) => {
      const memberItem = createElement("li", "relative");
      const memberCard = createElement(
        "div",
        "rounded-lg bg-white p-4 shadow-sm",
      );
      const memberName = createElement(
        "h3",
        "font-semibold text-red-900",
        member.name,
      );
      const memberRole = createElement(
        "p",
        "mt-1 text-sm text-slate-600",
        member.role,
      );

      memberCard.append(memberName, memberRole);

      if (member.children.length > 0) {
        memberCard.append(createDevTreeItems(member.children));
      }

      memberItem.append(memberCard);
      memberList.append(memberItem);
    });

    return memberList;
  };

  const createDevTreeDirectory = (members) => {
    const section = createElement("section", "mt-8");
    const heading = createElement(
      "h2",
      "text-2xl font-semibold tracking-tight text-red-900",
      "Team and roles",
    );

    section.append(heading);

    if (members.length === 0) {
      const emptyState = createElement(
        "p",
        "mt-4 rounded-lg bg-red-50 p-4 leading-relaxed text-slate-700",
        "Team members and role assignments have not been added yet.",
      );

      section.append(emptyState);

      return section;
    }

    section.append(createDevTreeItems(members));

    return section;
  };

  const validateDevTreeMembers = (members) => {
    if (!Array.isArray(members)) {
      throw new Error("AC Team Dev Tree data must be an array.");
    }

    members.forEach((member) => {
      if (
        typeof member.name !== "string" ||
        typeof member.role !== "string" ||
        !Array.isArray(member.children)
      ) {
        throw new Error(
          "Every Dev Tree entry needs a name, role, and children.",
        );
      }

      validateDevTreeMembers(member.children);
    });
  };

  const renderTeamPage = (teamData, definitions) => {
    const pageId = pageRoot.dataset.teamPage;
    const isOverview = pageId === "overview";
    const isWorkflowHub = pageId === "job-order-workflow";
    const isProjectsPage = pageId === "projects";
    const isDevTreePage = pageId === "dev-tree";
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
      throw new Error(`AC Team page data "${pageId}" is missing.`);
    }

    if (!pageTitleText || !pageData.description) {
      throw new Error(`AC Team page metadata "${pageId}" is incomplete.`);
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
          undefined,
        );

        pageNotice.setAttribute("role", "note");
        appendText(pageNotice, pageData.notice, definitions);
        pageContent.append(pageNotice);
      }

      if (isWorkflowHub) {
        const workflowPage = teamData.workflows[pageData.workflowPageId];

        if (!workflowPage) {
          throw new Error(
            `AC Team workflow hub guide "${pageData.workflowPageId}" is missing.`,
          );
        }

        pageContent.append(
          createWorkflowManualSection(workflowPage, definitions),
        );
      }

      if (isProjectsPage) {
        const projectsDirectory = createProjectsDirectory(
          pageData.projects,
          (project, projectCardLink) => {
            const projectView = createProjectVersionControlView(project, () => {
              pageContent.replaceChildren(pageHeader, projectsDirectory);
              projectCardLink.focus();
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
        pageContent.append(createDevTreeDirectory(pageData.members));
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
      "AC Team page data could not be loaded. Please try again later.",
    );

    errorMessage.setAttribute("role", "alert");
    pageRoot.replaceChildren(errorMessage);
    pageRoot.setAttribute("aria-busy", "false");
    document.body.removeAttribute("data-team-page-loading");
    console.error("AC Team page rendering failed:", error);
  };

  const loadTeamPageData = async () => {
    const dataPath = pageRoot.dataset.teamData;

    if (!dataPath) {
      throw new Error("The AC Team page data URL is missing.");
    }

    const response = await fetch(new URL(dataPath, document.baseURI));

    if (!response.ok) {
      throw new Error(
        `AC Team page data could not be loaded (${response.status}).`,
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
      !Array.isArray(teamData.devTreePage.members) ||
      !teamData.workflows
    ) {
      throw new Error("AC Team page data has an invalid shape.");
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
      throw new Error("AC Team page data contains incomplete team pages.");
    }

    if (
      teamData.projectsPage.projects.some(
        (project) =>
          !project ||
          typeof project.name !== "string" ||
          (project.description !== undefined &&
            typeof project.description !== "string") ||
          (project.url !== undefined && typeof project.url !== "string") ||
          (project.versionControl !== undefined &&
            (!project.versionControl ||
              typeof project.versionControl.status !== "string")) ||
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
      throw new Error("AC Team project data contains an invalid entry.");
    }

    if (!teamData.workflows[teamData.workflowHub.workflowPageId]) {
      throw new Error("AC Team workflow hub guide is missing.");
    }

    validateDevTreeMembers(teamData.devTreePage.members);

    if (
      pageRoot.dataset.teamTheme &&
      pageRoot.dataset.teamTheme !== "ac-team"
    ) {
      throw new Error(
        `AC Team page theme "${pageRoot.dataset.teamTheme}" is unsupported.`,
      );
    }

    if (pageRoot.dataset.teamTheme === "ac-team") {
      document.body.classList.add("ac-team-page");
    }

    renderTeamPage(teamData, definitions);
  };

  loadTeamPageData().catch(showLoadError);
})();
