/* Marks the navigation link of the page being viewed, so that the stylesheet
   can underline it. This file needs no changes when pages are added. */
(function () {
  var page = window.location.pathname.split("/").pop() || "index.html";
  if (page.indexOf(".") === -1) {
    page += ".html";
  }
  var links = document.querySelectorAll(".site-nav a");
  for (var i = 0; i < links.length; i++) {
    if (links[i].getAttribute("href") === page) {
      links[i].setAttribute("aria-current", "page");
    }
  }
})();
