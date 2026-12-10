(() => {
  "use strict";

  const diagramLibraryUrl =
    "https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.esm.min.mjs";

  let diagramLibraryPromise;

  const loadDiagramLibrary = () => {
    if (!diagramLibraryPromise) {
      diagramLibraryPromise = import(diagramLibraryUrl).then((module) => {
        const diagramRenderer = module.default;

        diagramRenderer.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "default",
          flowchart: {
            htmlLabels: false,
          },
        });

        return diagramRenderer;
      });
    }

    return diagramLibraryPromise;
  };

  const showDiagramWarning = (target, message) => {
    const warning = document.createElement("p");

    warning.className =
      "my-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800";
    warning.textContent = message;

    target.before(warning);
  };

  const completeMarkdownRendering = () => {
    const contentElement = document.querySelector("[data-markdown-content]");
    const footerElement = document.querySelector("footer");

    if (contentElement) contentElement.setAttribute("aria-busy", "false");
    if (footerElement) footerElement.hidden = false;
  };

  const renderMarkdownDiagrams = async (isMarkdownReady = false) => {
    const codeBlocks = document.querySelectorAll(
      ".markdown-content pre > code.language-mermaid",
    );

    if (!codeBlocks.length) {
      if (isMarkdownReady) completeMarkdownRendering();

      return;
    }

    try {
      const diagramRenderer = await loadDiagramLibrary();

      for (const codeBlock of codeBlocks) {
        const source = codeBlock.textContent.trim();
        const diagram = document.createElement("div");

        diagram.className = "mermaid rendered-diagram";
        diagram.textContent = source;
        codeBlock.parentElement.replaceWith(diagram);

        try {
          await diagramRenderer.run({ nodes: [diagram] });
        } catch (error) {
          console.error("Diagram could not be rendered:", error);

          const fallback = document.createElement("pre");
          const fallbackCode = document.createElement("code");

          fallbackCode.textContent = source;
          fallback.append(fallbackCode);
          diagram.replaceWith(fallback);
          showDiagramWarning(
            fallback,
            "This diagram could not be rendered. Check its syntax.",
          );
        }
      }
    } catch (error) {
      console.error("Diagram renderer could not be loaded:", error);

      codeBlocks.forEach((codeBlock) => {
        showDiagramWarning(
          codeBlock.parentElement,
          "The diagram renderer could not be loaded. The diagram source is shown below.",
        );
      });

      if (isMarkdownReady) completeMarkdownRendering();

      return;
    }

    if (isMarkdownReady) completeMarkdownRendering();
  };

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      () => renderMarkdownDiagrams(),
      {
        once: true,
      },
    );
  } else {
    renderMarkdownDiagrams();
  }

  document.addEventListener("markdown:rendered", () =>
    renderMarkdownDiagrams(true),
  );
})();
