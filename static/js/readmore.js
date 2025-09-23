document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.read-more-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetSelector = btn.getAttribute('data-target');
      const container = document.querySelector(targetSelector);
      const shortText = container.querySelector('.short');
      const fullText = container.querySelector('.full');

      if (window.getComputedStyle(fullText).display === 'none') {
        // Show full
        fullText.style.display = 'block';
        shortText.style.display = 'none';
        btn.textContent = 'Show less';
      } else {
        // Show short
        fullText.style.display = 'none';
        shortText.style.display = 'block';
        btn.textContent = 'Read more';
      }
    });
  });
});
