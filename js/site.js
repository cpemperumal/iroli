/* =========================================================
   IRÓLI website settings
   ---------------------------------------------------------
   THE ONLY LINE YOU NEED TO CHANGE:
   Put the foundation's real email address between the quotes.
   Every "Contact", "Donate", "Partner" and "Grant" button
   on the website will then send messages to that address.
   ========================================================= */

var IROLI_EMAIL = "your-email@example.com";

/* ---------- Nothing below this line needs changing ---------- */

(function () {
  var notSet = IROLI_EMAIL.indexOf("example.com") !== -1;

  // Show the email address wherever a page asks for it
  document.querySelectorAll("[data-email]").forEach(function (el) {
    el.textContent = notSet ? "[email address coming soon]" : IROLI_EMAIL;
    if (el.tagName === "A") el.href = "mailto:" + IROLI_EMAIL;
  });

  // Simple mailto links with a subject line
  document.querySelectorAll("[data-mail-subject]").forEach(function (el) {
    el.href = "mailto:" + IROLI_EMAIL + "?subject=" + encodeURIComponent(el.getAttribute("data-mail-subject"));
  });

  // Forms: turn the filled-in form into a ready-to-send email
  document.querySelectorAll("form.iroli-form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var subject = form.getAttribute("data-subject") || "Message from the IRÓLI website";
      var lines = [];
      form.querySelectorAll("input, select, textarea").forEach(function (field) {
        if (!field.name || field.type === "submit") return;
        var label = form.querySelector('label[for="' + field.id + '"]');
        var name = label ? label.textContent.replace(/\s*\*$/, "") : field.name;
        lines.push(name + ": " + (field.value || "-"));
      });
      var who = form.querySelector('[name="name"]');
      if (who && who.value) subject += " - " + who.value;
      window.location.href = "mailto:" + IROLI_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n\n"));
      var done = form.querySelector(".form-done");
      if (done) done.hidden = false;
    });
  });

  // Year in footer
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
