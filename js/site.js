/* =========================================================
   IRÓLI website settings
   ---------------------------------------------------------
   THE ONLY LINE YOU NEED TO CHANGE:
   Put the foundation's real email address between the quotes.
   Every "Contact", "Donate", "Partner" and "Grant" button
   on the website will then send messages to that address.
   ========================================================= */

var IROLI_EMAIL = "iroli.cancer.foundation@gmail.com";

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

  // Events: registration status, countdown and "Register now" buttons
  var events = document.querySelectorAll(".event[data-reg]");
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function tick() {
    var now = Date.now();
    events.forEach(function (ev) {
      var start = new Date(ev.getAttribute("data-start")).getTime();
      var reg = ev.getAttribute("data-reg");
      if (start <= now) reg = "closed";
      var badge = ev.querySelector(".reg-status");
      var cd = ev.querySelector(".countdown");
      var btn = ev.querySelector(".reg-btn");
      badge.className = "reg-status reg-" + reg;
      badge.textContent = reg === "open" ? "Registration open" : reg === "closed" ? "Registration closed" : "Registration opens soon";
      ev.classList.toggle("is-closed", reg === "closed");
      if (cd) cd.hidden = reg !== "open";
      if (btn) btn.hidden = reg !== "open";
      if (reg === "open" && cd) {
        var t = Math.max(0, Math.floor((start - now) / 1000));
        cd.querySelector('[data-cd="d"]').textContent = Math.floor(t / 86400);
        cd.querySelector('[data-cd="h"]').textContent = pad(Math.floor(t % 86400 / 3600));
        cd.querySelector('[data-cd="m"]').textContent = pad(Math.floor(t % 3600 / 60));
        cd.querySelector('[data-cd="s"]').textContent = pad(t % 60);
      }
    });
  }
  if (events.length) {
    tick();
    setInterval(tick, 1000);
    document.querySelectorAll(".reg-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        var sel = document.getElementById("r-event");
        var title = b.closest(".event").getAttribute("data-title");
        if (sel) sel.value = title;
      });
    });
  }

  // Year in footer
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
