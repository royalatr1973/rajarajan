// ========================================
// Emergency & Helpline Contacts
// Verified, jurisdiction-specific contacts only. No substring matching.
// ========================================
(function () {
  var params = new URLSearchParams(window.location.search);
  var type = params.get('type');
  var id = params.get('id');
  if (!type || !id) return;

  var data = window.getSectionData ? window.getSectionData(type) : [];
  var temple = data.find(function (t) { return String(t.id) === String(id); });
  if (!temple) return;
  var raw = temple.raw || {};
  function normalize(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' '); }
  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, function (ch) {
      return {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[ch];
    });
  }
  function sourceLink(url, text) {
    return '<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener">' + escapeHtml(text) + '</a>';
  }
  function phone(label, number) {
    return '<div><strong>' + escapeHtml(label) + '</strong><a href="tel:' +
      number.replace(/[^0-9+]/g, '') + '">' + escapeHtml(number) + '</a></div>';
  }
  var locationParts = String(temple.location || '').split(',').map(normalize);
  var district = normalize(temple.district);
  var state = normalize(raw.state);
  var explicitStates = ["tamil nadu","odisha","orissa","kerala","andhra pradesh","gujarat","uttar pradesh","uttarakhand","madhya pradesh","maharashtra","jharkhand","karnataka","west bengal","himachal pradesh","nepal","sri lanka","celestial"];
  var statedLocationState = locationParts.find(function (part) { return explicitStates.indexOf(part) !== -1; });
  var key = type + '/' + id;

  var localHtml = '';
  // Keep source-specific local cards only where the jurisdiction is verified.
  // An unverified office/hospital/police number is worse than no number at all.
  if (key === 'pps/5' && locationParts.indexOf('sivapuri') !== -1 && district === 'cuddalore' && (!state || state === 'tamil nadu') && (!statedLocationState || statedLocationState === 'tamil nadu')) {
    localHtml = '<div class="emergency-local"><h4>Cuddalore district information</h4>' +
      '<div class="emergency-local-grid">' + phone('District disaster control room', '1077') +
      phone('Medical advice helpline', '104') + '</div>' +
      '<p>' + sourceLink('https://cuddalore.nic.in/helpline/', 'Official Cuddalore helplines') +
      ' · ' + sourceLink('https://hrce.tn.gov.in/hrcehome/index_temple.php?tid=20718', 'Official temple page') + '</p></div>';
  } else if (key === 'murugan/m21' && locationParts.indexOf('vadapalani') !== -1 && district === 'chennai' && (!state || state === 'tamil nadu') && (!statedLocationState || statedLocationState === 'tamil nadu')) {
    localHtml = '<div class="emergency-local"><h4>Vadapalani, Chennai</h4>' +
      '<p>For nearby hospitals and police facilities, see the official Metro station information. For temple enquiries, use the official HR&amp;CE contact page.</p>' +
      '<p>' + sourceLink('https://chennaimetrorail.org/station-information/vadapalani/', 'CMRL local facilities') +
      ' · ' + sourceLink('https://vadapalaniandavar.hrce.tn.gov.in/hrcehome/index_temple.php?action=contact_us&tid=6', 'Vadapalani temple contact') + '</p></div>';
  } else if (locationParts.indexOf('puri') !== -1 && district === 'puri' &&
       (!state || state === 'odisha' || state === 'orissa') &&
       (!statedLocationState || statedLocationState === 'odisha' || statedLocationState === 'orissa')) {
    localHtml = '<div class="emergency-local"><h4>Puri district helplines</h4>' +
      '<div class="emergency-local-grid">' + phone('District medical helpline', '06752-222175') +
      phone('District emergency helpline', '06752-223237') + '</div>' +
      '<p>' + sourceLink('https://puri.odisha.gov.in/en', 'Official Puri district helplines') + '</p></div>';
  }

  var insertAfter = document.querySelector('.photo-gallery-card') || document.querySelector('.pooja-booking-card') || document.querySelector('.weather-card') || document.querySelector('.detail-card');
  if (!insertAfter) return;
  var section = document.createElement('article');
  section.className = 'emergency-card';

  if (state === 'celestial') return;
  if (state === 'nepal' || state === 'sri lanka' || district === 'sri lanka') {
    section.innerHTML = '<h3>Emergency &amp; Helpline</h3><p>Check local emergency services for this country; the Indian helplines do not apply.</p>';
  } else {
    function item(icon, label, number, critical) {
      return '<div class="emergency-item' + (critical ? ' emergency-critical' : '') + '"><span>' + icon + '</span>' + phone(label, number) + '</div>';
    }
    section.innerHTML = '<h3>Emergency &amp; Helpline</h3>' + localHtml +
      (localHtml ? '' : '<p>Local contacts have not been verified for this temple. Use the national emergency number in India.</p>') +
      '<div class="emergency-universal">' +
      item('🚨', 'India emergency (police, fire, medical)', '112', true) +
      item('🚑', 'Ambulance (where available)', '108') +
      item('👮', 'Police', '100') +
      item('🔥', 'Fire', '101') +
      item('👩', 'Women helpline (where available)', '181') +
      item('🏛️', 'India tourist information', '1363') +
      '</div><p>Sources: ' +
      sourceLink('https://www.mha.gov.in/emergency-response-support-system-erss', 'Ministry of Home Affairs (112)') + ' · ' +
      sourceLink('https://www.tourism.gov.in/', 'Ministry of Tourism (1363)') + '</p>';
  }
  insertAfter.parentNode.insertBefore(section, insertAfter.nextSibling);
})();
