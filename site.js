// قائمة الجوال
document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      links.classList.toggle("open");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { links.classList.remove("open"); });
    });
  }

  // نموذج التواصل (واجهة فقط - يحتاج ربطًا بخدمة بريد)
  var form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = document.querySelector("#form-note");
      if (note) {
        note.style.display = "block";
        note.textContent = "شكرًا لتواصلكم. هذا النموذج تجريبي ويحتاج ربطًا بخدمة بريد لإرسال الرسائل فعليًا.";
      }
      form.reset();
    });
  }
});
