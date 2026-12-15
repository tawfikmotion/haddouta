/* حدوته — small bits of behaviour, no dependencies */
(function () {
  "use strict";

  var WA = "201095517898";

  // filter the stories grid
  var filters = document.getElementById("filters");
  var cards = Array.prototype.slice.call(document.querySelectorAll("#cards .card"));

  if (filters) {
    filters.addEventListener("click", function (e) {
      var btn = e.target.closest(".chip-btn");
      if (!btn) return;
      var kind = btn.getAttribute("data-filter");
      filters.querySelectorAll(".chip-btn").forEach(function (b) {
        b.classList.toggle("is-on", b === btn);
      });
      cards.forEach(function (c) {
        var show = kind === "all" || c.getAttribute("data-type") === kind;
        if (show) {
          c.removeAttribute("hidden");
        } else {
          c.setAttribute("hidden", "");
        }
      });
    });
  }

  // contact form -> whatsapp
  var form = document.getElementById("waForm");
  var hint = document.getElementById("formHint");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      var phone = form.elements.phone.value.trim();
      var svc = form.elements.service.value;
      var msg = form.elements.message.value.trim();

      if (!name || !phone) {
        hint.textContent = "محتاجين اسمك ورقمك عشان نقدر نرد عليك.";
        hint.classList.add("err");
        (name ? form.elements.phone : form.elements.name).focus();
        return;
      }

      var lines = ["السلام عليكم حدوته 👋", "الاسم: " + name, "الرقم: " + phone];
      if (svc) lines.push("محتاج: " + svc);
      if (msg) lines.push("التفاصيل: " + msg);

      hint.classList.remove("err");
      hint.textContent = "بنفتح واتساب…";
      window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    });
  }

  var yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();
})();
