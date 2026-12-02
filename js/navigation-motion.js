(function () {
  'use strict';

  window.createNavigationMotion = function (render) {
    let frame = null;

    function cancel() {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
    }

    function move(from, to, duration) {
      cancel();
      const start = performance.now();
      function step(now) {
        const progress = Math.max(0, Math.min(1, (now - start) / duration));
        render({
          lat: from.lat + (to.lat - from.lat) * progress,
          lng: from.lng + (to.lng - from.lng) * progress
        });
        frame = progress < 1 ? requestAnimationFrame(step) : null;
      }
      frame = requestAnimationFrame(step);
    }

    return { move, cancel };
  };
})();
