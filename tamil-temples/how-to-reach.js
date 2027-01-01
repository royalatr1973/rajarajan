// ========================================
// How to Reach — verified travel information on detail pages
// Never infer a town from a substring of a temple name or district.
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
  function link(url, text) {
    return '<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener">' + escapeHtml(text) + '</a>';
  }
  var location = temple.location || '';
  var locationParts = location.split(',').map(normalize);
  var district = normalize(temple.district);
  var state = normalize(raw.state);
  var explicitStates = ["tamil nadu","odisha","orissa","kerala","andhra pradesh","gujarat","uttar pradesh","uttarakhand","madhya pradesh","maharashtra","jharkhand","karnataka","west bengal","himachal pradesh","nepal","sri lanka","celestial"];
  var statedLocationState = locationParts.find(function (part) { return explicitStates.indexOf(part) !== -1; });
  var recordKey = type + '/' + id;

  // Individual temple routes, keyed by section and stable record ID.
  // The location/district guard prevents stale routes after a record changes.
  var verifiedTempleRoutes = {
    'murugan/m21': {
      location: 'vadapalani', district: 'chennai',
      railway: 'Vadapalani Metro, exits C / D (Murugan Temple)',
      bus: 'Vadapalani Bus Depot (station entrance B)',
      airport: 'Chennai International Airport',
      tip: 'Chennai Metro lists exits C and D for the temple. Check current local service and entrances before travel.',
      source: 'https://chennaimetrorail.org/station-information/vadapalani/',
      sourceLabel: 'Chennai Metro Rail'
    },
    'pps/5': {
      location: 'sivapuri', district: 'cuddalore',
      railway: 'Chidambaram Railway Station',
      bus: 'Sivapuri bus stop',
      tip: 'The temple is in Sivapuri, near Chidambaram, Tamil Nadu; use the temple-specific map for the final leg.',
      source: 'https://tamildigitallibrary.in/image-details/TXpJM0F0b1phdG96MHRvOQ--/TkRRPUF0b1phdG96MHRvOQ--/T1E9PUF0b1phdG96MHRvOQ--',
      sourceLabel: 'Tamil Digital Library'
    }
  };

  // Only named city-level hubs corroborated by official travel sources.
  // Match an exact locality component AND compatible district/state.
  // District alone, free-text names and "near X" never qualify.
  // These are access hubs, not verified nearest facilities or shrine distances.
  var hubs = [
    { aliases:['kumbakonam','kumbakonam city limits'], districts:['thanjavur'], states:['tamil nadu'], city:'Kumbakonam',
      railway:'Kumbakonam Railway Station', bus:'Kumbakonam bus services', airport:'Tiruchirappalli Airport',
      source:'https://www.tnurbantree.tn.gov.in/kumbakonam/how-to-reach/', sourceLabel:'Kumbakonam City Municipal Corporation' },
    { aliases:['tiruchirappalli','tiruchirapalli','trichy','tiruchi','srirangam','sri rangam'], districts:['tiruchirappalli','tiruchirapalli','trichy'], states:['tamil nadu'], city:'Tiruchirappalli',
      railway:'Tiruchirappalli Junction', bus:'Bus services in Tiruchirappalli', airport:'Tiruchirappalli International Airport',
      source:'https://tiruchirappalli.nic.in/how-to-reach/', sourceLabel:'Tiruchirappalli district travel guide' },
    { aliases:['tirunelveli'], districts:['tirunelveli'], states:['tamil nadu'], city:'Tirunelveli',
      railway:'Tirunelveli Junction', bus:'Veinthankulam (New Bus Stand)', airport:'Thoothukudi Airport (Vagaikulam)',
      source:'https://tirunelveli.nic.in/how-to-reach/', sourceLabel:'Tirunelveli district travel guide' },
    { aliases:['chennai'], districts:['chennai'], states:['tamil nadu'], city:'Chennai',
      railway:'Chennai Central / Egmore (check your train)', bus:'Local buses; check the current bus terminal and route', airport:'Chennai International Airport',
      source:'https://chennai.nic.in/how-to-reach/', sourceLabel:'Chennai district travel guide' },
    { aliases:['dwarka','dwaraka'], districts:['devbhoomi dwarka','devbhumi dwarka'], states:['gujarat'], city:'Dwarka',
      railway:'Dwarka Railway Station', bus:'Dwarka bus services', airport:'Jamnagar or Porbandar Airport',
      source:'https://devbhumidwarka.nic.in/how-to-reach/', sourceLabel:'Devbhumi Dwarka district travel guide' },
    { aliases:['varanasi','kasi (varanasi)'], districts:['varanasi','uttar pradesh'], states:['uttar pradesh'], city:'Varanasi',
      railway:'Varanasi Junction', bus:'Varanasi bus services', airport:'Lal Bahadur Shastri Airport, Babatpur',
      source:'https://varanasi.nic.in/how-to-reach/', sourceLabel:'Varanasi district travel guide' },
    { aliases:['ujjain'], districts:['ujjain'], states:['madhya pradesh'], city:'Ujjain',
      railway:'Ujjain Railway Station', bus:'Ujjain bus services', airport:'Devi Ahilyabai Holkar Airport, Indore',
      source:'https://ujjain.nic.in/en/how-to-reach/', sourceLabel:'Ujjain district travel guide' },
    { aliases:['puri'], districts:['puri'], states:['odisha','orissa'], city:'Puri',
      railway:'Puri Railway Station', bus:'Bus stand near Gundicha Temple', airport:'Biju Patnaik International Airport, Bhubaneswar',
      source:'https://puri.odisha.gov.in/en/tourism/how-to-reach', sourceLabel:'Puri district travel guide' },
    { aliases:['palani'], districts:['dindigul'], states:['tamil nadu'], city:'Palani',
      railway:'Palani Railway Station', bus:'Bus services to Palani', airport:'Madurai Airport',
      source:'https://dindigul.nic.in/tourist-place/arulmigu-dhandayuthapani-swamy-temple-palani/', sourceLabel:'Dindigul district travel guide' },
    { aliases:['rameswaram','rameshwaram'], districts:['ramanathapuram'], states:['tamil nadu'], city:'Rameswaram',
      railway:'Rameswaram Railway Station', bus:'Rameswaram Bus Stand', airport:'Madurai Airport',
      source:'https://ramanathapuram.nic.in/tourist-place/ramanathaswamy-temple/', sourceLabel:'Ramanathapuram district travel guide' },
    { aliases:['madurai'], districts:['madurai'], states:['tamil nadu'], city:'Madurai',
      railway:'Madurai Junction', bus:'Bus services in Madurai', airport:'Madurai Airport',
      source:'https://madurai.nic.in/tourist-place/sri-meenakshi-sundareswarar-temple/', sourceLabel:'Madurai district travel guide' },
    { aliases:['thanjavur','tanjore'], districts:['thanjavur'], states:['tamil nadu'], city:'Thanjavur',
      railway:'Thanjavur Junction', bus:'Thanjavur bus services', airport:'Tiruchirappalli Airport',
      source:'https://thanjavur.nic.in/tourist-place/big-brihadeeshwara-temple/', sourceLabel:'Thanjavur district travel guide' },
    { aliases:['kanchipuram','kancheepuram'], districts:['kanchipuram','kancheepuram'], states:['tamil nadu'], city:'Kanchipuram',
      railway:'Kanchipuram Railway Station', bus:'Kanchipuram Bus Stand', airport:'Chennai International Airport',
      source:'https://kancheepuram.nic.in/tourism/places-of-interest/', sourceLabel:'Kancheepuram district travel guide' },
    { aliases:['chidambaram'], districts:['cuddalore'], states:['tamil nadu'], city:'Chidambaram',
      railway:'Chidambaram Railway Station', bus:'Chidambaram Bus Stand',
      source:'https://cuddalore.nic.in/about-tourist-office/', sourceLabel:'Cuddalore district tourist office' },
    { aliases:['tiruvannamalai','thiruvannamalai'], districts:['tiruvannamalai','thiruvannamalai'], states:['tamil nadu'], city:'Tiruvannamalai',
      railway:'Tiruvannamalai Railway Station', bus:'Tiruvannamalai bus services', airport:'Chennai International Airport',
      source:'https://tiruvannamalai.nic.in/how-to-reach/', sourceLabel:'Tiruvannamalai district travel guide' }
  ];
  var route = verifiedTempleRoutes[recordKey];
  if (!route || locationParts.indexOf(route.location) === -1 || district !== route.district || (state && state !== 'tamil nadu') || (statedLocationState && statedLocationState !== 'tamil nadu')) {
    route = hubs.find(function (hub) {
      return hub.districts.indexOf(district) !== -1 &&
        (!state || hub.states.indexOf(state) !== -1) &&
        (!statedLocationState || hub.states.indexOf(statedLocationState) !== -1) &&
        hub.aliases.some(function (alias) { return locationParts.indexOf(alias) !== -1; });
    });
  }

  var insertAfter = document.querySelector('.timings-card') || document.querySelector('.detail-card');
  if (!insertAfter) return;
  var section = document.createElement('article');
  section.className = 'how-to-reach-card';

  if (state === 'celestial') {
    section.innerHTML = '<h3>How to Reach</h3><p class="reach-tip">This is a celestial abode, not a physical travel destination.</p>';
  } else {
    var queryTerms = [temple.name, location, temple.district, raw.state].filter(function (v) { return !!v && v !== '—'; });
    var query = queryTerms.join(', ');
    var mapsBase = 'https://www.google.com/maps/search/?api=1&query=';
    function mapSearch(label, search) {
      return '<a href="' + mapsBase + encodeURIComponent(search + ' near ' + query) + '" target="_blank" rel="noopener" class="reach-link-btn">' + label + '</a>';
    }
    var searchLinks = '<div class="reach-links">' +
      mapSearch('🚂 Search nearby railway stations', 'railway station') +
      mapSearch('🚌 Search nearby bus stops', 'bus stop') +
      mapSearch('✈️ Search nearby airports', 'airport') +
      '</div>';
    function item(icon, label, value) {
      if (!value) return '';
      return '<div class="reach-item"><span class="reach-icon">' + icon + '</span><div><strong>' + label + '</strong><p>' + escapeHtml(value) + '</p></div></div>';
    }
    var verifiedHtml = '';
    if (route) {
      verifiedHtml = '<p class="reach-tip">' + escapeHtml(route.city ? 'Travel hubs for ' + route.city + ' — confirm the final leg from the station or stop to this temple.' : 'Temple-specific travel information') + '</p>' +
        '<div class="reach-grid">' + item('🚂', 'Rail / Metro', route.railway) +
        item('🚌', 'Bus', route.bus) + item('✈️', 'Airport', route.airport) + '</div>' +
        (route.tip ? '<p class="reach-tip">' + escapeHtml(route.tip) + '</p>' : '') +
        '<p class="reach-tip">Source: ' + link(route.source, route.sourceLabel) + '</p>';
    } else {
      verifiedHtml = '<p class="reach-tip">Local transport details have not been verified for this temple. Use the map searches below rather than relying on estimated distances.</p>';
    }
    section.innerHTML = '<h3>How to Reach</h3>' + verifiedHtml + searchLinks;
  }
  insertAfter.parentNode.insertBefore(section, insertAfter.nextSibling);
})();
