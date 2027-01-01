// ========================================
// Online Pooja Booking Links — exact shrine identity, not name fragments
// ========================================
(function () {
  var params = new URLSearchParams(window.location.search);
  var type = params.get('type');
  var id = params.get('id');
  if (!type || !id) return;
  var data = window.getSectionData ? window.getSectionData(type) : [];
  var temple = data.find(function (t) { return String(t.id) === String(id); });
  if (!temple || (temple.raw || {}).state === 'Celestial') return;

  // Verified official portal sources for these exact records only.
  // A name such as "Palani", "Ranganatha" or "Vishwanath" is not an identity.
  var catalogue = [
  {
    "ids": [
      "pps/5"
    ],
    "loc": [
      "sivapuri"
    ],
    "districts": [
      "cuddalore"
    ],
    "states": [
      "tamil nadu"
    ],
    "name": "Uchinathar Temple (Sivapuri)",
    "url": "https://hrce.tn.gov.in/hrcehome/index_temple.php?tid=20718"
  },
  {
    "ids": [
      "murugan/m21"
    ],
    "loc": [
      "vadapalani"
    ],
    "districts": [
      "chennai"
    ],
    "states": [
      "tamil nadu"
    ],
    "name": "Vadapalani Andavar Temple",
    "url": "https://vadapalaniandavar.hrce.tn.gov.in/"
  },
  {
    "ids": [
      "murugan/m3",
      "sapthasthanam/ss4"
    ],
    "loc": [
      "palani"
    ],
    "districts": [
      "dindigul"
    ],
    "states": [
      "tamil nadu"
    ],
    "name": "Palani Dhandayuthapaniswamy Temple",
    "url": "https://palanimurugan.hrce.tn.gov.in/"
  },
  {
    "ids": [
      "dd/1",
      "featured/f5"
    ],
    "loc": [
      "sri rangam",
      "srirangam"
    ],
    "districts": [
      "tiruchirapalli",
      "tiruchirappalli"
    ],
    "states": [
      "tamil nadu"
    ],
    "name": "Srirangam Ranganathaswamy Temple",
    "url": "https://srirangamranganathar.hrce.tn.gov.in/"
  },
  {
    "ids": [
      "dd/96"
    ],
    "loc": [
      "tirumala"
    ],
    "districts": [
      "chittoor",
      "tirupati"
    ],
    "states": [
      "andhra pradesh"
    ],
    "name": "Tirumala Tirupati Devasthanams",
    "url": "https://ttdevasthanams.ap.gov.in/"
  },
  {
    "ids": [
      "featured/f2",
      "amman/a1",
      "shaktipeethas/sp2",
      "pps/81",
      "panchasabhai/ps2"
    ],
    "loc": [
      "madurai"
    ],
    "districts": [
      "madurai"
    ],
    "states": [
      "tamil nadu"
    ],
    "name": "Meenakshi Amman Temple (Madurai)",
    "url": "https://maduraimeenakshi.hrce.tn.gov.in/"
  },
  {
    "ids": [
      "featured/f3",
      "pps/82",
      "jyotirlinga/j11",
      "chardham/cd4"
    ],
    "loc": [
      "rameswaram"
    ],
    "districts": [
      "ramanathapuram"
    ],
    "states": [
      "tamil nadu"
    ],
    "name": "Rameswaram Ramanathaswamy Temple",
    "url": "https://rameswaramramanathar.hrce.tn.gov.in/"
  },
  {
    "ids": [
      "featured/f6",
      "pps/76",
      "amman/a17"
    ],
    "loc": [
      "mylapore"
    ],
    "districts": [
      "chennai"
    ],
    "states": [
      "tamil nadu"
    ],
    "name": "Kapaleeswarar Temple (Mylapore)",
    "url": "https://mylaikapaleeswarar.hrce.tn.gov.in/"
  },
  {
    "ids": [
      "jyotirlinga/j7",
      "pps/274"
    ],
    "loc": [
      "varanasi",
      "kasi (varanasi)"
    ],
    "districts": [
      "varanasi",
      "uttar pradesh"
    ],
    "states": [
      "uttar pradesh"
    ],
    "name": "Kashi Vishwanath Temple (Varanasi)",
    "url": "https://www.shrikashivishwanath.org/"
  },
  {
    "ids": [
      "jyotirlinga/j1"
    ],
    "loc": [
      "veraval"
    ],
    "districts": [
      "gir somnath"
    ],
    "states": [
      "gujarat"
    ],
    "name": "Somnath Temple Trust",
    "url": "https://somnath.org/"
  },
  {
    "ids": [
      "jyotirlinga/j3"
    ],
    "loc": [
      "ujjain"
    ],
    "districts": [
      "ujjain"
    ],
    "states": [
      "madhya pradesh"
    ],
    "name": "Shri Mahakaleshwar (Ujjain)",
    "url": "https://www.shrimahakaleshwar.mp.gov.in/"
  },
  {
    "ids": [
      "vinayagar/v4"
    ],
    "loc": [
      "prabhadevi"
    ],
    "districts": [
      "mumbai"
    ],
    "states": [
      "maharashtra"
    ],
    "name": "Shree Siddhivinayak Temple (Mumbai)",
    "url": "https://www.siddhivinayak.org/"
  },
  {
    "ids": [
      "pps/78",
      "featured/f7",
      "panchabhootha/p3"
    ],
    "loc": [
      "tiruvannamalai",
      "thiruvannamalai"
    ],
    "districts": [
      "tiruvannamalai",
      "thiruvannamalai"
    ],
    "states": [
      "tamil nadu"
    ],
    "name": "Arunachaleswarar Temple (Tiruvannamalai)",
    "url": "https://annamalaiyar.hrce.tn.gov.in/"
  }
];
  function normalize(s) { return String(s || '').toLowerCase().trim().replace(/\s+/g, ' '); }
  var location = String(temple.location || '').split(',').map(normalize);
  var district = normalize(temple.district);
  var state = normalize((temple.raw || {}).state);
  var key = type + '/' + id;
  var portal = catalogue.find(function (p) {
    return p.ids.indexOf(key) !== -1 && p.districts.indexOf(district) !== -1 &&
      p.loc.some(function (loc) { return location.indexOf(loc) !== -1; }) &&
      (!state || p.states.indexOf(state) !== -1);
  });
  var insertAfter = document.querySelector('.weather-card') || document.querySelector('.rules-detail-card') || document.querySelector('.accommodation-card') || document.querySelector('.timings-card');
  if (!insertAfter) return;
  var section = document.createElement('article');
  section.className = 'pooja-booking-card';
  var html = portal ?
    '<a href="' + portal.url + '" target="_blank" rel="noopener" class="pooja-link pooja-official">' +
      '<div class="pooja-link-name">' + portal.name + ' <span class="pooja-badge">Official</span></div>' +
      '<div class="pooja-link-desc">Visit the official temple website to check available pooja, darshan, or seva services.</div></a>' :
    '<p>No official online booking link has been verified for this temple. Contact this temple directly before making any payment.</p>';
  // Keep the general discovery links clearly marked as third-party platforms;
  // their coverage for the current temple is not verified.
  section.innerHTML = '<h3>Book Pooja / Seva Online</h3><div class="pooja-links">' + html +
      '<p>Optional third-party platforms (listing for this temple not verified):</p>' +
      '<a href="https://www.devaseva.com/" target="_blank" rel="noopener" class="pooja-link"><div class="pooja-link-name">Devaseva</div><div class="pooja-link-desc">Independent platform; confirm the exact temple and terms.</div></a>' +
      '<a href="https://mypoojabooking.com/" target="_blank" rel="noopener" class="pooja-link"><div class="pooja-link-name">MyPoojaBooking</div><div class="pooja-link-desc">Independent platform; confirm the exact temple and terms.</div></a>' +
    '</div>';
  insertAfter.parentNode.insertBefore(section, insertAfter.nextSibling);
})();
