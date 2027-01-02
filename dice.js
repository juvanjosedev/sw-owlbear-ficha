// Dados 3D por cima do mapa: recebe o resultado já rolado (?n=2d6@3,4) e mostra os dados caindo com esses valores.
// Motor: @3d-dice/dice-box-threejs (MIT). O Owlbear abre esta página sem fundo e sem bloquear cliques no mapa.
const q = new URLSearchParams(location.search);
const n = q.get('n'), who = q.get('w') || '', label = q.get('l') || '', total = q.get('t') || '', auto = q.get('a') || '';
const card = document.getElementById('card');
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const showCard = () => {
  card.className = `on ${auto}`;
  card.innerHTML = `${esc(who)}${label ? ` · ${esc(label)}` : ''}<b>${esc(total)}</b>${q.get('d') ? `<small>${esc(q.get('d'))}</small>` : ''}`;
};
(async () => {
  try {
    if (!n || matchMedia('(prefers-reduced-motion: reduce)').matches) throw 0;
    const { default: DiceBox } = await import('./vendor/dice-box/dice-box-threejs.es.js');
    const box = new DiceBox('#dice', {
      assetPath: 'vendor/dice-box/', sounds: false, shadows: true, theme_surface: 'green-felt', theme_material: 'plastic',
      theme_customColorset: { name: 'latao', foreground: '#1b1206', background: '#efe3c2', outline: '#1b1206', edge: '#c9a24a', texture: 'none', material: 'plastic' },
      gravity_multiplier: 400, strength: 1.3, light_intensity: 0.95, baseScale: 100,
    });
    await box.initialize();
    await box.roll(n);
  } catch { /* sem 3D: mostra só o resultado */ }
  showCard();
})();
