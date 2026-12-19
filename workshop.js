(() => {
  const collections = {
    sports: [
      'Liverpool shirt at sunset', 'Assembling a golden trophy', 'Ronaldo — The Last Dance',
      'Messi with the World Cup', 'Marmoush — Mission Completed', 'Zizo — Mission Completed',
      'Salah — Mission Completed', 'Trezeguet — Mission Completed', 'Salah — Man of the Match', 'Zizo — Do It Again'
    ],
    saudi: [
      'Traditional dress and woven textiles', 'Saudi National Day coffee poster',
      'Coffee in a traditional sitting room', 'Heritage textiles and Kingdom Centre at dusk',
      'A walk past green textiles and Saudi landmarks'
    ],
    makeup: [
      'BeautyRx makeup remover in a blue studio', 'MAC foundation against a cream arch',
      'MAC foundation in a marble studio', 'Close-up with MAC foundation and curved shadows',
      'MAC foundation beside the cheek', 'MAC foundation in front of a circular backdrop',
      'Angled beauty portrait with MAC foundation'
    ],
    perfume: [
      'Dior Sauvage on sunlit marble', 'Water droplets on blue glass',
      'Angled view of the Sauvage bottle', 'Sauvage on marble from above'
    ]
  };
  const viewer = document.querySelector('#ai-view');
  const image = viewer.querySelector('img');
  const [close, previous, next] = viewer.querySelectorAll('button');
  let group, index, start;
  function show(step) {
    const items = collections[group];
    index = (index + step + items.length) % items.length;
    image.src = 'assets/ai-' + group + '-' + (index + 1) + '.webp';
    image.alt = items[index];
    viewer.querySelector('span').textContent = (index + 1) + ' / ' + items.length;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      image.animate([{opacity:.45}, {opacity:1}], {duration:240});
    }
  }
  document.querySelectorAll('.ai-card').forEach(card => {
    card.addEventListener('click', event => {
      event.preventDefault();
      group = card.dataset.collection;
      viewer.querySelector('strong').textContent = card.querySelector('strong').textContent;
      index = 0;
      show(0);
      viewer.showModal();
    });
  });
  close.onclick = () => viewer.close();
  previous.onclick = () => show(-1);
  next.onclick = () => show(1);
  viewer.addEventListener('keydown', event => {
    event.stopPropagation();
    if (event.key === 'ArrowRight') show(1);
    if (event.key === 'ArrowLeft') show(-1);
  });
  image.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0].clientX : null;
  }, {passive:true});
  image.addEventListener('touchend', event => {
    if (start === null) return;
    const delta = event.changedTouches[0].clientX - start;
    if (Math.abs(delta) > 48) show(delta < 0 ? 1 : -1);
    start = null;
  });
})();
