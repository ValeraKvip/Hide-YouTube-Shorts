(() => {
  "use strict";

  const defaults = {
    hideFeedShorts: true,
    hideSearchShorts: true,
    hideCollaborations: false
  };
  const root = document.documentElement;

  function apply(settings) {
    root.classList.toggle("no-shorts-feed", settings.hideFeedShorts);
    root.classList.toggle("no-shorts-search", settings.hideSearchShorts);
    root.classList.toggle("no-collaborations", settings.hideCollaborations);
  }

  function updateRoute() {
    const path = location.pathname;
    root.classList.toggle("no-shorts-feed-page", path === "/" || path.startsWith("/feed/"));
    root.classList.toggle("no-shorts-search-page", path === "/results");
  }

  apply(defaults);
  updateRoute();

  chrome.storage.local.get(defaults, apply);
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local") return;
    chrome.storage.local.get(defaults, apply);
  });

  addEventListener("yt-navigate-finish", updateRoute);
  addEventListener("popstate", updateRoute);
})();
