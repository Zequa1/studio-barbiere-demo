/* ==============================================================
   STUDIO BARBIERE · Minimal-JavaScript (alle Seiten)
   Kein Framework, keine Abhängigkeiten.
   1. Mobile Navigation (Hamburger)
   2. Header-Schatten beim Scrollen
   3. Kontaktformular-Platzhalter (nur auf kontakt.html vorhanden)
   4. Jahreszahl im Footer
   ============================================================== */

(function () {
  "use strict";

  /* ----------------------------------------------------------
     1. Mobile Navigation: Hamburger öffnet/schliesst das Menü
     ---------------------------------------------------------- */
  var navToggle = document.getElementById("nav-toggle");
  var siteNav = document.getElementById("site-nav");

  navToggle.addEventListener("click", function () {
    var isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Navigation schliessen" : "Navigation öffnen"
    );
  });

  /* ----------------------------------------------------------
     2. Header: dezenter Schatten, sobald die Seite gescrollt ist
     ---------------------------------------------------------- */
  var header = document.getElementById("site-header");

  function updateHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  }

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  /* ----------------------------------------------------------
     3. Kontaktformular: Platzhalter-Verhalten.
        Existiert nur auf kontakt.html – darum die Abfrage.
        HIER SPÄTER DIE ZUSTELLUNG EINBAUEN – z.B. fetch() an ein
        PHP-Skript auf dem Infomaniak-Hosting. Bis dahin wird nur
        die Erfolgsmeldung angezeigt und das Formular geleert.
     ---------------------------------------------------------- */
  var form = document.getElementById("contact-form");

  if (form) {
    var success = document.getElementById("form-success");

    form.addEventListener("submit", function (event) {
      event.preventDefault(); // verhindert das echte Absenden

      // TODO: Zustellung ergänzen, z.B.:
      // fetch("kontakt.php", { method: "POST", body: new FormData(form) })

      form.reset();
      success.hidden = false;
      success.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  /* ----------------------------------------------------------
     4. Footer: aktuelle Jahreszahl einsetzen
     ---------------------------------------------------------- */
  var yearEls = document.querySelectorAll(".js-year");
  for (var i = 0; i < yearEls.length; i++) {
    yearEls[i].textContent = new Date().getFullYear();
  }
})();
