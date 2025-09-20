// static/js/readmore.js
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.read-more-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetSelector = btn.getAttribute('data-target');
      var container = document.querySelector(targetSelector);
      if (!container) return;
      container.classList.toggle('expanded');
      btn.textContent = container.classList.contains('expanded') ? 'Show less' : 'Read more';
    });
  });
});
