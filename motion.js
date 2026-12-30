(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;

  var vh = window.innerHeight || 800;
  var targets = document.querySelectorAll('section, figure, .band img');

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });

  Array.prototype.forEach.call(targets, function (el) {
    var r = el.getBoundingClientRect();
    if (r.top < vh * 0.92) {
      el.classList.add('reveal', 'in');
    } else {
      el.classList.add('reveal');
      io.observe(el);
    }
  });
})();
