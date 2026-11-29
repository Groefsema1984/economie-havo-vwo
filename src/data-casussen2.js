// ===== Casussen voor de andere hoofdstukken (domeinen B, E, F, G, H, I en C) =====
// Zelfde opbouw als data-casussen.js: per hoofdstuk een casus op toetsniveau (met hulpstappen) en een op examenniveau.
// hfd {h:10, v:9} = havo hoofdstuk 10 en vwo hoofdstuk 9 (dezelfde stof). Bedrijven, getallen en teksten zijn eigen werk.
CASUSSEN.push(
// ---------------- Hoofdstuk 1 · Schaarste en welvaart ----------------
{id:'b1a',hfd:1,niv:'',lv:'toets',ic:'🎪',titel:'Een weekend naar een festival',sub:'Budgetlijn en alternatieve kosten',
 ctx:`Sem gaat een weekend naar een festival. Hij heeft € 120 te besteden aan eten en drinken. Op het terrein betaal je met munten.
Product | Prijs
Drankje | € 4
Maaltijd | € 6`,
 vragen:[
  cR('Hoeveel drankjes kan Sem maximaal kopen als hij geen maaltijden koopt?',30,'','€ 120 / € 4 = 30 drankjes. Dat is het snijpunt van de budgetlijn met de as van de drankjes.',{e:'B.budget',hint:'Deel het budget door de prijs van één drankje.'}),
  cR('Wat zijn de alternatieve kosten van één maaltijd, uitgedrukt in drankjes?',1.5,'','Voor één maaltijd (€ 6) geeft Sem 6 / 4 = 1,5 drankje op.',{e:'B.keuze',tol:0.01,hint:'Alternatieve kosten = wat je opgeeft. Hoeveel drankjes kost één maaltijd?'}),
  cR('Sem koopt 12 maaltijden. Hoeveel drankjes kan hij dan nog kopen?',12,'','12 × € 6 = € 72. Er blijft € 48 over: 48 / 4 = 12 drankjes.',{e:'B.budget',hint:'Reken eerst uit hoeveel geld er na de maaltijden overblijft.'}),
  cM('De prijs van een drankje daalt naar € 3. Wat gebeurt er met de budgetlijn?','Die draait naar buiten om het snijpunt met de as van de maaltijden',['Die verschuift evenwijdig naar buiten, want Sem kan meer kopen','Die draait naar binnen om het snijpunt met de as van de drankjes','Die verschuift evenwijdig naar binnen, want het budget blijft gelijk'],'Alleen de prijs van drankjes verandert. Het maximum aan maaltijden (20) blijft gelijk, het maximum aan drankjes stijgt van 30 naar 40.',{e:'B.budget'}),
 ]},
{id:'b1b',hfd:1,niv:'',lv:'examen',ic:'🧾',titel:'Wat is je bijbaan nog waard?',sub:'Nominaal en reëel loon, indexcijfers',
 ctx:`Lotte werkt in een supermarkt. In 2023 verdiende ze € 12,00 per uur, in 2025 € 13,20 per uur. Het CBS publiceert de consumentenprijsindex (CPI).
Jaar | Uurloon Lotte | CPI (2023 = 100)
2023 | € 12,00 | 100
2025 | € 13,20 | 106`,
 vragen:[
  cR('Bereken met hoeveel procent het nominale uurloon van Lotte is gestegen.',10,'%','(13,20 − 12,00) / 12,00 × 100% = 10%.',{e:'A.proc'}),
  cR('Bereken het indexcijfer van het reële uurloon in 2025 (2023 = 100). Rond af op één decimaal.',103.8,'','Indexcijfer nominaal loon = 110. Reëel = 110 / 106 × 100 = 103,8.',{e:'A.reeel',tol:0.05}),
  cM('Een collega zegt: "De prijzen stegen met 6 procentpunt, dus mijn loon is 6% minder waard." Wat klopt er niet?','De prijzen stegen 6%, maar het loon steeg meer, dus de koopkracht steeg',['Het moet 6 procentpunt zijn en niet 6 procent, dus de koopkracht daalde','De CPI zegt niets over de prijzen die een werknemer zelf betaalt','Het reële loon is altijd gelijk aan het nominale loon min de CPI'],'Het nominale loon steeg 10% en de prijzen 6%. De koopkracht steeg dus, met ongeveer 3,8%.',{e:'A.reeel'}),
  cO('Leg uit waarom de koopkracht van Lotte is gestegen, terwijl alles in de supermarkt duurder is geworden. Gebruik de gegevens uit de tabel.',2,`• Het nominale uurloon is met 10% gestegen, de prijzen gemiddeld met 6% (1p)
• Het loon stijgt sneller dan de prijzen, dus Lotte kan van een uur werken meer kopen dan in 2023: het reële loon steeg met ongeveer 3,8% (1p)`,{e:'A.reeel'}),
 ]},
// ---------------- Hoofdstuk 7 · Samenwerken ----------------
{id:'f7a',hfd:7,niv:'',lv:'toets',ic:'🥖',titel:'Twee bakkers in één dorp',sub:'Gevangenendilemma en Nash-evenwicht',
 ctx:`In een dorp zijn twee bakkers: Bakker Aarts en Bakker Bos. Ze overwegen een hoge of een lage prijs voor brood. De tabel toont de winst per maand in duizenden euro's (eerst Aarts, dan Bos).
 | Bos hoog | Bos laag
Aarts hoog | 20 ; 20 | 8 ; 28
Aarts laag | 28 ; 8 | 12 ; 12`,
 vragen:[
  cM('Wat is de dominante strategie van Bakker Aarts?','Laag, want dat geeft hem altijd meer winst',['Hoog, want samen verdienen ze dan het meest','Laag, maar alleen als Bos ook laag kiest','Hij heeft geen dominante strategie in dit spel'],'Kiest Bos hoog: Aarts laag (28) > hoog (20). Kiest Bos laag: Aarts laag (12) > hoog (8). Laag is dus altijd beter.',{e:'F.spel',hint:'Kijk per keuze van Bos welke keuze voor Aarts de hoogste winst geeft.'}),
  cM('Wat is het Nash-evenwicht?','Allebei laag (12 ; 12)',['Allebei hoog (20 ; 20)','Aarts hoog, Bos laag (8 ; 28)','Aarts laag, Bos hoog (28 ; 8)'],'Bij (laag ; laag) kan geen van beiden zijn winst verhogen door alleen zelf van keuze te veranderen.',{e:'F.spel'}),
  cR('Hoeveel duizend euro verdienen de bakkers samen per maand méér als ze allebei hoog kiezen in plaats van allebei laag?',16,'','Samen hoog: 20 + 20 = 40. Samen laag: 12 + 12 = 24. Verschil: 16 duizend euro.',{e:'F.spel'}),
  cO('De bakkers spreken af allebei de hoge prijs te vragen. Leg uit waarom die afspraak moeilijk vol te houden is.',2,`• Voor elke bakker loont het om stiekem de lage prijs te vragen: zijn winst stijgt dan van 20 naar 28 (1p)
• Beide bakkers weten dat, en vertrouwen elkaar niet, dus ze komen toch uit op (laag ; laag) (1p)`,{e:'F.spel'}),
 ]},
{id:'f7b',hfd:7,niv:'',lv:'examen',ic:'💡',titel:'Licht in de Lindelaan',sub:'Collectieve goederen en meeliften',
 ctx:`In de Lindelaan wonen vijf huishoudens. Het is er 's avonds donker. Een bedrijf wil voor € 150 per jaar straatverlichting plaatsen en onderhouden. Elk huishouden heeft een betalingsbereidheid van € 40 per jaar voor de verlichting. Als de lampen er zijn, heeft iedereen in de straat er licht van.`,
 vragen:[
  cR('Bereken de totale betalingsbereidheid van de straat.',200,'€','5 × € 40 = € 200.',{e:'F.coll'}),
  cM('Is het voor de straat als geheel gunstig dat de verlichting er komt?','Ja, de totale betalingsbereidheid is hoger dan de kosten',['Nee, één huishouden wil niet meer dan € 40 betalen','Nee, de kosten zijn hoger dan de betalingsbereidheid','Ja, maar alleen als het bedrijf ook winst mag maken'],'€ 200 > € 150: de verlichting levert de straat meer op dan ze kost.',{e:'F.coll'}),
  cO('Het bedrijf vraagt om een vrijwillige bijdrage. Leg uit waarom de verlichting er dan waarschijnlijk niet komt.',2,`• Niemand kan van het licht worden uitgesloten: wie niet betaalt, heeft er ook profijt van (1p)
• Elk huishouden hoopt dat de anderen betalen (meeliften), waardoor er te weinig geld wordt opgehaald (1p)`,{e:'F.coll'}),
  cR('De gemeente legt alle huishoudens een verplichte heffing op die precies de kosten dekt. Hoeveel betaalt elk huishouden?',30,'€','€ 150 / 5 = € 30. Dat is minder dan de betalingsbereidheid van € 40, dus iedereen gaat erop vooruit.',{e:'F.coll'}),
 ]},
// ---------------- Hoofdstuk 8 · Onderhandelen ----------------
{id:'f8a',hfd:8,niv:'',lv:'toets',ic:'🤝',titel:'Cao-overleg in de metaal',sub:'Loonruimte en loonkosten per product',
 ctx:`Vakbond en werkgevers in de metaalsector onderhandelen over een nieuwe cao. Het CPB verwacht voor volgend jaar:
Gegeven | Verwachting
Inflatie | 3%
Stijging arbeidsproductiviteit | 2%
De vakbond eist 7% loonsverhoging.`,
 vragen:[
  cR('Bereken de loonruimte: de loonstijging waarbij de verhouding tussen lonen en winsten gelijk blijft.',5,'%','Loonruimte ≈ inflatie + stijging arbeidsproductiviteit = 3% + 2% = 5%.',{e:'F.pa',hint:'Werknemers willen hun koopkracht houden (inflatie) en delen mee in de hogere productie per werknemer.'}),
  cR('Met ongeveer hoeveel procent stijgen de loonkosten per product als de eis van 7% wordt ingewilligd?',5,'%','Loonkosten per product ≈ loonstijging − stijging arbeidsproductiviteit = 7% − 2% = 5%.',{e:'F.pa'}),
  cM('Waarom verklaart de minister een cao vaak algemeen verbindend?','Zodat ook werkgevers die niet meeonderhandelden de cao moeten volgen',['Zodat de vakbond een hogere loonsverhoging kan afdwingen','Zodat de overheid minder loonbelasting hoeft te heffen','Zodat werknemers zelf hun loon met de werkgever kunnen afspreken'],'Zo kan geen werkgever in de sector meeliften door lagere lonen te betalen dan zijn concurrenten.',{e:'F.pa'}),
  cO('Leg uit hoe werkgevers op lange termijn kunnen reageren als de loonkosten per product flink stijgen.',2,`• Arbeid wordt duurder ten opzichte van machines (1p)
• Werkgevers investeren meer in arbeidsbesparende machines (diepte-investeringen) of verplaatsen productie, waardoor banen verdwijnen (1p)`,{e:'F.pa'}),
 ]},
{id:'f8b',hfd:8,niv:'',lv:'examen',ic:'🔩',titel:'De matrijs voor Velomax',sub:'Hold-up en terugredeneren',
 ctx:`Toeleverancier Kunststof Brabant (KB) kan voor fietsenmaker Velomax een speciale matrijs maken voor spatborden. De matrijs kost € 50.000 en is alleen bruikbaar voor Velomax. Velomax belooft € 80.000 voor de hele order.
Als KB de matrijs heeft gemaakt, kan Velomax de prijs openbreken en nog maar € 45.000 bieden. KB kan dan accepteren of weigeren. Bij weigeren is de matrijs niets waard.`,
 vragen:[
  cR('Bereken de winst van KB als Velomax zich aan de afspraak houdt.',30000,'€','€ 80.000 − € 50.000 = € 30.000.',{e:'F.pa'}),
  cR('Bereken de winst van KB als KB het bod van € 45.000 accepteert.',-5000,'€','€ 45.000 − € 50.000 = −€ 5.000 (verlies).',{e:'F.pa'}),
  cM('Accepteert KB het nieuwe bod van € 45.000 als de matrijs er eenmaal is?','Ja, de € 50.000 is verzonken en € 45.000 is beter dan niets',['Nee, KB maakt dan verlies en weigert dus altijd','Nee, KB kan de matrijs aan een andere fietsenmaker verkopen','Ja, maar alleen als Velomax ook de matrijs betaalt'],'Na de investering zijn de kosten verzonken. Accepteren levert € 45.000 op, weigeren € 0.',{e:'F.spel'}),
  cM('KB redeneert terug en voorziet dit. Wat doet KB aan het begin?','KB maakt de matrijs niet, want dat levert € 5.000 verlies op',['KB maakt de matrijs, want € 80.000 is meer dan € 50.000','KB maakt de matrijs en weigert later het lagere bod','KB maakt de matrijs, want verzonken kosten tellen nooit mee'],'Terugredeneren: na de investering accepteert KB € 45.000 (verlies € 5.000). Niet investeren geeft € 0, dus KB investeert niet.',{e:'F.spel'}),
  cO('Noem een manier waarop KB en Velomax dit probleem kunnen voorkomen en leg uit waarom die werkt.',2,`• Vooraf een contract met een vaste prijs (of: Velomax betaalt de matrijs vooraf / de bedrijven fuseren) (1p)
• Velomax kan de prijs dan na de investering niet meer openbreken, waardoor KB wel durft te investeren (1p)`,{e:'F.pa'}),
 ]},
// ---------------- Intertemporele ruil: gezinnen (havo H10, vwo H9) ----------------
{id:'e9a',hfd:{h:10,v:9},niv:'',lv:'toets',ic:'🛵',titel:'Sparen voor een scooter',sub:'Eindwaarde en contante waarde',
 ctx:`Mila (16) heeft € 2.000 gespaard. Ze wil over een paar jaar een scooter kopen. Haar bank geeft 3% rente per jaar; de rente wordt elk jaar bijgeschreven (rente op rente).`,
 vragen:[
  cR('Bereken hoeveel Mila na 3 jaar op haar rekening heeft. Rond af op centen.',2185.45,'€','€ 2.000 × 1,03³ = € 2.185,45.',{e:'E.waarde',tol:0.02,hint:'Eindwaarde = bedrag × (1 + rente)ⁿ.'}),
  cR('Mila wil over 2 jaar precies € 2.500 hebben. Hoeveel moet ze nu inleggen bij 4% rente? Rond af op centen.',2311.39,'€','Contante waarde = 2.500 / 1,04² = 2.500 / 1,0816 = € 2.311,39.',{e:'E.waarde',tol:0.02,hint:'Contante waarde = bedrag / (1 + rente)ⁿ.'}),
  cM('Mila wil de scooter liever nu al. Wat zegt dat over haar tijdsvoorkeur?','Ze heeft een hoge tijdsvoorkeur: consumeren nu weegt zwaarder',['Ze heeft een lage tijdsvoorkeur: ze wacht graag met kopen','Ze heeft geen tijdsvoorkeur, want ze heeft al gespaard','Haar tijdsvoorkeur is gelijk aan de rente van de bank'],'Wie nu wil consumeren in plaats van later, heeft een hoge tijdsvoorkeur.',{e:'E.rente'}),
  cO('Mila\'s broer leent geld om te studeren. Leg uit waarom dat een vorm van intertemporele ruil is.',2,`• Hij haalt geld uit de toekomst naar nu: hij consumeert/investeert nu en betaalt later terug (1p)
• Hij investeert in human capital, waardoor zijn verdiencapaciteit later stijgt en hij de lening kan aflossen (1p)`,{e:'E.rente'}),
 ]},
{id:'e9b',hfd:{h:10,v:9},niv:'',lv:'examen',ic:'🏠',titel:'Een huis met een lineaire hypotheek',sub:'Bruto woonlasten en restschuld',
 ctx:`Familie Yilmaz koopt een huis en sluit een lineaire hypotheek af van € 300.000 met een looptijd van 30 jaar. De rente is 4% per jaar, vast voor de hele looptijd. Bij een lineaire hypotheek los je elk jaar hetzelfde bedrag af; de rente betaal je over de schuld aan het begin van het jaar.`,
 vragen:[
  cR('Hoeveel lost de familie elk jaar af?',10000,'€','€ 300.000 / 30 = € 10.000 per jaar.',{e:'E.rente'}),
  cR('Bereken de bruto jaarlast (rente + aflossing) in het eerste jaar.',22000,'€','Rente: 4% × € 300.000 = € 12.000. Plus aflossing € 10.000 = € 22.000.',{e:'E.rente'}),
  cR('Bereken de bruto jaarlast in het elfde jaar.',18000,'€','Na 10 jaar is de schuld € 200.000. Rente: 4% × € 200.000 = € 8.000. Plus € 10.000 = € 18.000.',{e:'E.rente'}),
  cM('Na twee jaar dalen de huizenprijzen sterk en de familie moet verhuizen. Wat is het risico?','Een restschuld: het huis brengt minder op dan de hypotheekschuld',['Overwaarde: het huis brengt meer op dan de hypotheekschuld','Een hogere rente, omdat de hypotheek dan opnieuw wordt berekend','Geen risico, want de bank draagt de waardedaling van het huis'],'Als de woning minder waard is dan de schuld, staat het huis onder water en blijft er bij verkoop een schuld over.',{e:'E.rente'}),
  cO('Leg uit waarom een bank een hogere rente vraagt als iemand bijna de hele waarde van het huis leent.',2,`• De bank loopt meer risico: als de huizenprijs daalt, dekt de verkoop van het huis (het onderpand) de schuld niet meer (1p)
• Voor dat extra risico vraagt de bank een vergoeding: een risico-opslag op de rente (1p)`,{e:'E.rente'}),
 ]},
// ---------------- Intertemporele ruil: overheid (havo H11, vwo H10) ----------------
{id:'e10a',hfd:{h:11,v:10},niv:'',lv:'toets',ic:'🏛️',titel:'Voldoet Nederland aan de EMU-normen?',sub:'Begrotingstekort en schuldquote',
 ctx:`Gegevens van een euroland (in miljarden euro):
Gegeven | Bedrag
Bbp | 900
Begrotingstekort (EMU-tekort) | 31,5
Staatsschuld (EMU-schuld) | 495
De EMU-normen: tekort hoogstens 3% van het bbp, schuld hoogstens 60% van het bbp.`,
 vragen:[
  cR('Bereken het begrotingstekort als percentage van het bbp.',3.5,'%','31,5 / 900 × 100% = 3,5%.',{e:'E.overheid',tol:0.05,hint:'Tekort / bbp × 100%.'}),
  cR('Bereken de schuldquote.',55,'%','495 / 900 × 100% = 55%.',{e:'E.overheid',tol:0.05}),
  cM('Voldoet het land aan de EMU-normen?','Nee, de schuld voldoet wel, maar het tekort is te groot',['Ja, want de schuld blijft onder de 60% van het bbp','Nee, de schuld is te groot, maar het tekort voldoet wel','Nee, zowel het tekort als de schuld is te groot'],'Tekort 3,5% > 3%: te groot. Schuld 55% < 60%: voldoet.',{e:'E.overheid'}),
  cR('Volgend jaar is het tekort weer € 31,5 miljard en groeit het bbp met 4%. Bereken de nieuwe schuldquote. Rond af op één decimaal.',56.3,'%','Schuld: 495 + 31,5 = 526,5. Bbp: 900 × 1,04 = 936. Quote: 526,5 / 936 × 100% = 56,3%.',{e:'E.overheid',tol:0.1,hint:'Het tekort komt bij de schuld. Bereken ook het nieuwe bbp.'}),
 ]},
{id:'e10b',hfd:{h:11,v:10},niv:'',lv:'examen',ic:'👵',titel:'Wie betaalt de AOW in 2040?',sub:'Omslagstelsel en vergrijzing',
 ctx:`De AOW wordt betaald via een omslagstelsel. Een denktank maakt deze schatting (bedragen in prijzen van 2025):
Jaar | AOW-uitgaven | Aantal premiebetalers
2025 | € 50 miljard | 8,0 miljoen
2040 | € 64 miljard | 7,6 miljoen`,
 vragen:[
  cR('Bereken hoeveel elke premiebetaler in 2025 gemiddeld bijdraagt aan de AOW.',6250,'€','€ 50 miljard / 8,0 miljoen = € 6.250.',{e:'E.pensioen'}),
  cR('Bereken hetzelfde bedrag voor 2040. Rond af op hele euro\'s.',8421,'€','€ 64 miljard / 7,6 miljoen = € 8.421.',{e:'E.pensioen',tol:1}),
  cR('Met hoeveel procent stijgt de bijdrage per premiebetaler tussen 2025 en 2040? Rond af op één decimaal.',34.7,'%','(8.421 − 6.250) / 6.250 × 100% = 34,7%.',{e:'E.pensioen',tol:0.1}),
  cM('Waarom stijgt de bijdrage per premiebetaler bij een omslagstelsel?','De werkenden van nu betalen de uitkeringen van de ouderen van nu',['Het geld van de premiebetalers wordt belegd en levert minder op','De ouderen van nu hebben zelf te weinig premie betaald','De overheid moet de AOW-premie elk jaar met de inflatie verhogen'],'In een omslagstelsel wordt niets gespaard. Meer ouderen en minder werkenden betekent een hogere bijdrage per werkende.',{e:'E.pensioen'}),
  cO('Noem twee maatregelen waarmee de overheid de stijging van de bijdrage per premiebetaler kan beperken.',2,`Twee van:
• de AOW-leeftijd verhogen (minder AOW'ers, meer werkenden)
• de arbeidsparticipatie verhogen (meer premiebetalers)
• de AOW deels uit belastingen betalen of de uitkering minder laten stijgen
(per juiste maatregel 1p)`,{e:'E.pensioen'}),
 ]},
// ---------------- Risico en verzekeren (havo H9, vwo H11) ----------------
{id:'g9a',hfd:{h:9,v:11},niv:'',lv:'toets',ic:'🚲',titel:'Een verzekering voor je e-bike?',sub:'Verwachte schade en eigen risico',
 ctx:`Daan heeft een e-bike van € 900. De kans dat de fiets in een jaar wordt gestolen is 6%. Een verzekeraar biedt een diefstalverzekering aan voor € 75 per jaar.`,
 vragen:[
  cR('Bereken de verwachte schade per jaar.',54,'€','Verwachte schade = kans × schade = 0,06 × € 900 = € 54.',{e:'G.risico',hint:'Verwachte schade = kans × bedrag van de schade.'}),
  cM('De premie is hoger dan de verwachte schade. Waarom kan Daan zich toch verzekeren?','Hij is risicomijdend: liever zeker € 75 kwijt dan kans op € 900 schade',['Hij is risicozoekend: hij hoopt dat zijn fiets wordt gestolen','Hij krijgt de premie terug als zijn fiets niet wordt gestolen','Hij is verplicht een fiets van meer dan € 500 te verzekeren'],'Wie risicomijdend is, betaalt een premie boven de verwachte schade om een groot verlies te voorkomen.',{e:'G.risico'}),
  cR('De verzekering heeft een eigen risico van € 100 per schade. Bereken de verwachte uitkering per jaar.',48,'€','Bij diefstal krijgt Daan € 900 − € 100 = € 800. Verwachte uitkering: 0,06 × € 800 = € 48.',{e:'G.risico',hint:'Bij diefstal betaalt Daan zelf de eerste € 100.'}),
  cM('Welk gedrag is een voorbeeld van moral hazard?','Daan zet zijn fiets niet meer op slot, hij is toch verzekerd',['Daan sluit de verzekering af omdat hij in een onveilige wijk woont','Daan vergelijkt eerst de premies van verschillende verzekeraars','Daan koopt een extra slot om de kans op diefstal te verkleinen'],'Moral hazard: na het verzekeren wordt iemand minder voorzichtig, waardoor de kans op schade stijgt.',{e:'G.info'}),
 ]},
{id:'g9b',hfd:{h:9,v:11},niv:'',lv:'examen',ic:'🧳',titel:'Reisverzekeraar Globetrot',sub:'Averechtse selectie',
 ctx:`Reisverzekeraar Globetrot heeft 1.000 klanten. De verzekeraar weet niet wie voorzichtig is, de klanten zelf wel. Globetrot vraagt iedereen dezelfde premie, gelijk aan de gemiddelde verwachte schade (kosten en winst laten we weg).
Groep | Aantal klanten | Verwachte schade per klant
Voorzichtige reizigers | 600 | € 40
Risicovolle reizigers | 400 | € 140
De voorzichtige reizigers willen hoogstens € 60 premie betalen.`,
 vragen:[
  cR('Bereken de premie die Globetrot vraagt.',80,'€','(600 × € 40 + 400 × € 140) / 1.000 = (24.000 + 56.000) / 1.000 = € 80.',{e:'G.info'}),
  cM('Wat doen de voorzichtige reizigers bij deze premie?','Ze zeggen op, want € 80 is meer dan ze willen betalen',['Ze blijven, want € 80 is minder dan € 140','Ze blijven, want de premie is gelijk aan de gemiddelde schade','Ze zeggen op, want ze krijgen van Globetrot nooit een uitkering'],'De premie van € 80 ligt boven hun maximum van € 60.',{e:'G.info'}),
  cR('Alleen de risicovolle reizigers blijven over. Welke premie moet Globetrot dan vragen om de verwachte schade te dekken?',140,'€','Alleen klanten met een verwachte schade van € 140 blijven over, dus de premie moet naar € 140.',{e:'G.info'}),
  cO('Leg uit wat averechtse selectie is en hoe dat bij Globetrot gebeurt.',2,`• Door asymmetrische informatie weet de verzekeraar niet wie een goed of slecht risico is, en vraagt iedereen dezelfde premie (1p)
• Vooral de goede risico's (voorzichtige reizigers) zeggen op, waardoor de slechte risico's overblijven en de premie verder moet stijgen (1p)`,{e:'G.info'}),
  cM('Welke maatregel helpt Globetrot het best tegen dit probleem?','Premiedifferentiatie: een lagere premie voor klanten met weinig schade',['Een acceptatieplicht: iedereen moet worden geaccepteerd','Een hogere premie voor alle klanten tegelijk','Het eigen risico voor iedereen afschaffen'],'Met verschillende premies voor goede en slechte risico\'s blijven de voorzichtige reizigers verzekerd.',{e:'G.info'}),
 ]},
// ---------------- vwo H12 · Risico, beleggen en ondernemen ----------------
{id:'g12a',hfd:{v:12},niv:'v',lv:'examen',ic:'📈',titel:'Aandeel of obligatie?',sub:'Rendement, couponrente en risico',
 ctx:`Noah belegt een deel van zijn spaargeld. Hij vergelijkt twee beleggingen.
Belegging | Gegevens
Aandeel TechNed | koers begin jaar € 40, koers eind jaar € 46, dividend € 1,20
Obligatie Staat | nominale waarde € 1.000, couponrente 4%, koers € 950`,
 vragen:[
  cR('Bereken het rendement op het aandeel TechNed over dit jaar.',18,'%','(46 − 40 + 1,20) / 40 × 100% = 7,20 / 40 × 100% = 18%.',{e:'G.finan'}),
  cR('Hoeveel rente (coupon) krijgt Noah per jaar op één obligatie?',40,'€','4% van de nominale waarde: 0,04 × € 1.000 = € 40.',{e:'G.finan'}),
  cR('Bereken het directe rendement op de obligatie bij een koers van € 950. Rond af op één decimaal.',4.2,'%','€ 40 / € 950 × 100% = 4,2%.',{e:'G.finan',tol:0.05}),
  cM('Waarom kiest Noah voor een mix van aandelen en obligaties?','Door spreiding daalt het risico van zijn hele belegging',['Obligaties leveren altijd meer op dan aandelen','Aandelen hebben geen risico als de koers stijgt','Een mix geeft altijd het hoogste rendement'],'Spreiden over verschillende beleggingen verkleint de kans dat alles tegelijk in waarde daalt.',{e:'G.finan'}),
  cO('De marktrente stijgt van 4% naar 5%. Leg uit wat er met de koers van de obligatie gebeurt.',2,`• Nieuwe obligaties geven 5%, deze obligatie maar € 40 (4% van € 1.000) (1p)
• Beleggers willen er daarom minder voor betalen: de koers daalt, tot het rendement ongeveer gelijk is aan de marktrente (1p)`,{e:'G.finan'}),
 ]},
// ---------------- Inkomen en groei (havo H12, vwo H13) ----------------
{id:'h12a',hfd:{h:12,v:13},niv:'',lv:'toets',ic:'🌾',titel:'Van graan tot brood',sub:'Toegevoegde waarde en bbp',
 ctx:`In een kleine economie wordt alleen brood gemaakt. De bedragen zijn in duizenden euro's per jaar.
Bedrijf | Verkoopt | Koopt in
Boer | graan voor 200 | niets
Molen | meel voor 350 | graan voor 200
Energiebedrijf | stroom voor 50 | niets
Bakker | brood voor 800 | meel voor 350, stroom voor 50`,
 vragen:[
  cR('Bereken de toegevoegde waarde van de bakker (in duizenden euro\'s).',400,'','800 − 350 − 50 = 400.',{e:'H.bbp',hint:'Toegevoegde waarde = omzet − ingekochte goederen en diensten van andere bedrijven.'}),
  cR('Bereken het bbp van deze economie (in duizenden euro\'s).',800,'','Boer 200 + molen 150 + energie 50 + bakker 400 = 800. Dat is gelijk aan de waarde van het eindproduct brood.',{e:'H.bbp'}),
  cM('Waarom tel je voor het bbp niet alle verkopen bij elkaar op?','Dan tel je het graan en meel meerdere keren mee',['Dan tel je de stroom van het energiebedrijf niet mee','Dan tel je de winst van de bakker twee keer mee','Dan tel je de lonen van de werknemers niet mee'],'Alle verkopen samen is 1.400, maar het graan zit ook in het meel en het meel in het brood. Dat is dubbeltelling.',{e:'H.bbp'}),
  cO('Het bbp per hoofd stijgt. Leg uit waarom de welvaart toch niet gestegen hoeft te zijn.',2,`Twee van:
• het bbp telt geen milieuschade of uitputting van grondstoffen mee
• het bbp telt geen onbetaald werk en vrije tijd mee
• het bbp zegt niets over de verdeling van het inkomen
(per juiste reden met uitleg 1p)`,{e:'H.bbp'}),
 ]},
{id:'h12b',hfd:{h:12,v:13},niv:'',lv:'examen',ic:'⚙️',titel:'Groeit Nederland slim of hard?',sub:'Arbeidsproductiviteit en groei',
 ctx:`Het CBS publiceert deze cijfers (bbp in constante prijzen):
Jaar | Bbp | Gewerkte uren
2020 | € 800 miljard | 13,5 miljard
2025 | € 880 miljard | 14,3 miljard`,
 vragen:[
  cR('Bereken de arbeidsproductiviteit per gewerkt uur in 2020. Rond af op centen.',59.26,'€','€ 800 miljard / 13,5 miljard uur = € 59,26 per uur.',{e:'H.groei',tol:0.01}),
  cR('Bereken de arbeidsproductiviteit per gewerkt uur in 2025. Rond af op centen.',61.54,'€','€ 880 miljard / 14,3 miljard uur = € 61,54 per uur.',{e:'H.groei',tol:0.01}),
  cR('Met hoeveel procent is de arbeidsproductiviteit gestegen? Rond af op één decimaal.',3.8,'%','61,54 / 59,26 = 1,038, dus een stijging van 3,8%.',{e:'H.groei',tol:0.05}),
  cM('Het bbp steeg met 10%. Welk deel van die groei kwam vooral door meer gewerkte uren?','Het grootste deel: de uren stegen 5,9%, de productiviteit 3,8%',['Niets: de groei kwam helemaal door een hogere productiviteit','Alles: de productiviteit is in deze periode niet gestegen','Het kleinste deel: de uren stegen minder dan 1%'],'Uren: 14,3 / 13,5 = +5,9%. Productiviteit +3,8%. Samen ongeveer +10%.',{e:'H.groei'}),
  cO('Leg uit waarom economen vooral een stijgende arbeidsproductiviteit belangrijk vinden voor de welvaart op lange termijn.',2,`• Het aantal gewerkte uren kan niet onbeperkt stijgen (bevolking, vergrijzing, vrije tijd) (1p)
• Met een hogere productiviteit maak je meer per uur, zodat het inkomen per hoofd blijft stijgen zonder langer te werken (1p)`,{e:'H.groei'}),
 ]},
// ---------------- Inkomensverdeling (havo H13, vwo H14) ----------------
{id:'h13a',hfd:{h:13,v:14},niv:'',lv:'toets',ic:'💶',titel:'Hoeveel belasting betaalt Jesse?',sub:'Schijventarief, gemiddeld en marginaal tarief',
 ctx:`In een land geldt dit tarief voor de inkomstenbelasting (heffingskortingen laten we weg):
Belastbaar inkomen | Tarief
tot € 38.000 | 37%
boven € 38.000 | 49,5%
Jesse verdient € 50.000, zijn zus Iris € 30.000.`,
 vragen:[
  cR('Bereken hoeveel belasting Jesse betaalt.',20000,'€','37% × € 38.000 = € 14.060. 49,5% × € 12.000 = € 5.940. Samen € 20.000.',{e:'H.belasting',hint:'Het hogere tarief geldt alleen voor het deel boven € 38.000.'}),
  cR('Bereken het gemiddelde belastingtarief van Jesse.',40,'%','€ 20.000 / € 50.000 × 100% = 40%.',{e:'H.belasting'}),
  cR('Bereken het gemiddelde belastingtarief van Iris.',37,'%','Iris betaalt 37% × € 30.000 = € 11.100. Dat is 37% van haar inkomen.',{e:'H.belasting'}),
  cM('Hoe noem je dit belastingstelsel?','Progressief: het gemiddelde tarief stijgt met het inkomen',['Proportioneel: iedereen betaalt hetzelfde percentage','Degressief: het gemiddelde tarief daalt met het inkomen','Regressief: lage inkomens betalen het hoogste tarief'],'Jesse betaalt gemiddeld 40%, Iris 37%: het gemiddelde tarief stijgt met het inkomen.',{e:'H.belasting'}),
 ]},
{id:'h13b',hfd:{h:13,v:14},niv:'',lv:'examen',ic:'📊',titel:'Hoe gelijk is het inkomen verdeeld?',sub:'Kwintielen en de Lorenzcurve',
 ctx:`De huishoudens in een land zijn naar inkomen in vijf even grote groepen (kwintielen) verdeeld.
Kwintiel | Aandeel in het totale inkomen
1 (laagste 20%) | 8%
2 | 13%
3 | 17%
4 | 23%
5 (hoogste 20%) | 39%`,
 vragen:[
  cR('Welk percentage van het totale inkomen ontvangen de 40% huishoudens met de laagste inkomens samen?',21,'%','8% + 13% = 21%.',{e:'H.verdeling'}),
  cR('Hoeveel keer zoveel inkomen ontvangt het hoogste kwintiel als het laagste kwintiel? Rond af op één decimaal.',4.9,'','39 / 8 = 4,9 keer.',{e:'H.verdeling',tol:0.05}),
  cM('Bij een volkomen gelijke verdeling valt de Lorenzcurve samen met de diagonaal. Wat gebeurt er met de curve als de overheid meer herverdeelt?','Die komt dichter bij de diagonaal te liggen',['Die komt verder van de diagonaal af te liggen','Die verschuift evenwijdig naar boven','Die blijft liggen, alleen de Gini-coëfficiënt stijgt'],'Meer herverdeling betekent kleinere verschillen: de curve buigt minder ver door.',{e:'H.verdeling'}),
  cO('Leg uit hoe een progressieve inkomstenbelasting de verdeling van het secundaire inkomen gelijker maakt dan die van het primaire inkomen.',2,`• Hoge inkomens betalen een groter deel van hun inkomen aan belasting dan lage inkomens (1p)
• Na belasting zijn de verschillen daardoor kleiner: het secundaire inkomen is gelijker verdeeld (nivellering) (1p)`,{e:'H.belasting'}),
 ]},
// ---------------- Conjunctuur (havo H14, vwo H15) ----------------
{id:'i14a',hfd:{h:14,v:15},niv:'',lv:'toets',ic:'🎢',titel:'Te weinig vraag in Econoland',sub:'Effectieve vraag en output gap',
 ctx:`Econoland (bedragen in miljarden euro):
Bestedingen | Bedrag
Consumptie (C) | 400
Investeringen (I) | 120
Overheidsbestedingen (O) | 150
Export min import (E − M) | 30
De productiecapaciteit is 720.`,
 vragen:[
  cR('Bereken de effectieve vraag.',700,'','400 + 120 + 150 + 30 = 700 miljard.',{e:'I.conj',hint:'Effectieve vraag = C + I + O + E − M.'}),
  cR('Bereken de output gap als percentage van de productiecapaciteit. Rond af op één decimaal (een tekort is negatief).',-2.8,'%','(700 − 720) / 720 × 100% = −2,8%.',{e:'I.conj',tol:0.05}),
  cM('In welke situatie zit Econoland?','Onderbesteding: er is kans op conjuncturele werkloosheid',['Overbesteding: er is kans op bestedingsinflatie','Evenwicht: vraag en capaciteit zijn precies gelijk','Hoogconjunctuur: bedrijven hebben te weinig capaciteit'],'De effectieve vraag is kleiner dan de capaciteit: een negatieve output gap.',{e:'I.conj'}),
  cM('Welke maatregel past bij anticyclisch begrotingsbeleid?','De overheid verhoogt tijdelijk haar bestedingen',['De overheid verhoogt de btw om het tekort te dichten','De overheid bezuinigt om de staatsschuld te verlagen','De overheid verlaagt de uitkeringen om te sparen'],'In een laagconjunctuur stimuleert de overheid de effectieve vraag, ook als het tekort daardoor stijgt.',{e:'I.beleid'}),
 ]},
{id:'i14b',hfd:{h:14,v:15},niv:'',lv:'examen',ic:'✖️',titel:'Een extra investering in wegen',sub:'Multiplier en stabilisatoren',
 ctx:`De overheid van Econoland investeert € 6 miljard extra in wegen. Van elke extra euro inkomen geven gezinnen 80 cent uit aan consumptie in eigen land (marginale consumptiequote 0,8). Belastingen en import laten we in dit model weg.`,
 vragen:[
  cR('Bereken de multiplier.',5,'','Multiplier = 1 / (1 − 0,8) = 1 / 0,2 = 5.',{e:'I.conj',hint:'Multiplier = 1 / (1 − marginale consumptiequote).'}),
  cR('Met hoeveel miljard euro stijgt het nationaal inkomen?',30,'','€ 6 miljard × 5 = € 30 miljard.',{e:'I.conj'}),
  cM('Welke voorziening werkt als automatische (ingebouwde) stabilisator?','De WW: in een recessie stijgen de uitkeringen vanzelf',['De AOW-leeftijd: die stijgt vanzelf met de levensverwachting','De rente van de ECB: die daalt vanzelf in een recessie','De btw: die stijgt vanzelf in een recessie'],'Zonder nieuw besluit stijgen de WW-uitgaven als de werkloosheid stijgt, zodat de bestedingen minder hard dalen.',{e:'I.beleid'}),
  cO('Leg uit waarom de multiplier in werkelijkheid kleiner is dan 5.',2,`• Een deel van het extra inkomen gaat naar belastingen en naar import (en wordt gespaard) (1p)
• Dat deel wordt niet besteed aan binnenlandse productie, dus het effect op het inkomen in eigen land is kleiner (1p)`,{e:'I.conj'}),
 ]},
// ---------------- Werkloosheid (havo H15, vwo H16) ----------------
{id:'i15a',hfd:{h:15,v:16},niv:'',lv:'toets',ic:'👷',titel:'De arbeidsmarkt in cijfers',sub:'Beroepsbevolking en werkloosheid',
 ctx:`Gegevens over een land (in miljoenen personen, 15 tot 75 jaar):
Groep | Aantal
Bevolking 15–75 jaar | 13,8
Werkzame beroepsbevolking | 9,2
Werklozen (zoeken actief en direct beschikbaar) | 0,4`,
 vragen:[
  cR('Bereken de beroepsbevolking (in miljoenen).',9.6,'','Beroepsbevolking = werkzaam + werkloos = 9,2 + 0,4 = 9,6 miljoen.',{e:'I.werk',tol:0.01}),
  cR('Bereken het werkloosheidspercentage. Rond af op één decimaal.',4.2,'%','0,4 / 9,6 × 100% = 4,2%.',{e:'I.werk',tol:0.05,hint:'Werklozen gedeeld door de beroepsbevolking, niet door de hele bevolking.'}),
  cR('Bereken de bruto arbeidsparticipatie: de beroepsbevolking als percentage van de bevolking van 15–75 jaar. Rond af op één decimaal.',69.6,'%','9,6 / 13,8 × 100% = 69,6%.',{e:'I.werk',tol:0.1}),
  cM('Fenna wil graag werken, maar zoekt niet meer omdat ze steeds wordt afgewezen. Hoe telt het CBS haar?','Niet als werkloze: ze valt buiten de beroepsbevolking',['Als werkloze, want ze heeft nu geen betaalde baan','Als werkende, want ze wil graag aan het werk','Als werkloze, want ze is direct beschikbaar'],'Wie niet actief zoekt, telt niet mee in de werkloosheid (verborgen werkloosheid / ontmoedigingseffect).',{e:'I.werk'}),
 ]},
{id:'i15b',hfd:{h:15,v:16},niv:'',lv:'examen',ic:'🧭',titel:'Vier werklozen, vier verhalen',sub:'Soorten werkloosheid en beleid',
 ctx:`Een krant beschrijft vier mensen zonder werk:
• Kees (58) was drukker. Drukkerijen sluiten omdat bijna alles digitaal gaat; er zijn wel vacatures in de zorg.
• Sara (31) werkte in de bouw. Door de recessie worden er minder huizen gebouwd.
• Tim (24) is net afgestudeerd en solliciteert een paar weken.
• In een regio zijn veel meer werkzoekenden dan banen, in alle beroepen.`,
 vragen:[
  cK('Koppel elke situatie aan de soort werkloosheid.',[['Kees','Kwalitatieve structurele werkloosheid'],['Sara','Conjuncturele werkloosheid'],['Tim','Frictiewerkloosheid'],['De regio','Kwantitatieve structurele werkloosheid']],'Kees past niet bij de vacatures (kwalitatief). Sara: te weinig vraag door de recessie. Tim: zoektijd tussen opleiding en baan. De regio: te weinig banen in totaal.',{e:'I.werk'}),
  cM('Welke maatregel helpt Kees het meest?','Omscholing naar een beroep in de zorg, waar vacatures zijn',['Een renteverlaging om de bouw te stimuleren','Extra overheidsbestedingen aan wegen en bruggen','Een verlaging van de btw op boeken en kranten'],'Bij kwalitatieve structurele werkloosheid moet het aanbod van arbeid beter passen bij de vraag.',{e:'I.werk'}),
  cM('Welk beleid past bij de werkloosheid van Sara?','De effectieve vraag vergroten met extra investeringen',['Werkzoekenden omscholen naar beroepen met tekorten','Loonmatiging afspreken voor de komende vijf jaar','Een sollicitatietraining geven aan schoolverlaters'],'Conjuncturele werkloosheid komt door te weinig vraag; die bestrijd je met meer bestedingen.',{e:'I.beleid'}),
  cO('Leg uit waarom een hoge werkloosheid de begroting van de overheid op twee manieren raakt.',2,`• De uitgaven stijgen: er moeten meer uitkeringen (WW, bijstand) worden betaald (1p)
• De ontvangsten dalen: er wordt minder loon verdiend en besteed, dus minder belasting en premie betaald (1p)`,{e:'I.werk'}),
 ]},
// ---------------- Inflatie en monetair beleid (havo H16, vwo H17) ----------------
{id:'i16a',hfd:{h:16,v:17},niv:'',lv:'toets',ic:'🛒',titel:'Spaargeld en inflatie',sub:'Inflatie en reële rente',
 ctx:`De consumentenprijsindex (CPI) en de spaarrente:
Jaar | CPI (2015 = 100) | Spaarrente
2024 | 118,0 | –
2025 | 122,7 | 2%`,
 vragen:[
  cR('Bereken de inflatie in 2025. Rond af op één decimaal.',4,'%','(122,7 − 118,0) / 118,0 × 100% = 4,0%.',{e:'I.infl',tol:0.05,hint:'Let op: het basisjaar is 2015. Reken de procentuele verandering tussen 2024 en 2025 uit.'}),
  cR('Bereken de reële rente op spaargeld in 2025 met (1 + nominale rente) / (1 + inflatie) − 1. Rond af op één decimaal.',-1.9,'%','1,02 / 1,04 − 1 = −0,019, dus −1,9%.',{e:'I.infl',tol:0.1}),
  cM('Wat doet de ECB als de inflatie in de eurozone ruim boven 2% ligt?','De rente verhogen, zodat lenen duurder wordt en de bestedingen dalen',['De rente verlagen, zodat sparen minder aantrekkelijk wordt','Meer geld bijdrukken, zodat banken meer kunnen uitlenen','De btw verlagen, zodat de prijzen in de winkel dalen'],'Een hogere rente remt kredietverlening en bestedingen en daarmee de inflatie.',{e:'I.infl'}),
  cO('Leg uit wie voordeel heeft van een onverwacht hoge inflatie: iemand met een grote schuld tegen een vaste rente of iemand met veel spaargeld.',2,`• Iemand met een schuld tegen een vaste rente heeft voordeel (1p)
• De schuld wordt reëel minder waard, terwijl spaargeld juist koopkracht verliest (1p)`,{e:'I.infl'}),
 ]},
{id:'i16b',hfd:{h:16,v:17},niv:'',lv:'examen',ic:'🔥',titel:'Waarom wordt de fiets duurder?',sub:'Kosteninflatie en de loon-prijsspiraal',
 ctx:`Fietsenfabriek Trapper maakt een kostenoverzicht van één fiets.
Kostensoort | Deel van de kostprijs | Verwachte stijging
Lonen | 60% | +5%
Energie | 10% | +20%
Overige kosten | 30% | 0%
Trapper berekent kostenstijgingen helemaal door in de prijs.`,
 vragen:[
  cR('Met hoeveel procent stijgt de kostprijs door de hogere lonen?',3,'%','60% van de kostprijs stijgt met 5%: 0,6 × 5% = 3%.',{e:'I.infl'}),
  cR('Met hoeveel procent stijgt de kostprijs door de hogere energieprijs?',2,'%','0,1 × 20% = 2%.',{e:'I.infl'}),
  cR('Met hoeveel procent stijgt de prijs van een fiets in totaal?',5,'%','3% + 2% + 0% = 5%.',{e:'I.infl'}),
  cM('Welke soort inflatie is dit?','Kosteninflatie',['Bestedingsinflatie','Geïmporteerde deflatie','Winstinflatie door marktmacht'],'De prijs stijgt omdat de productiekosten stijgen, niet omdat de vraag groter is dan de capaciteit.',{e:'I.infl'}),
  cO('Leg uit hoe deze prijsstijging kan leiden tot een loon-prijsspiraal.',2,`• Door de hogere prijzen daalt de koopkracht en eisen werknemers/vakbonden hogere lonen (1p)
• Hogere lonen verhogen de kosten weer, die worden doorberekend in hogere prijzen, enzovoort (1p)`,{e:'I.infl'}),
 ]},
// ---------------- Economie over de grens (havo H17, vwo H18) ----------------
{id:'i17a',hfd:{h:17,v:18},niv:'',lv:'toets',ic:'🧀',titel:'Kaas naar Amerika',sub:'Wisselkoers en concurrentiepositie',
 ctx:`Kaasexporteur Hollandia verkoopt kaas in de VS. De prijs in euro's is € 8 per kilo. De koers van de euro stijgt van € 1 = $ 1,10 naar € 1 = $ 1,20.`,
 vragen:[
  cR('Bereken de prijs van een kilo kaas in dollars bij een koers van $ 1,10.',8.8,'$','€ 8 × 1,10 = $ 8,80.',{e:'C.intl',tol:0.005,hint:'Van euro naar dollar: vermenigvuldig met de koers.'}),
  cR('Met hoeveel procent stijgt de dollarprijs van de kaas door de koersstijging? Rond af op één decimaal.',9.1,'%','Nieuwe prijs € 8 × 1,20 = $ 9,60. (9,60 − 8,80) / 8,80 × 100% = 9,1%.',{e:'C.intl',tol:0.05}),
  cM('Wat is het gevolg van de duurdere euro voor Hollandia?','De concurrentiepositie in de VS verslechtert, de export daalt',['De concurrentiepositie in de VS verbetert, de export stijgt','Er verandert niets, want Hollandia rekent in euro\'s','Hollandia ontvangt meer euro\'s per verkochte kilo'],'Voor Amerikanen wordt de kaas duurder, dus ze kopen minder.',{e:'C.intl'}),
  cR('Een spijkerbroek kost in de VS $ 55. Wat kost die in euro\'s bij de nieuwe koers? Rond af op centen.',45.83,'€','$ 55 / 1,20 = € 45,83.',{e:'C.intl',tol:0.01}),
 ]},
{id:'i17b',hfd:{h:17,v:18},niv:'',lv:'examen',ic:'🌍',titel:'Fietsen of kaas?',sub:'Comparatief voordeel en specialisatie',
 ctx:`Twee landen maken fietsen en kaas. Per uur arbeid kan een werknemer maken:
Land | Fietsen per uur | Kazen per uur
Alfa | 10 | 20
Beta | 4 | 16`,
 vragen:[
  cR('Wat zijn in Alfa de alternatieve kosten van één fiets, uitgedrukt in kazen?',2,'','Voor 1 fiets geeft Alfa 20 / 10 = 2 kazen op.',{e:'C.spec',hint:'Hoeveel kazen kost het maken van één fiets?'}),
  cR('Wat zijn in Beta de alternatieve kosten van één fiets, uitgedrukt in kazen?',4,'','16 / 4 = 4 kazen.',{e:'C.spec'}),
  cM('Welk land heeft een comparatief voordeel in fietsen?','Alfa, want daar kost een fiets de minste kazen',['Beta, want daar kost een fiets de minste kazen','Alfa, want daar worden per uur de meeste kazen gemaakt','Geen van beide, want Alfa is in alles productiever'],'Alfa geeft voor een fiets 2 kazen op, Beta 4. Alfa specialiseert zich dus in fietsen, Beta in kaas.',{e:'C.spec'}),
  cO('Alfa is in beide producten productiever. Leg uit waarom handel toch voor beide landen voordelig is.',2,`• Elk land specialiseert zich in het product met de laagste alternatieve kosten (Alfa fietsen, Beta kaas), waardoor er samen meer wordt gemaakt (1p)
• Door te ruilen tegen een prijs tussen 2 en 4 kazen per fiets krijgen beide landen meer dan ze zelf hadden kunnen maken (1p)`,{e:'C.spec'}),
 ]},
);
Object.assign(CASUS_EXAMEN,{
  1:'budget|alternatieve kosten|schaarste|transformatiecurve|koopkracht|reëel|indexcijfer',
  7:'gevangenendilemma|dominante strategie|nash|meelift|collectie\\w* goed|speltheorie|kartel',
  8:'onderhandel|cao|loonruimte|hold-?up|berov|principaal|agent|vakbond',
  h9:'verzeker|premie|eigen risico|moral hazard|averechtse selectie|risico',
  v11:'verzeker|premie|eigen risico|moral hazard|averechtse selectie|risico',
  v12:'aandeel|obligatie|rendement|beleg|dividend|koers',
  h10:'sparen|lenen|hypothe|rente|contante waarde|eindwaarde|tijdsvoorkeur|human capital',
  v9:'sparen|lenen|hypothe|rente|contante waarde|eindwaarde|tijdsvoorkeur|human capital',
  h11:'staatsschuld|begrotingstekort|EMU|AOW|omslagstelsel|vergrijzing|pensioen',
  v10:'staatsschuld|begrotingstekort|EMU|AOW|omslagstelsel|vergrijzing|pensioen',
  h12:'\\bbbp\\b|toegevoegde waarde|arbeidsproductiviteit|economische groei|welvaart',
  v13:'\\bbbp\\b|toegevoegde waarde|arbeidsproductiviteit|economische groei|welvaart',
  h13:'inkomensverdeling|lorenz|gini|nivell|progressie|schijf|tarief',
  v14:'inkomensverdeling|lorenz|gini|nivell|progressie|schijf|tarief',
  h14:'conjunctuur|effectieve vraag|output gap|bestedingen|multiplier|anticyclisch',
  v15:'conjunctuur|effectieve vraag|output gap|bestedingen|multiplier|anticyclisch',
  h15:'werkloos|beroepsbevolking|participatie|arbeidsmarkt|vacature',
  v16:'werkloos|beroepsbevolking|participatie|arbeidsmarkt|vacature',
  h16:'inflatie|ECB|rente|prijsindex|CPI|geldhoeveelheid',
  v17:'inflatie|ECB|rente|prijsindex|CPI|geldhoeveelheid',
  h17:'wisselkoers|export|import|comparatie|vrijhandel|invoerrecht|betalingsbalans',
  v18:'wisselkoers|export|import|comparatie|vrijhandel|invoerrecht|betalingsbalans',
});
