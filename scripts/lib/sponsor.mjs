const offers = [
  ['Xbox Series X|S', '15505-buy-grand-theft-auto-vi-xbox-series-x-s-microsoft-store', '€60.99', '−24%'],
  ['PlayStation 5', '15506-buy-grand-theft-auto-vi-playstation-5-playstation-store', '€67.99', '−15%'],
];

export const sponsorCard = `<aside class="wrap deal-top" aria-label="Instant Gaming sponsored offers">
  <div class="deal-panel">
    <div><p class="deal-brand">Instant Gaming <small>Sponsored</small></p>
    <h2>GTA VI on console</h2>
    <p class="deal-note">Choose your platform. VICEPULSE may earn a commission.</p></div>
    <div class="deal-options">${offers.map(([name, path, price, discount]) =>
      `<a href="https://www.instant-gaming.com/en/${path}/?igr=gamer-fa19557" rel="sponsored">
        <span><strong>${name}</strong><b data-price="${price}">View offer</b></span>
        <em data-discount="${discount}"></em><span aria-hidden="true">↗</span></a>`
    ).join('')}</div>
  </div>
  <script>
    (() => {
      const panel = document.currentScript.parentElement;
      const expires = Date.parse('2026-12-01T17:05:00Z');
      function refresh() {
        const fresh = Date.now() < expires;
        for (const el of panel.querySelectorAll('[data-price]')) el.textContent = fresh ? el.dataset.price : 'View offer';
        for (const el of panel.querySelectorAll('[data-discount]')) el.textContent = fresh ? el.dataset.discount : '';
      }
      refresh();
      if (Date.now() < expires) setTimeout(refresh, expires - Date.now() + 1);
    })();
  </script>
</aside>`;
