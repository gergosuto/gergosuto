(function () {
  var SELECTOR = 'img[src*="/images/"]';   // which images open the lightbox
  var box = document.querySelector('.lightbox');
  var big = box.querySelector('img');
  var closeBtn = box.querySelector('.lightbox-close');
  var lastFocus = null;

  box.hidden = false; // CSS controls visibility via .open

  function open(img) {
    lastFocus = document.activeElement;
    big.src = img.currentSrc || img.src;
    big.alt = img.alt || '';
    box.classList.add('open');
    document.body.style.overflow = 'hidden';   // stop page scrolling behind
    closeBtn.focus();
  }

  function close() {
    box.classList.remove('open');
    document.body.style.overflow = '';
    big.removeAttribute('src');
    if (lastFocus) lastFocus.focus();
  }

  // Open: one listener for all matching images
  document.addEventListener('click', function (e) {
    var img = e.target.closest(SELECTOR);
    if (img && !box.contains(img)) {
      e.preventDefault();      // in case the image is wrapped in a link
      open(img);
    }
  });

  // Close: X button, click anywhere on the dark area or photo, or Escape
  box.addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && box.classList.contains('open')) close();
  });
})();