// ========================================
// Accessibility & Elderly-Friendly Info — verified shrine-specific information
// ========================================
(function () {
  var params = new URLSearchParams(window.location.search);
  var type = params.get('type'), id = params.get('id');
  if (!type || !id) return;
  var data = window.getSectionData ? window.getSectionData(type) : [];
  var temple = data.find(function (t) { return String(t.id) === String(id); });
  if (!temple || (temple.raw || {}).state === 'Celestial') return;
  var raw = temple.raw || {};
  function normalize(v) { return String(v || '').trim().toLowerCase(); }
  function resolve(record, key) {
    var loc = String(record.location || '').split(',').map(normalize);
    var district = normalize(record.district), state = normalize((record.raw || {}).state);
    if (state && state !== 'tamil nadu') return null;
    if (['murugan/m3','sapthasthanam/ss4'].indexOf(key) !== -1 && loc.indexOf('palani') !== -1 && district === 'dindigul') {
      return {
        transport:'Hill access by winch and rope car; confirm current operation and suitability directly.',
        source:'https://dindigul.nic.in/tourist-place/arulmigu-dhandayuthapani-swamy-temple-palani/',
        label:'Dindigul district Palani temple information'
      };
    }
    if (key === 'murugan/m21' && loc.indexOf('vadapalani') !== -1 && district === 'chennai') {
      return {
        transport:'Vadapalani Metro exits C/D serve the temple; CMRL lists a lift serving these entrances. The temple’s own wheelchair access is not verified here.',
        source:'https://chennaimetrorail.org/station-information/vadapalani/',
        label:'Chennai Metro Rail station facilities'
      };
    }
    return null;
  }
  var info = resolve(temple, type + '/' + id);
  var insertAfter = document.querySelector('.emergency-card') || document.querySelector('.photo-gallery-card') || document.querySelector('.detail-card');
  if (!insertAfter) return;
  var section = document.createElement('article');
  section.className = 'accessibility-card';
  function item(icon, label, value) {
    return '<div class="access-item"><span class="access-icon">' + icon + '</span><div><strong>' + label + '</strong><p>' + value + '</p></div></div>';
  }
  section.innerHTML = '<h3>Accessibility &amp; Elderly Info</h3><div class="access-grid">' +
    item('❓','Wheelchair','Not verified; ask this temple') +
    item('🪜','Steps','Not verified') +
    item('♿','Ramp','Not verified') +
    item('👴','Senior queue','Confirm with this temple before visiting') +
    (info ? item('🚡','Transport / access facilities',info.transport) : '') + '</div>' +
    '<p class="access-tip">Contact the temple before travel to confirm access to the entrance and inner shrine, assistance, and queue arrangements.</p>' +
    (info ? '<p class="access-tip">Source: <a href="' + info.source + '" target="_blank" rel="noopener">' + info.label + '</a></p>' : '');
  insertAfter.parentNode.insertBefore(section, insertAfter.nextSibling);
  // A verified transport option is not proof of wheelchair access throughout
  // the temple. Do not emit guessed accessibility badges on section cards.
})();
