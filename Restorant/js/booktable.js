/* ============================================
   PUREMENT — Book a Table JS
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  // ── Time Slot Selection ────────────────────
  const slots = document.querySelectorAll('.time-slot');
  // helper: convert "12:30 PM" to 24-hour "HH:MM" for <input type="time">
  function convertTo24(str) {
    var m = str.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
    if (!m) return '';
    var h = parseInt(m[1], 10);
    var min = m[2];
    var ampm = m[3].toUpperCase();
    if (ampm === 'AM') {
      if (h === 12) h = 0;
    } else {
      if (h !== 12) h += 12;
    }
    return (h < 10 ? '0' + h : '' + h) + ':' + min;
  }

  const timeInput = document.getElementById('time');
  slots.forEach(function (slot) {
    slot.addEventListener('click', function () {
      slots.forEach(function (s) { s.classList.remove('selected'); });
      slot.classList.add('selected');
      if (timeInput) {
        var t = convertTo24(slot.textContent.trim());
        if (t) timeInput.value = t;
      }
    });
  });

  // ── Book Now Popup ─────────────────────────
  const openBtn = document.querySelector('.book-btn');
  const popup = document.getElementById('myForm');
  const closeBtn = document.querySelector('.btn.cancel');

  if (openBtn && popup) {
    openBtn.addEventListener('click', function () {
      popup.classList.add('active');
    });
  }

  if (closeBtn && popup) {
    closeBtn.addEventListener('click', function () {
      popup.classList.remove('active');
    });
  }

  // Close popup on overlay click
  if (popup) {
    popup.addEventListener('click', function (e) {
      if (e.target === popup) {
        popup.classList.remove('active');
      }
    });
  }

});
