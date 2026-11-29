// ===== Verbeterde versies van vragen =====
// Sleutel = id van de oude vraag. De nieuwe versie vervangt de oude overal en krijgt een eigen id (oud id + '~2'),
// zodat de cijfers van de nieuwe versie opnieuw beginnen. Velden zoals in de gewone vragen (t, q, o, a, u, p ...).
// Voorbeeld:
// 'D.h3.1.m02': { id:'D.h3.1.m02~2', t:'mc', q:'…', o:['goed','fout','fout','fout'], a:0, u:'uitleg' },
const VERBETERD = {
  // 29-11-2026 doorgevoerd na de analyse (Claude Doc "Vraagkwaliteit: analyse en voorstellen")
  'I.h14.1.m02': { id:'I.h14.1.m02~2', t:'mc', q:'Een fabriek schaft een inpakrobot aan die het werk van tien inpakkers overneemt. Er wordt geen oude machine vervangen. Wat voor investering is dit?',
    o:['Een diepte-investering','Een breedte-investering','Een vervangingsinvestering','Een desinvestering'], a:0,
    u:'Er komt meer kapitaal per werknemer (de mechanisatiegraad stijgt): een diepte-investering. Bij een vervangingsinvestering vervang je een versleten machine.' },
  'I.h14.1.k03': { id:'I.h14.1.k03~2', t:'koppel', q:'Koppel elk begrip aan de juiste omschrijving.',
    p:[['Mechanisatiegraad','Het getal K/A: de hoeveelheid kapitaal per werknemer.'],['Arbeidsintensief','Productie met naar verhouding veel arbeid en weinig machines.'],['Procesinnovatie','Het toepassen van nieuwe, efficiëntere productiemethoden.']],
    u:'Mechanisatiegraad is een getal (kapitaal gedeeld door arbeid). Arbeidsintensief is het tegenovergestelde van kapitaalintensief.' },
  'I.h14.1.m04': { id:'I.h14.1.m04~2', t:'mc', q:'In een bedrijfstak stijgen de lonen veel sneller dan de productiviteit. Wat is een waarschijnlijk gevolg?',
    o:['Bedrijven vervangen arbeid door machines.','De winst per product stijgt.','Bedrijven nemen meer mensen aan.','De productiviteit daalt.'], a:0,
    u:'De AIQ stijgt en de winst daalt, dus arbeid wordt relatief duur. Bedrijven doen arbeidsbesparende investeringen of verhuizen naar lagelonenlanden.' },
  'I.0.03': { id:'I.0.03~2', t:'mc', q:'Wat is het hoofddoel van de ECB?',
    o:['Een inflatie van rond de 2%','Lage werkloosheid in alle eurolanden','Een stabiele wisselkoers van de euro','Een begrotingstekort onder de 3%'], a:0,
    u:'Het hoofddoel van de ECB is prijsstabiliteit: een inflatie rond 2% op middellange termijn. De ECB stuurt vooral met de rente. De 3%-norm gaat over de overheid, niet over de ECB.' },
  'I.0.07': { id:'I.0.07~2', t:'mc', q:'Wat doet de overheid bij anticyclisch begrotingsbeleid in een laagconjunctuur?',
    o:['Meer uitgeven of de belasting verlagen','Bezuinigen om het begrotingstekort te verkleinen','De belasting verhogen om de schuld af te lossen','Niets doen en wachten op herstel'], a:0,
    u:'De overheid vult de te lage bestedingen aan, ook als het begrotingstekort daardoor stijgt.' },
  'I.h14.1.m03': { id:'I.h14.1.m03~2', t:'mc', q:'Waardoor gaan bedrijven meer investeren?',
    o:['Door een daling van de rente','Door een daling van de winstverwachtingen','Door een stijging van de rente','Door overcapaciteit'], a:0,
    u:'Investeringen worden vaak met geleend geld betaald. Lagere rente → lenen wordt goedkoper → een investering levert eerder winst op → bedrijven investeren meer. Lagere winstverwachtingen en overcapaciteit remmen investeringen juist af.' },
};
