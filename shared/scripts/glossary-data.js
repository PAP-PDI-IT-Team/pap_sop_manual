(() => {
  "use strict";

  const glossaryDataUrl = new URL(
    "../data/glossary.json",
    document.currentScript.src,
  );
  let glossaryDataPromise;

  const validateGlossaryData = (glossaryData) => {
    if (!glossaryData || !Array.isArray(glossaryData.entries)) {
      throw new Error("Glossary data must contain an entries array.");
    }

    glossaryData.entries.forEach((entry) => {
      if (
        typeof entry.term !== "string" ||
        typeof entry.definition !== "string"
      ) {
        throw new Error("Every glossary entry needs a term and definition.");
      }
    });

    return glossaryData;
  };

  const loadGlossaryData = () => {
    if (!glossaryDataPromise) {
      glossaryDataPromise = fetch(glossaryDataUrl)
        .then((response) => {
          if (!response.ok) {
            throw new Error(
              `Glossary data could not be loaded (${response.status}).`,
            );
          }

          return response.json();
        })
        .then(validateGlossaryData);
    }

    return glossaryDataPromise;
  };

  const findGlossaryEntry = (term, glossaryData) => {
    const normalizedTerm = term.trim().toLocaleLowerCase();
    const glossaryEntry = glossaryData.entries.find(
      (entry) => entry.term.toLocaleLowerCase() === normalizedTerm,
    );

    if (!glossaryEntry) {
      throw new Error(`Glossary tooltip term "${term}" was not found.`);
    }

    return glossaryEntry;
  };

  const appendTextWithGlossaryTooltips = (container, text, glossaryData) => {
    const glossaryTokenPattern = /\[\[([^\]]+)\]\]/gu;
    let textPosition = 0;
    let glossaryTokenMatch;

    while ((glossaryTokenMatch = glossaryTokenPattern.exec(text))) {
      container.append(
        document.createTextNode(
          text.slice(textPosition, glossaryTokenMatch.index),
        ),
      );

      const glossaryEntry = findGlossaryEntry(
        glossaryTokenMatch[1],
        glossaryData,
      );
      const termElement = document.createElement(
        glossaryEntry.expansion ? "abbr" : "span",
      );
      const tooltipText = glossaryEntry.expansion
        ? `${glossaryEntry.term} - ${glossaryEntry.expansion}. ${glossaryEntry.definition}`
        : `${glossaryEntry.term}. ${glossaryEntry.definition}`;

      termElement.className =
        "cursor-help border-b border-dotted border-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700";
      termElement.textContent = glossaryEntry.term;
      termElement.title = tooltipText;
      termElement.setAttribute("aria-label", tooltipText);
      termElement.tabIndex = 0;
      container.append(termElement);

      textPosition = glossaryTokenMatch.index + glossaryTokenMatch[0].length;
    }

    container.append(document.createTextNode(text.slice(textPosition)));
  };

  window.siteScripts = window.siteScripts || {};
  window.siteScripts.glossaryData = {
    load: loadGlossaryData,
    appendText: appendTextWithGlossaryTooltips,
  };
})();
