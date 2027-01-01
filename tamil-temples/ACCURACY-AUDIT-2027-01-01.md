# Temple guide accuracy review — 1 January 2027

## Scope
A programmatic audit of 582 catalog records, focused on visitor directions, local helplines, booking links, and similar location-based safety errors. This is not a claim that every temple's coordinates, photograph, historical or religious description has been independently verified.

## Confirmed examples of the old matching bug
- Sivapuri (Uchinathar, PPS 5) matched Puri, Odisha. It displayed the wrong railway, airport, hospital, police and temple office. Actual temple: Sivapuri near Chidambaram, Cuddalore (HR&CE TM020718).
- Vadapalani (Murugan m21) matched Palani, Dindigul. Vadapalani is in Chennai (HR&CE TM000006); use Chennai Metro's Vadapalani station, entrances C/D.
- Omampuliyur (PPS 7) matched Puri because of “Vyagrapuriswarar” in the temple name.
- Tiruchendur (Vinayagar v18) matched Palani from a shrine name.
- Saptha Vidanga sv7 conflated Madurai and Tirunelveli in its name; the old transport lookup could pick Madurai despite the record's stated Tirunelveli location.

Before the correction, 310 records received hard-coded travel cards and 271 received local-contact cards; 183 records had at least one matched city that was not an exact locality component. These 183 are potentially misleading city/district matches, **not** 183 individually confirmed factual errors.

The correction requires an exact known locality plus compatible district/state, or an explicitly verified temple-specific record. Named travel hubs are not claimed to be the nearest facility. Unknown details use Maps search, not fabricated distances or local contacts.

## Verified timing and content changes
The following schedule sources were used; do not extrapolate temple-specific festival arrangements from ordinary opening hours. Duplicate category entries were reconciled (19 records for seven shrine complexes).

- [Vadapalani Andavar](https://vadapalaniandavar.hrce.tn.gov.in/hrcehome/index_temple.php?action=pooja_info&tid=6): 5:00–12:30, 16:00–21:30, Tuesday evening opens 15:00. [Metro station entrance information](https://chennaimetrorail.org/station-information/vadapalani/). [Temple history](https://vadapalaniandavar.hrce.tn.gov.in/hrcehome/history.php?tid=6). [Mapped temple location](https://commons.wikimedia.org/wiki/Category:Vadapalani_Andavar_Temple) gives approximately 13.0527, 80.2136.
- [Uchinathasamy, Sivapuri](https://hrce.tn.gov.in/hrcehome/index_temple.php?action=pooja_info&tid=20718): 6:00–11:00, 17:00–20:00, subject to festival changes. [Official history](https://hrce.tn.gov.in/hrcehome/history.php?tid=20718); [Shaivam temple hymn index](https://www.shaivam.org/hindu-hub/temples/place/3/thirunelvayil-oochinatheswarar-temple/) and Tamil Digital Library identify the tradition, consort and local pilgrimage references.
- [Kapaleeswarar/Karpagambal complex](https://mylaikapaleeswarar.hrce.tn.gov.in/hrcehome/index_temple.php?action=pooja_info&tid=1): 5:30–12:30, 16:00–21:30, closing starts at 21:15.
- [Meenakshi Sundareswarar](https://maduraimeenakshi.hrce.tn.gov.in/hrcehome/index_temple.php?action=pooja_info&tid=31962): 5:00–12:30, 16:00–22:00.
- [Ramanathaswamy](https://rameswaramramanathar.hrce.tn.gov.in/hrcehome/index_temple.php?action=pooja_info&tid=35671): public darshan 5:00–13:00, 15:15–20:00; main sanctum from 6:10; separate ritual and bathing hours.
- [Palani Dhandayuthapani hill shrine](https://palanimurugan.hrce.tn.gov.in/hrcehome/index_temple.php?action=pooja_info&tid=32203): regular 5:45–20:00; festival and Margazhi exceptions.
- [Arunachaleswarar](https://annamalaiyar.hrce.tn.gov.in/hrcehome/index_temple.php?action=pooja_info&tid=20343): darshan 5:30–20:00; last admission 19:30 on weekends, full moon, holidays and high-crowd days.
- [Tamil Nadu Gazette 437 (2027 dates)](https://www.stationeryprinting.tn.gov.in/extraordinary/2026/437_Ex_II_1_2026.pdf#page=1): Pongal Jan 15, Thai Poosam Jan 22, Puthandu Apr 14, Krishna Jayanthi Aug 25, Vinayagar Chaturthi Sep 4, Vijayadashami Oct 9, Deepavali Oct 28. These dates are year-specific and do not indicate any temple's special puja times.

## Further catalogue integrity issues to address separately
- The Saptha Vidanga list mixes several Pancha Sabhai shrines with the actual traditional seven. [Shaivam's reference list](https://www.shaivam.org/temples-special/saptha-vidanga-sthalam/) identifies Tiruvarur, Nagapattinam, Thirukkolili/Thirukkuvalai, Thirunallar, Thirukarayil, Thiruvaymur and Thirumaraikkadu/Vedaranyam. Correct entry IDs, associated imagery and map pins together instead of reusing unrelated photographs.
- The Sapthasthanam section currently includes Murugan pilgrimage sites. For the Tiruvaiyaru Shiva circuit, [Shaivam's list](https://www.shaivam.org/temples-of-lord-shiva/sapthasthanam/) gives Thiruvaiyaru, Thiruppazhanam, Thiruchotruthurai, Thiruvedhikudi, Thirukkandiyur, Thiruppunthuruthi and Thiruneythanam.
- Reconcile inconsistent Nataraja and Kamakshi opening-hour entries. [Chidambaram Municipality](https://www.tnurbantree.tn.gov.in/chidambaram/places-of-interest/) and a [Deekshithar information website](https://www.chidambaramnataraja.org/) differ, so do not silently assert a single confirmed schedule. Kamakshi's HR&CE page has an AM/PM inconsistency; consult the [Devasthanam's own puja schedule](https://kanchikamakshi.org/pujas/) and verify actual darshan intervals.
- Some temple descriptions and photos need a source-by-source pass. Do not publish an unverified local contact, exact distance or guessed operating hour.

All independently verified corrections should have source links and a last-reviewed date; shared temple complexes should ultimately have one canonical record per shrine, referenced by all categories.

## Other visitor modules and validation
The same location-matching flaw was removed from official pooja booking links, accommodation and accessibility. Specific booking links are limited to 27 identified records, 140 travel source cards and safe Maps search for all others. India-only emergency contacts are not shown for non-India or celestial destinations. Actual module logic was exercised over all 582 record queries with targeted regression assertions, and the 2027 calendar was tested for correct dates, filtering, search and no carryover into 2028.
