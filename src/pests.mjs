// Indhold til de enkelte skadedyrssider. Priser følger prislisten for 2027.
const T = '50 50 14 95';

export const pests = [
  {
    slug: 'rottebekaempelse', nav: 'Rotter', service: 'Rottebekæmpelse', from: 'Fra 1.500 kr.',
    teaser: 'Regulering med luftriffel og termisk sigte, inspektion og sikring – uden gift i naturen.',
    title: 'Rottebekæmpelse i Vordingborg og på Sydsjælland | Rismosens Pest Control',
    desc: 'Problemer med rotter? Autoriseret rottebekæmpelse uden gift i naturen: luftriffel med termisk sigte, bygningsinspektion og sikring. Fra 1.500 kr. Ring 50 50 14 95.',
    eyebrow: 'Rottebekæmpelse', h1: 'Har du problemer med rotter? <em>Så er det mig, du skal kontakte.</em>',
    lead: 'Rotter ødelægger bygninger, forurener foder og fødevarer og kan bære smitte. Og de bliver hurtigt til mange. Jeg bekæmper dem effektivt – uden at lægge gift ud i naturen.',
    signsOf: 'rotter',
    signs: ['Ekskrementer på 1–2 cm, ofte samlet i hjørner og langs vægge', 'Gnavemærker på træ, plast, kabler og foderposer', 'Huller i jorden langs sokkel, under fliser eller ved kloakdæksler', 'Kradse- og gnavelyde i vægge, lofter og krybekældre – især om natten', 'Mørke, fedtede spor langs faste ruter', 'En stram, sødlig lugt i lukkede rum'],
    note: '<p><strong>Husk anmeldelsen.</strong> Ser du rotter eller tegn på rotter, har du pligt til at anmelde det til din kommune. Det gælder også, selv om du får professionel hjælp.</p>',
    method: `<p>Rotter kommer, fordi der er føde, ly og en vej ind. Derfor begynder jeg altid med at finde ud af, hvor de kommer fra, og hvad der holder dem på stedet.</p>
<h3>Miljøvenlig regulering udendørs</h3>
<p>På gårde, i lader og lagerhaller, på genbrugspladser og i dyrehaver og zoologiske haver regulerer jeg rotter med <strong>luftriffel og termisk sigte</strong>. Det foregår aften og nat, når rotterne er fremme. Det termiske sigte viser dyrenes kropsvarme i mørke, så hvert skud er kontrolleret. Metoden er hurtig, human og præcis – og den efterlader ingen gift til rovfugle, katte eller vandmiljø.</p>
<h3>Bygningsinspektion</h3>
<p>Jeg gennemgår bygningen for adgangsveje, skjulesteder og fødekilder og giver dig en klar besked om, hvad der skal udbedres.</p>
<h3>Forebyggelse</h3>
<p>Rådgivning, sikring af bygninger og lukning af adgangsveje. Når hullet er lukket, og foderet står utilgængeligt, bliver rotterne væk.</p>`,
    prices: [['Rottebekæmpelse – standard', '1.500 kr.'], ['Bygningsinspektion', '1.500 kr.', 'Lovpligtig'], ['Rotteskydning', '800 kr./time', 'Aften og nat']],
    faq: [
      ['Hvor hurtigt formerer rotter sig?', 'En hunrotte er drægtig i cirka tre uger, får typisk 6–12 unger pr. kuld og kan få flere kuld om året. Ungerne bliver selv kønsmodne efter få måneder. Prøv <a href="/beregnere/#rotteberegner">rotteberegneren</a> og se udviklingen.'],
      ['Hvorfor bruger I ikke rottegift?', 'Fordi giften ikke bliver i rotten. Forgiftede gnavere ædes af ugler, rovfugle, ræve og katte, og giften kan ende i jord og vand. Regulering og sikring løser problemet uden de følgeskader.'],
      ['Hvor arbejder I med rotteregulering?', 'Parcelhuse og udhuse, gårde og lader, lagerhaller og erhvervsejendomme, genbrugspladser, rideskoler, planteskoler, sommerhuse, dyrehaver og zoologiske haver.'],
      ['Er rotter farlige?', 'Rotter kan overføre sygdomme via urin og ekskrementer, blandt andet Weils sygdom, og de gnaver i el-kabler, isolering og rør. De skal tages alvorligt og bekæmpes hurtigt.'],
    ],
  },
  {
    slug: 'musebekaempelse', nav: 'Mus', service: 'Musebekæmpelse', from: '1.500 kr.',
    teaser: 'Effektiv bekæmpelse inde og ude – og forebyggelse, så der ikke kommer tilløbere.',
    title: 'Musebekæmpelse – mus i huset eller på loftet | Rismosens Pest Control',
    desc: 'Mus i huset, sommerhuset eller på loftet? Hurtig og kontrolleret musebekæmpelse inde og ude i Vordingborg og på Sydsjælland. 1.500 kr. Ring 50 50 14 95.',
    eyebrow: 'Musebekæmpelse', h1: 'Mus inde eller ude? <em>Dem får vi styr på.</em>',
    lead: 'Én mus er sjældent alene. De gnaver i isolering, ledninger og madvarer – og de finder ind gennem sprækker, du knap kan se. Jeg bekæmper dem hurtigt og lukker af for de næste.',
    signsOf: 'mus',
    signs: ['Små, sorte ekskrementer på størrelse med et riskorn', 'Let kradsen og puslen i vægge og loft om natten', 'Gnavede poser og emballage i køkkenskabe og depot', 'Reder af papir, stof og isolering i rolige kroge', 'En svag, stram lugt i skabe og skunkrum'],
    method: `<p>En mus kan komme ind gennem en åbning på størrelse med en blyant. Derfor handler musebekæmpelse lige så meget om bygningen som om musene.</p>
<ul><li><strong>Effektivt og hurtigt</strong> – en kontrolleret indsats, der tager bestanden, før den vokser.</li><li><strong>Inde og ude</strong> – både i boligen og dér, hvor musene kommer fra.</li><li><strong>Minimerer tilløbere</strong> – adgangsveje findes og lukkes.</li><li><strong>Skader ingen steder</strong> – ingen gift, der kan ende i kæledyr eller natur.</li></ul>`,
    prices: [['Musebekæmpelse', '1.500 kr.', 'Større arealer prissættes efter m²']],
    faq: [
      ['Hvordan kender jeg forskel på mus og rotter?', 'Se på ekskrementerne. Muselort er 3–6 mm og ligner sorte riskorn. Rottelort er 1–2 cm. Er du i tvivl, så send et billede – og husk, at rotter skal anmeldes til kommunen.'],
      ['Kommer musene igen?', 'Ikke hvis adgangsvejene lukkes. Derfor er forebyggelse en fast del af indsatsen.'],
      ['Hjælper I også i sommerhuse?', 'Ja. Sommerhuse, der står tomme om vinteren, er klassiske musehoteller. Et tjek om efteråret sparer mange ærgrelser til påske.'],
    ],
  },
  {
    slug: 'hvepsebo', nav: 'Hvepse og gedehamse', service: 'Fjernelse af hvepsebo', from: 'Fra 1.200 kr.',
    teaser: 'Hvepsebo og gedehamsebo fjernes sikkert – under taget, i hulmuren eller i haven.',
    title: 'Hvepsebo fjernes fra 1.200 kr. – Vordingborg og Sydsjælland | Rismosens Pest Control',
    desc: 'Hvepsebo eller gedehamse? Sikker fjernelse af hvepsebo fra 1.200 kr., stort bo 1.500 kr., ekstra bo fra 250 kr. Hurtig udrykning i Vordingborg, Præstø og på Møn.',
    eyebrow: 'Hvepse og gedehamse', h1: 'Hvepsebo fjernes – <em>sikkert og hurtigt.</em>',
    lead: 'Et hvepsebo ved terrassedøren eller under tagudhænget kan ødelægge en hel sommer. Lad være med at prøve selv. Jeg har udstyret og erfaringen til at klare det uden stik og drama.',
    signsOf: 'hvepsebo',
    signs: ['Hvepse, der flyver i fast rutefart ind og ud samme sted', 'Summen bag loftplader, i hulmur eller skunk', 'Et gråt, papiragtigt bo i redskabsskur, carport eller på loftet', 'Et hul i jorden eller i en skråning med livlig trafik', 'Store, langsomt flyvende hvepse – det kan være gedehamse'],
    note: '<p><strong>Hold afstand.</strong> Et forstyrret bo forsvarer sig. Hold børn og kæledyr væk, og luk vinduer nær boet, til jeg har været der. Er nogen i husstanden allergiske, så sig det, når du ringer.</p>',
    method: `<p>Jeg finder boet, vurderer størrelse og placering og bekæmper det målrettet, så hele kolonien går til. Midlet bruges kun i selve boet – ikke spredt i haven.</p>
<p>Hvepse og gedehamse er nyttige dyr, der selv æder mange skadeinsekter. Sidder boet et sted, hvor det ikke generer, kan det godt betale sig at lade det være – det forlades af sig selv til efteråret. Jeg giver dig gerne en ærlig vurdering.</p>`,
    prices: [['Hvepsebo fjernes', '1.200 kr.'], ['Stort hvepsebo', '1.500 kr.'], ['Gedehamsebo fjernes', '1.200 kr.'], ['Stort gedehamsebo', '1.500 kr.'], ['Ekstra bo', 'Fra 250 kr.', 'Pr. bo ved samme besøg']],
    faq: [
      ['Kan jeg selv fjerne et hvepsebo?', 'Det frarådes. Et bo kan rumme flere tusinde hvepse i højsommeren, og de angriber samlet, når boet forstyrres.'],
      ['Hvad er forskellen på hvepse og gedehamse?', 'Gedehamsen er Danmarks største hveps, 2–3,5 cm, med rødbrunt hoved og bryst. Den er normalt fredelig, men stikket er smertefuldt, og boet skal behandles med respekt.'],
      ['Kommer hvepsene igen næste år?', 'Hvepse genbruger ikke et gammelt bo. Men et godt sted er et godt sted – en ny dronning kan vælge samme tagudhæng igen.'],
    ],
  },
  {
    slug: 'muldvarp-og-mosegrise', nav: 'Muldvarpe og mosegrise', service: 'Muldvarpebekæmpelse', from: 'Fra 1.500 kr.',
    teaser: 'Fangstgaranti på muldvarp. Skånsom bekæmpelse med fælder – uden gift og gas.',
    title: 'Muldvarpebekæmpelse med fangstgaranti – fra 1.500 kr. | Rismosens Pest Control',
    desc: 'Muldvarpeskud på plænen eller mosegrise i bedene? Bekæmpelse med fælder og fangstgaranti på muldvarp. 1.500 kr. op til 1.500 m². Vordingborg og Sydsjælland.',
    eyebrow: 'Muldvarpe og mosegrise', h1: 'Fangstgaranti <em>på muldvarp.</em>',
    lead: 'Har du muldvarp i haven, garanterer jeg fangst. Jeg bruger fælder, som sættes direkte i gangene – en skånsom metode, der hverken kræver gift eller gas i din jord.',
    signsOf: 'muldvarpe og mosegrise',
    signs: ['<strong>Muldvarp:</strong> runde, symmetriske jordskud midt på plænen', '<strong>Muldvarp:</strong> plænen giver efter, hvor gangene ligger lige under græsset', '<strong>Mosegris:</strong> flade, skæve jordbunker – ofte med planterester i', '<strong>Mosegris:</strong> unge træer, buske og stauder, der pludselig visner eller vælter, fordi rødderne er gnavet over', '<strong>Mosegris:</strong> åbne huller og gnav på løg, rodfrugter og bark'],
    method: `<p>Jeg finder de aktive gange og sætter fælder præcis dér, hvor dyret færdes. Fælden virker øjeblikkeligt og rammer kun det dyr, den er sat til. Der kommer ingen gift i jorden, og haven kan bruges, som den plejer, imens.</p>
<p>Muldvarpen er et nyttigt dyr i naturen, men én muldvarp kan lave mange skud på kort tid i en plæne. Mosegrisen er værre for bedene: Den lever af rødder og kan tage livet af frugttræer og hække.</p>`,
    photos: ['faelde1', 'faelde2'], photoCap: 'Fælder sat i aktive muldvarpegange – på plænen og langs hækken.',
    prices: [['Muldvarpebekæmpelse', '1.500 kr.', 'Op til 1.500 m² – med fangstgaranti'], ['Muldvarpebekæmpelse', '2.000 kr.', 'Op til 3.000 m²'], ['Mosegrisebekæmpelse', '1.500 kr.', 'Op til 1.500 m²'], ['Mosegrisebekæmpelse', '2.000 kr.', 'Op til 3.000 m²']],
    faq: [
      ['Hvad betyder fangstgaranti?', 'Har du muldvarp i din have, garanterer jeg, at den bliver fanget. Ring og hør de nærmere vilkår for din have.'],
      ['Er fælderne farlige for børn og kæledyr?', 'Fælderne sidder nede i gangene under jorden, og kun toppen er synlig. Jeg viser dig, hvor de står.'],
      ['Hvordan kender jeg forskel på muldvarp og mosegris?', 'Muldvarpeskud er høje og runde med hullet i midten. Mosegrisens bunker er fladere og skæve, og hullet sidder i siden. Døende planter peger på mosegris.'],
    ],
  },
  {
    slug: 'myrebekaempelse', nav: 'Myrer', service: 'Myrebekæmpelse', from: 'Fra 1.500 kr.',
    teaser: 'Myrevanding og effektiv bekæmpelse. Vælg mellem Myrebasis, Myrefri sommer og serviceaftale.',
    title: 'Myrebekæmpelse – myrefri sommer fra 1.500 kr. | Rismosens Pest Control',
    desc: 'Myrer i køkkenet, under fliserne eller på terrassen? Myrevanding og effektiv bekæmpelse for private og erhverv. Myrebasis 1.500 kr. – Myrefri sommer 2.500 kr.',
    eyebrow: 'Myrebekæmpelse', h1: 'En sommer <em>uden myrer på køkkenbordet.</em>',
    lead: 'Myrer er flittige, og de giver ikke op. Har de først fundet en vej til køkkenet eller undermineret fliserne på terrassen, kommer de igen dag efter dag. Jeg går efter boet – ikke kun de myrer, du kan se.',
    signsOf: 'myrer',
    signs: ['Myrer på række hen over gulv, paneler og køkkenbord', 'Små bunker af fint sand mellem fliser og langs soklen', 'Fliser, der sætter sig, fordi sandet under dem er gravet væk', 'Sværme af flyvende myrer på en varm sommerdag', 'Myrer omkring søde madvarer og kæledyrsfoder'],
    method: `<p>De myrer, du ser, er kun en lille del af kolonien. Dronningen sidder i boet, og så længe hun lever, kommer der nye. Derfor bekæmper jeg myrerne med <strong>myrevanding</strong> og målrettet behandling dér, hvor boet er, og dér, hvor myrerne går ind i huset.</p>
<p>Behandlingen udføres af en autoriseret skadedyrsbekæmper med godkendte midler – målrettet og i de rigtige mængder. For både private og erhverv.</p>`,
    prices: [['Myrebasis', '1.500 kr.', '3 behandlinger'], ['Myrefri sommer', '2.500 kr.'], ['Myre serviceaftale', '3.500 kr.']],
    faq: [
      ['Hvilken myrepakke skal jeg vælge?', 'Myrebasis med tre behandlinger er nok for de fleste haver. Har du myrer år efter år, er Myrefri sommer eller en serviceaftale ofte billigst i længden. Ring, så finder vi den rigtige.'],
      ['Hvornår skal man bekæmpe myrer?', 'Jo tidligere på sæsonen, jo bedre – gerne når de første myrer viser sig i foråret.'],
      ['Er myrer skadelige?', 'De fleste er mest til gene, men de kan underminere fliser og terrasser, og visse arter kan bo i fugtigt træværk.'],
    ],
  },
  {
    slug: 'husmaar', nav: 'Husmår', service: 'Bekæmpelse af husmår', from: '2.000 kr.',
    teaser: 'Larm på loftet om natten? Husmåren fanges i fælde, og adgangsvejen findes.',
    title: 'Husmår på loftet? Bekæmpelse 2.000 kr. | Rismosens Pest Control',
    desc: 'Husmår på loftet eller i bygninger? Sikker fjernelse med fælder inkl. opsætning for 2.000 kr. Autoriseret skadedyrsbekæmper i Vordingborg og på Sydsjælland.',
    eyebrow: 'Husmår', h1: 'Husmår på loftet? <em>Så bliver der ikke sovet.</em>',
    lead: 'En husmår larmer som et fuldvoksent menneske, flår isoleringen i stykker og efterlader byttedyr og ekskrementer. Jeg fanger den i fælde og hjælper dig med at finde ud af, hvor den kommer ind.',
    signsOf: 'husmår',
    signs: ['Tunge bump, løb og skrig på loftet om natten', 'Isolering, der er revet op og samlet i bunker', 'Rester af fugle, æg og andre byttedyr', 'En fast latrinplads med mørke, snoede ekskrementer', 'Kradsemærker ved tagfod, nedløbsrør eller et træ tæt på taget'],
    method: `<p>Husmåren er et kløgtigt dyr, og den kræver erfaring at fange. Jeg sætter fælder dér, hvor den færdes – på loftet eller i bygningen – og tilser dem efter reglerne. Regulering af husmår sker altid efter gældende lovgivning.</p>
<p>Når måren er væk, skal hullet lukkes. En husmår kan komme ind gennem en åbning på størrelse med en knyttet hånd, og den kan klatre op ad et nedløbsrør. Jeg gennemgår taget med dig – eventuelt med drone.</p>`,
    prices: [['Husmår', '2.000 kr.', 'Inkl. opsætning af fælder (efter aftale)'], ['Droneinspektion af tag', '2.000 kr.', 'Efter aftale']],
    faq: [
      ['Hvordan ved jeg, om det er husmår eller mus?', 'Lyden afslører det. Mus pusler. En husmår tramper, løber og tumler, og den kan skrige højt i parringstiden.'],
      ['Kan husmåren gøre skade?', 'Ja. Ødelagt isolering, gennemgnavede undertage og ledninger samt lugt- og fluegener fra byttedyr og ekskrementer.'],
    ],
  },
  {
    slug: 'duebekaempelse', nav: 'Tamduer', service: 'Duebekæmpelse', from: '800 kr./time',
    teaser: 'Regulering af tamduer på ejendomme, i lader og lagerhaller – med fælder og målrettet indsats.',
    title: 'Duebekæmpelse – regulering af tamduer | Rismosens Pest Control',
    desc: 'Duer på taget, i laden eller i lagerhallen? Regulering af tamduer med duefælder og målrettet indsats. 800 kr. pr. time. Vordingborg og Sydsjælland.',
    eyebrow: 'Duebekæmpelse', h1: 'Duer, der har overtaget <em>tag, lade eller hal.</em>',
    lead: 'Forvildede tamduer sviner bygninger, maskiner og varer til, og deres klatter tærer på tag og murværk. Jeg regulerer bestanden på ejendomme og i lagerhaller.',
    signsOf: 'dueproblemer',
    signs: ['Flokke af duer, der holder fast til på tag, spær eller i gavlen', 'Tykke lag af klatter under faste siddepladser', 'Reder og fjer i tagrender, ventilationsåbninger og haller', 'Tilsmudsede varer, foder og maskiner'],
    method: `<p>Jeg bruger <strong>duefælder</strong> og målrettet regulering – afhængigt af, om det er en ejendom i byen, en lade eller en lagerhal. Indsatsen tilpasses stedet, så den er sikker for både mennesker, dyr og bygning.</p>
<p>Ofte kan problemet mindskes varigt ved at lukke de åbninger, duerne bruger, og fjerne adgangen til foder. Det får du konkrete råd om.</p>`,
    prices: [['Regulering af tamduer', '800 kr./time', 'På ejendom eller i lagerhal']],
    faq: [
      ['Er duer et sundhedsproblem?', 'Dueklatter og redemateriale kan indeholde smitstoffer og tiltrækker andre skadedyr. Især hvor der opbevares varer eller foder, bør duer holdes ude.'],
      ['Hvor lang tid tager det?', 'Det afhænger af bestandens størrelse og bygningen. Du får et bud på timeforbruget, før jeg går i gang.'],
    ],
  },
  {
    slug: 'edderkopper', nav: 'Edderkopper og kryb', service: 'Bekæmpelse af edderkopper', from: 'Fra 1.000 kr.',
    teaser: 'Udendørs behandling mod edderkopper, tusindben og bænkebidere – langtidsholdbar og skånsom.',
    title: 'Bekæmpelse af edderkopper, tusindben og bænkebidere | Rismosens Pest Control',
    desc: 'Edderkopper på facaden eller bænkebidere og tusindben i huset? Langtidsholdbar udendørs behandling fra 1.000 kr. Skader ikke dine grønne arealer.',
    eyebrow: 'Edderkopper, tusindben og bænkebidere', h1: 'Facaden fri <em>for spind og kryb.</em>',
    lead: 'Edderkopper på udhæng og vinduer, bænkebidere i bryggerset og tusindben, der vandrer ind om efteråret. Én udendørs behandling holder dem nede i lang tid.',
    signsOf: 'edderkopper og kryb',
    signs: ['Spind og edderkopper på facade, udhæng, lamper og vinduer', 'Sorte prikker fra edderkoppeklatter på lyst murværk og træværk', 'Bænkebidere i kælder, bryggers og ved fodpaneler', 'Tusindben, der kravler op ad soklen og ind i huset – især i fugtigt vejr'],
    method: `<p>Jeg behandler de flader, hvor dyrene sidder og kommer ind: sokkel, udhæng, vinduespartier og indgange.</p>
<ul><li><strong>Effektiv og langtidsholdbar</strong></li><li><strong>Inde og ude</strong></li><li><strong>Minimerer nye edderkopper</strong></li><li><strong>Skader ikke dine grønne arealer</strong> – midlet bruges på bygningen, ikke i bedene</li><li><strong>Hurtig indsats</strong></li></ul>
<p>Bænkebidere og tusindben er i sig selv harmløse, men mange af dem er et tegn på fugt. Det får du også en vurdering af.</p>`,
    prices: [['Edderkopper', '1.500 kr.', 'Enkelt udendørs'], ['Tusindben og bænkebidere', '1.000 kr.', 'Enkelt udendørs']],
    faq: [
      ['Er danske edderkopper farlige?', 'Nej. Men de kan være til stor gene, og klatterne misfarver facader og vinduesrammer.'],
      ['Hvor længe holder behandlingen?', 'Behandlingen er langtidsholdbar. Hvor længe afhænger af vejr og facade – det får du en vurdering af på stedet.'],
    ],
  },
  {
    slug: 'egeprocessionsspinder', nav: 'Egeprocessionsspinder', service: 'Bekæmpelse af egeprocessionsspinder', from: 'Efter tilbud',
    teaser: 'Larver med brandhår i egetræer. Bekæmpelse og sikring af træer – rør dem ikke selv.',
    title: 'Egeprocessionsspinder – bekæmpelse og sikring af træer | Rismosens Pest Control',
    desc: 'Egeprocessionsspinderens larver har brandhår, der giver kløe, udslæt og luftvejsgener. Professionel bekæmpelse og sikring af egetræer på Sydsjælland.',
    eyebrow: 'Egeprocessionsspinder', h1: 'Larverne i egetræet, <em>du ikke skal røre.</em>',
    lead: 'Egeprocessionsspinderen er de seneste år dukket op i Danmark. Larverne vandrer i lange rækker og er dækket af mikroskopiske brandhår, som kan give kraftig kløe, udslæt, øjenirritation og åndedrætsbesvær hos både mennesker og dyr.',
    signsOf: 'egeprocessionsspinder',
    signs: ['Behårede larver, der vandrer tæt efter hinanden i lange rækker – "procession"', 'Hvidgrå spind på stamme og tykke grene af egetræer', 'Afgnavede blade i kronen i forsommeren', 'Uforklarlig kløe og udslæt efter ophold under et egetræ'],
    note: '<p><strong>Rør ikke larver eller spind.</strong> Brandhårene knækker af, føres med vinden og er aktive længe efter, at larverne er væk. Hold børn, hunde og heste på afstand, og ring.</p>',
    method: `<p>Jeg bekæmper larverne og fjerner spindene med det rette værnemiddeludstyr, så hårene ikke spredes. Derefter sikres træerne, og du får råd om, hvad du skal holde øje med næste sæson.</p>
<p>For private haver, institutioner, offentlige områder og erhverv.</p>`,
    prices: [['Bekæmpelse og sikring af træer', 'Efter tilbud', 'Afhænger af træernes antal, højde og adgang']],
    faq: [
      ['Hvornår er larverne farligst?', 'Fra sidst på foråret og hen over sommeren, når larverne har udviklet brandhår. Men gamle spind kan give gener i lang tid.'],
      ['Hvad gør jeg, hvis jeg har rørt ved dem?', 'Skyl huden, undgå at klø, og vask tøjet. Søg læge ved kraftige reaktioner eller vejrtrækningsbesvær.'],
    ],
  },
];
