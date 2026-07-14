(() => {
  "use strict";

  const defaults = {
    hideFeedShorts: true,
    hideSearchShorts: true,
    hideCollaborations: false
  };
  const inputs = Object.keys(defaults).map(id => document.getElementById(id));

  chrome.storage.local.get(defaults, settings => {
    for (const input of inputs) input.checked = settings[input.id];
  });

  for (const input of inputs) {
    input.addEventListener("change", () => {
      chrome.storage.local.set({ [input.id]: input.checked });
    });
  }
})();
