// ===== Instellingen van deze site =====
// Alles wat in de gedeelde modules (map gedeeld/) per site verschilt, staat hier. De rest van gedeeld/ is in alle vier de oefensites gelijk.
//  id          korte naam, ook gebruikt voor opslagsleutels (alle sites delen dezelfde github.io-origin, dus elke site een eigen sleutel)
//  vak         naam van het vak zoals leerlingen en docent die zien
//  examens     hoe de examens van deze site in teksten heten
//  klasWissel  in de docentweergave van klas kunnen wisselen (zinvol als de inhoud per klas verschilt, zoals havo/vwo)
const SITE = { id:'ecohv', vak:'Economie havo/vwo', examens:'de centrale examens economie havo/vwo 2018-2026', klasWissel:true, casus:{soort:'hfd'} };

// Samenvattingstool (gedeeld/samenvatting.js)
const SM_CFG = {
  vak: 'Economie',
  groep: 'hfd',          // 'hfd' = hoofdstukken uit l.hfd (Economie Integraal + thema's), 'wereld' = één hoofdstuk per wereld
  exPerHfd: false,       // true = examenvragen per hoofdstuk zoeken in EXAMEN via de eindtermen (mavo)
  sleutel: 'ecohv-sm',  // eigen opslagsleutel per site (alle sites delen dezelfde github.io-origin)
  bron: 'de hoofdstukken van Economie Integraal en de thema\'s op deze oefensite, de syllabus (eindtermen) en de centrale examens 2018–2026'
};
