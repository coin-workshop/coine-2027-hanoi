/* COINE site script: mobile menu and important-dates status. No dependencies. */
(function () {
  "use strict";

  // Mobile menu ---------------------------------------------------------------
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  if (toggle && nav) {
    toggle.hidden = false;

    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    };

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // Important dates -----------------------------------------------------------
  // Deadlines are Anywhere on Earth (UTC-12): a date stays open until it has
  // ended everywhere. Past dates are dimmed and the next one is highlighted.
  var DAY = 86400000;
  var aoe = new Date(Date.now() - 12 * 3600000);
  var todayAoE = Date.UTC(aoe.getUTCFullYear(), aoe.getUTCMonth(), aoe.getUTCDate());

  var lists = document.querySelectorAll(".dates");
  Array.prototype.forEach.call(lists, function (list) {
    var foundNext = false;
    var items = list.querySelectorAll(".dates__item[data-date]");

    Array.prototype.forEach.call(items, function (item) {
      var day = Date.parse(item.getAttribute("data-date") + "T00:00:00Z");
      if (isNaN(day)) return;

      var diff = Math.round((day - todayAoE) / DAY);

      if (diff < 0) {
        item.classList.add("is-past");
        return;
      }

      if (!foundNext) {
        foundNext = true;
        item.classList.add("is-next");

        var status = item.querySelector(".dates__status");
        if (status) {
          status.textContent =
            diff === 0 ? "Next: today" :
            diff === 1 ? "Next: tomorrow" :
            "Next: in " + diff + " days";
          status.hidden = false;
        }
      }
    });
  });
})();
