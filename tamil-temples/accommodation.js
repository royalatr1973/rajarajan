// ========================================
// Accommodation Finder — exact verified temple providers, otherwise maps
// ========================================
(function () {
  var params = new URLSearchParams(window.location.search);
  var type = params.get('type'), id = params.get('id');
  if (!type || !id) return;
  var data = window.getSectionData ? window.getSectionData(type) : [];
  var temple = data.find(function (t) { return String(t.id) === String(id); });
  if (!temple || (temple.raw || {}).state === 'Celestial') return;
  var raw = temple.raw || {};
  function norm(s) { return String(s || '').trim().toLowerCase(); }
  var location = String(temple.location || '').split(',').map(norm), district = norm(temple.district), state = norm(raw.state), key = type + '/' + id;
  var providers = [
    { ids:['murugan/m3','sapthasthanam/ss4'], loc:['palani'], districts:['dindigul'], states:['tamil nadu'], name:'Palani temple accommodation facilities', url:'https://palanimurugan.hrce.tn.gov.in/hrcehome/facility.php?tid=32203' },
    { ids:['dd/96'], loc:['tirumala'], districts:['chittoor','tirupati'], states:['andhra pradesh'], name:'Tirumala Tirupati Devasthanams', url:'https://ttdevasthanams.ap.gov.in/' },
    { ids:['jyotirlinga/j7','pps/274'], loc:['varanasi','kasi (varanasi)'], districts:['varanasi','uttar pradesh'], states:['uttar pradesh'], name:'Kashi Vishwanath Trust guest house information', url:'https://shrikashivishwanath.org/home/guesthouse' },
    { ids:['jyotirlinga/j1'], loc:['veraval'], districts:['gir somnath'], states:['gujarat'], name:'Shree Somnath Trust accommodation', url:'https://somnath.org/' },
    { ids:['jyotirlinga/j3'], loc:['ujjain'], districts:['ujjain'], states:['madhya pradesh'], name:'Mahakaleshwar Atithi Niwas', url:'https://www.shrimahakaleshwar.mp.gov.in/' }
  ];
  var provider = providers.find(function (p) {
    return p.ids.indexOf(key) !== -1 && p.districts.indexOf(district) !== -1 &&
      p.loc.some(function (l) { return location.indexOf(l) !== -1; }) &&
      (!state || p.states.indexOf(state) !== -1);
  });
  var insertAfter = document.querySelector('.how-to-reach-card') || document.querySelector('.timings-card') || document.querySelector('.detail-card');
  if (!insertAfter) return;
  var section = document.createElement('article');
  section.className = 'accommodation-card';
  var q = [temple.name, temple.location, temple.district, raw.state].filter(function (v) { return !!v && v !== '—'; }).join(', ');
  function mapLink(label, search) {
    return '<a href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(search + ' near ' + q) + '" target="_blank" rel="noopener" class="accom-link">' + label + '</a>';
  }
  var trusted = provider ?
    '<div class="accom-trust"><div class="accom-trust-name"><a href="' + provider.url + '" target="_blank" rel="noopener">' + provider.name + '</a></div><p>Official information; verify availability and terms before booking.</p></div>' :
    '<p>Temple-managed accommodation is not verified here. Search near this temple or contact its own office.</p>';
  section.innerHTML = '<h3>Stay Near This Temple</h3>' + trusted +
    '<div class="accom-links">' + mapLink('Dharamshalas', 'dharamshala') + mapLink('Hotels', 'hotel') +
    mapLink('Budget Lodges', 'lodge') + '<a href="https://yatradham.org/" target="_blank" rel="noopener" class="accom-link">YatraDham.org (third-party search)</a></div>';
  insertAfter.parentNode.insertBefore(section, insertAfter.nextSibling);
})();
