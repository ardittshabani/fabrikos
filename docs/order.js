(() => {
  const f = document.getElementById('order'), $ = id => document.getElementById(id), alert_ = f.querySelector('[role=alert]'), out = f.querySelector('output');
  const code = s => s.toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/(.{4})(?=.)/g, '$1-');
  const total = () => { $('o-total').textContent = `${f.dataset.price * $('o-koha').value} €`; };
  $('o-kodi').value = code(new URLSearchParams(location.search).get('kodi') || '').slice(0, 14);
  $('o-koha').onchange = total; total();
  const order = () => {
    alert_.hidden = out.hidden = true;
    const k = code($('o-kodi').value), firm = $('o-firma').value.trim();
    const wrong = !/^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(k) ? ['o-kodi', 'Kodi i instalimit ka 12 shenja, p.sh. A1B2-C3D4-E5F6. Kopjojeni nga faqja Abonimi në FabrikOS.'] : !firm ? ['o-firma', 'Shkruani emrin e kompanisë.'] : null;
    if (wrong) { alert_.textContent = wrong[1]; alert_.hidden = false; $(wrong[0]).focus(); return null; }
    return `Përshëndetje,\n\nDëshirojmë FabrikOS Pro.\n\nKompania: ${firm}\nKodi i instalimit: ${k}\nPeriudha: ${$('o-koha').value} muaj\nGjithsej: ${$('o-total').textContent}\n`;
  };
  const say = t => { out.textContent = t; out.hidden = false; };
  f.onsubmit = e => { e.preventDefault(); const t = order(); if (!t) return;
    location.href = `mailto:${f.dataset.email}?subject=${encodeURIComponent('Porosi FabrikOS Pro')}&body=${encodeURIComponent(t)}`;
    say(`Dërgojeni emailin që u hap. Nëse nuk u hap asgjë, kopjoni porosinë dhe dërgojeni te ${f.dataset.email}.`); };
  $('o-copy').onclick = async () => { const t = order(); if (!t) return;
    try { await navigator.clipboard.writeText(t); say(`Porosia u kopjua. Dërgojeni te ${f.dataset.email}.`); } catch { say(t); } };
})();
