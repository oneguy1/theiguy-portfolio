(function () {
  document.addEventListener(
    "click",
    function (event) {
      var link = event.target.closest("a[href]");
      if (!link || typeof gtag !== "function") return;

      var href = link.href;
      if (!href) return;
      if (
        href.indexOf("mailto:") === 0 ||
        href.indexOf("tel:") === 0 ||
        href.indexOf("javascript:") === 0
      ) {
        return;
      }

      var url;
      try {
        url = new URL(href, window.location.href);
      } catch (err) {
        return;
      }

      if (url.hostname === window.location.hostname) return;

      var card = link.closest(".link-card");
      var title = "";
      if (card) {
        var heading = card.querySelector("h2");
        title = heading ? heading.textContent.trim() : "";
      }
      if (!title) {
        title = (link.textContent || "").replace(/\s+/g, " ").trim();
      }

      gtag("event", "outbound_click", {
        link_url: url.href,
        link_domain: url.hostname,
        link_text: title.slice(0, 100),
        page_path: window.location.pathname,
      });
    },
    true
  );
})();
