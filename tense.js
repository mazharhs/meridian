/* Wars, disputed borders, alliances and the lie of the land. Checked against news and Wikipedia on 28 December 2026 where a date is given; the rest is general knowledge. */
/* n name, s since, k 3 major 2 war 1 lesser 0 truce, d deaths counted in 2026, ll, a and b the sides: [name, countries, backers, who backs them in words], y why, w now, u Wikipedia article */
const WARS=[
{n:'Russia and Ukraine',s:'2014, all-out since 2022',k:3,d:57817,ll:[48.4,36.5],a:['Russia',['RU'],['BY','KP','IR'],'Belarus lends its soil, North Korea has sent troops and shells, Iran drones.'],b:['Ukraine',['UA'],['GB','FR','DE','PL','US','CA','NL','NO','DK','SE','FI','LT','LV','EE','IT','ES','CZ','RO'],'European states and Canada send arms and money. The United States arms and mediates.'],y:'Moscow says it is stopping NATO from reaching its border and protecting Russian speakers. Kyiv and most states at the UN call it a war of conquest against a neighbour that chose Europe. Under it lies flat land with no natural barrier, and the ports of the Black Sea.',w:'The United States arranged short holiday truces. The Christmas one ended with both sides reporting violations and an attack on Kyiv, and another is due over New Year. No lasting deal is signed.',u:'Russo-Ukrainian war (2022–present)'},
{n:'United States, Israel and Iran',s:'28 February 2026',k:3,d:null,ll:[30.5,53],a:['US and Israel',['US','IL'],['SA','AE','KW','BH'],'Gulf states host US bases and have been hit by Iran.'],b:['Iran',['IR'],[],'Hezbollah in Lebanon, the Houthis in Yemen and militias in Iraq.'],y:'Washington and Israel say Iran was close to a nuclear bomb and arms their enemies. Iran says it was attacked in the middle of talks. The strikes killed its supreme leader, and Iran answered by choking the Strait of Hormuz.',w:'A truce in April and a memorandum in June broke down on 8 July. A US naval blockade is back, tankers are still being hit, and on 26 December Iran\'s foreign minister said no serious ceasefire talks were under way.',u:'2026 Iran war'},
{n:'Israel and Hezbollah',s:'2 March 2026',k:2,d:null,ll:[33.6,35.6],a:['Israel',['IL'],['US'],'The United States arms Israel.'],b:['Hezbollah',[],['IR'],'Iran is its main backer. The Lebanese state has banned its military activity.'],y:'Hezbollah opened fire after Iran\'s leader was killed. Israel wants it disarmed and pushed from the border. It says it will not go while Israel holds Lebanese land.',w:'Israeli troops hold a strip of the south. In late December Israel killed a senior commander and widened its strikes in the Bekaa.',u:'2026 Lebanon war'},
{n:'Gaza and the West Bank',s:'October 2023, conflict since 1948',k:2,d:null,ll:[31.45,34.6],a:['Israel',['IL'],['US'],'The United States is its chief ally.'],b:['Hamas and allies',['PS'],['IR'],'Iran has armed Hamas. Qatar, Egypt and Turkey have mediated.'],y:'Two peoples claim one small land. Hamas killed about 1,200 people in Israel on 7 October 2023, and Israel\'s war since has killed tens of thousands in Gaza and flattened most of it.',w:'A truce from October 2025 stopped the worst of it, yet strikes go on, with deaths reported again this December. Who will run Gaza is unsettled.',u:'Gaza war'},
{n:'Sudan',s:'15 April 2023',k:3,d:14790,ll:[14.2,30],a:['The army',['SD'],['EG','ER'],'Egypt and Eritrea lean to the army.'],b:['Rapid Support Forces',[],['AE'],'UN experts and others point to arms from the Emirates, which denies it. Sudan accuses Ethiopia, which says it is neutral.'],y:'Two generals who took power together fell out over who would command whom. Gold, farmland and old wounds in Darfur keep it burning.',w:'On 10 December the army chief refused any truce imposed from outside. In late December the RSF opened a new front near the Ethiopian border, and Sudan called Ethiopia an aggressor.',u:'Sudanese civil war (2023–present)'},
{n:'Yemen and Saudi Arabia',s:'2014, renewed in 2026',k:3,d:14751,ll:[15.6,45],a:['Government of Yemen and Saudi Arabia',['YE','SA'],['US','GB'],'Britain gives Saudi Arabia defensive help.'],b:['The Houthis',[],['IR'],'Armed by Iran. They hold Sanaa and the north-west.'],y:'The Houthis took the capital in 2014. They fight for rule of Yemen, and Riyadh fears an Iranian ally on its border and beside the gate of the Red Sea.',w:'The southern separatists collapsed in January. Houthi missiles now strike Saudi ports and bases, and Saudi jets strike back.',u:'Yemeni civil war (2014–present)'},
{n:'The Sahel',s:'2012',k:3,d:23959,ll:[15.5,-1],a:['The three juntas',['ML','BF','NE'],['RU'],'Russia\'s Africa Corps fights beside Mali.'],b:['Jihadists and Tuareg rebels',[],[],'JNIM, tied to al-Qaeda, a rival branch of Islamic State, and the Azawad front.'],y:'Weak states, dry land, abuses by soldiers and herders against farmers. The armies took power promising safety, sent the French away and called in Russia.',w:'A joint offensive began in April, with fuel to Bamako blockaded. Mali lost Kidal and took it back in October. JNIM holds much of the countryside. The death count covers the whole region.',u:'War in the Sahel'},
{n:'Myanmar',s:'1948, civil war since 2021',k:3,d:10594,ll:[20.8,95],a:['The army',['MM'],['CN','RU'],'Russia sells it jets. China deals with both sides but wants the army to stand.'],b:['Rebel armies',[],[],'The Arakan Army, the Kachin, the Karen and new people\'s forces loyal to the ousted government.'],y:'Soldiers threw out an elected government in 2021. Protest became war and joined older fights for self-rule in the hills that ring the central plain.',w:'Fighting is fiercest in Rakhine. In December the Arakan Army refused a call to disarm, and the army plans peace talks in February.',u:'Myanmar civil war (2021–present)'},
{n:'Eastern Congo',s:'M23 returned in 2022',k:2,d:4577,ll:[-1.7,28.6],a:['DR Congo',['CD'],['BI'],'Burundi has sent troops.'],b:['M23 and its alliance',[],['RW'],'UN experts say Rwanda commands and arms M23. Rwanda denies it. Ex-president Kabila now leads the wider alliance.'],y:'The wounds of the 1994 genocide crossed the border, and the hills hold coltan, tin and gold.',w:'Peace deals signed in Washington in 2025 have not stopped the fighting. A one-month pause was proposed in December, and each side blames the other.',u:'M23 campaign (2022–present)'},
{n:'Ethiopia, Tigray and Eritrea',s:'September 2026',k:2,d:7417,ll:[14,38.6],a:['Ethiopia',['ET'],['AE'],'The Emirates has been a close partner.'],b:['Tigrayan forces',['ER'],['SD','EG'],'Ethiopia says Eritrea leads them, with Egypt behind. Eritrea denies stepping in.'],y:'The 2022 peace in Tigray never fully held. Ethiopia has 130 million people and no coast, and Eritrea fears it wants the port of Assab.',w:'Ethiopia and Eritrea cut ties in October. Both have massed troops near Badme, and some analysts already call it a border war.',u:'2026 Ethiopian offensive'},
{n:'Pakistan and Afghanistan',s:'February 2026',k:2,d:null,ll:[32.8,69.6],a:['Pakistan',['PK'],[],'Its new pact partners have not joined in.'],b:['The Taliban government',['AF'],[],'Pakistan says it shelters the Pakistani Taliban. Kabul denies it.'],y:'Pakistan blames attacks at home on fighters based across the Durand Line, a border drawn by the British in 1893 that Kabul has never accepted.',w:'After an attack on a mine in Balochistan, the two traded air strikes on 7 and 8 December and again on 23 December.',u:'2026 Afghanistan–Pakistan war'},
{n:'Somalia',s:'1991, al-Shabaab since 2006',k:2,d:7699,ll:[2.6,45],a:['The government',['SO'],['TR','US','KE','ET','UG','EG'],'An African Union force, with US strikes and Turkish drones.'],b:['Al-Shabaab and Islamic State',[],[],'Al-Shabaab is tied to al-Qaeda and taxes much of the south.'],y:'The state collapsed in 1991. Clans, foreign armies and an organised Islamist movement have filled the gap since.',w:'Al-Shabaab still rules wide areas, and the capital and the regions quarrel over elections.',u:'Somali Civil War (2009–present)'},
{n:'Nigeria',s:'2009',k:2,d:3670,ll:[11.5,9.5],a:['Nigeria',['NG'],['US','GB'],'Training, arms and intelligence.'],b:['Jihadists and bandits',[],[],'Boko Haram, its rival tied to Islamic State, and kidnapping gangs in the north-west.'],y:'Poverty, a shrinking Lake Chad and fights over land between herders and farmers feed several wars at once.',w:'Violence has spread west and south from the old centre in Borno.',u:'Boko Haram insurgency'},
{n:'Syria after Assad',s:'2011',k:1,d:1909,ll:[34.8,38.4],a:['The new government',['SY'],['TR','SA','US'],'Turkey is its closest backer.'],b:['Islamic State and holdouts',[],[],'Israel strikes on its own account and holds a zone in the south.'],y:'Assad fell in December 2024 after 13 years of war. The new rulers must win over Kurds, Druze and Alawites who fear them.',w:'Far calmer than before, with bursts of revenge killing and Israeli air raids.',u:'Syrian civil war'},
{n:'Mexico and the cartels',s:'2006',k:2,d:7155,ll:[24.5,-104],a:['The state',['MX'],['US'],'Washington lists cartels as terrorists and presses for more force.'],b:['The cartels',[],[],'Jalisco New Generation and the split Sinaloa cartel lead.'],y:'Drugs go north and guns come south across the busiest border on Earth.',w:'Gangs fight each other as much as the army.',u:'Mexican drug war'},
{n:'Haiti',s:'2020s',k:2,d:3698,ll:[18.7,-72.3],a:['Police and a UN-backed force',['HT'],['US','KE'],'Kenya led the first mission.'],b:['Gang coalition',[],[],'Viv Ansanm unites most gangs of the capital.'],y:'The president was murdered in 2021 and the state emptied out. Gangs, long used by politicians, took the roads and the port.',w:'Gangs hold most of Port-au-Prince.',u:'Haitian crisis (2018–present)'},
{n:'Colombia',s:'1964',k:2,d:2022,ll:[4,-74],a:['Colombia',['CO'],['US'],'A long partner in arms and training.'],b:['Guerrillas and gangs',[],[],'The ELN, FARC breakaways and the Gulf Clan.'],y:'It began over land. The 2016 peace took the largest rebel army out, and others moved in on its coca and gold.',w:'Talks have stalled, and fighting follows the border with Venezuela and the Pacific coast.',u:'Colombian conflict'},
{n:'Ecuador',s:'2024',k:2,d:3603,ll:[-2.1,-79.6],a:['Ecuador',['EC'],['US'],'Works with US forces.'],b:['Drug gangs',[],[],'Los Lobos, Los Choneros and others.'],y:'Its ports sit between the two largest makers of cocaine and use the dollar.',w:'The president has declared an internal war, with troops on the streets.',u:'Ecuadorian conflict (2024–present)'},
{n:'Cameroon',s:'2017',k:1,d:1887,ll:[6,10],a:['Cameroon',['CM'],['FR'],'France is an old partner.'],b:['Ambazonia fighters',[],[],'English-speaking separatists. In the far north the enemy is Boko Haram.'],y:'Two colonies, one French and one British, became one state, and English speakers say they were swallowed.',w:'Neither side can win, and schools have been shut for years at a time.',u:'Anglophone Crisis'},
{n:'Northern Mozambique',s:'2017',k:1,d:673,ll:[-12,40],a:['Mozambique',['MZ'],['RW','TZ'],'Rwandan troops guard the gas zone.'],b:['Islamic State fighters',[],[],'Known locally as al-Shabaab, but separate from the Somali group.'],y:'One of the poorest provinces sits beside one of the largest gas finds, and few there see the money.',w:'Raids go on while the gas project restarts.',u:'Insurgency in Cabo Delgado'},
{n:'India and Pakistan',s:'1947',k:0,d:295,ll:[34.2,74.5],a:['India',['IN'],['RU','FR','IL'],'Its main arms suppliers.'],b:['Pakistan',['PK'],['CN','TR','SA'],'China arms it. Turkey and Saudi Arabia signed a defence pact with it in 2026.'],y:'Both claim all of Kashmir. After 26 people were murdered at Pahalgam in April 2025, India struck Pakistan and the two fought for four days.',w:'No talks, no trade, and India has kept the Indus water treaty on hold. The guns are mostly quiet.',u:'India–Pakistan relations'},
{n:'Thailand and Cambodia',s:'2025',k:0,d:null,ll:[14.3,103.6],a:['Thailand',['TH'],['US'],'A US treaty ally.'],b:['Cambodia',['KH'],['CN'],'China is its main patron, and mediated.'],y:'French maps of 1907 left temples on a ridge that both claim. Nationalism at home did the rest.',w:'A ceasefire of 27 December 2025 has held for a year, but Thai troops stay in contested areas and thousands of Cambodians cannot go home.',u:'2025 Cambodian–Thai border crisis'}];
/* n place, p claimants, ll, h heat 3 to 1, o who holds it, y why it is disputed, w where it stands */
const DISP=[
['Crimea and eastern Ukraine',['UA','RU'],[46.8,36],3,'Russia holds Crimea and most of the Donbas.','Russia annexed Crimea in 2014 and claimed four more regions in 2022. Most of the UN rejects it.','At war.'],
['Kashmir',['IN','PK','CN'],[34.5,76],3,'India holds the valley, Jammu and Ladakh. Pakistan holds Azad Kashmir and Gilgit-Baltistan. China holds Aksai Chin.','In 1947 its Hindu ruler joined India while most of his people were Muslim. India and Pakistan each claim all of it.','A tense line of control. The Indus water treaty is on hold.'],
['The India and China line',['IN','CN'],[28.2,94],2,'India runs Arunachal Pradesh. China holds Aksai Chin.','Britain drew the McMahon Line in 1914, and China never accepted it. They fought in 1962 and brawled to the death in 2020.','Troops have pulled back from some points, and patrol deals hold.'],
['Taiwan',['TW','CN'],[23.8,121],3,'Taiwan governs itself.','The losers of China\'s civil war withdrew there in 1949. Beijing says it is a province. Most people there want to keep things as they are.','Chinese ships and jets circle it often.'],
['South China Sea',['CN','PH','VN','MY','BN','TW'],[12,114.5],3,'China holds built-up reefs in the Spratlys and all the Paracels. Vietnam, the Philippines, Malaysia and Taiwan hold others.','China\'s nine-dash line takes in most of the sea. A tribunal rejected it in 2016. A third of world shipping, fish and gas are at stake.','Water cannon and rammings, most often at Scarborough and Second Thomas shoals.'],
['Senkaku or Diaoyu Islands',['JP','CN','TW'],[25.8,123.5],2,'Japan.','Five empty islets with fishing grounds and perhaps gas, taken by Japan in 1895.','Chinese coast guard ships visit most days.'],
['Dokdo or Takeshima',['KR','JP'],[37.24,131.87],1,'South Korea, with a police post.','Seoul sees Japan\'s claim as a leftover of colonial rule.','Words, not weapons.'],
['Southern Kurils',['JP','RU'],[44.5,146.5],2,'Russia.','Soviet troops took four islands in the last days of the Second World War. The two never signed a peace treaty.','Talks ended in 2022.'],
['Korea',['KR','KP'],[38.2,127.3],2,'Split along the 1953 ceasefire line.','A war that ended without a peace. Each once claimed the whole peninsula, and the North now calls the South a foreign enemy.','The most heavily armed border on Earth.'],
['The West Bank, Gaza and East Jerusalem',['PS','IL'],[31.9,35.2],3,'Israel controls most of the West Bank and East Jerusalem. The Palestinian Authority runs the main towns.','Israel took them in 1967. Most states call them occupied and see them as a Palestinian state. Settlements keep growing.','No talks on a final deal.'],
['Golan Heights',['SY','IL'],[33,35.8],2,'Israel, which also took a buffer strip in December 2024.','High ground over both countries and a source of water. Israel annexed it in 1981, and only the United States agreed.','Talks between the two have started and stalled.'],
['Southern Lebanon',['LB','IL'],[33.2,35.4],3,'Israeli troops hold a strip north of the border.','Israel says it is a shield against Hezbollah.','Fighting.'],
['Western Sahara',['MA','EH','DZ'],[25,-13],2,'Morocco holds about four fifths.','Spain left in 1975 without a vote. The Polisario Front, hosted by Algeria, wants independence.','In 2025 the Security Council backed talks on Morocco\'s autonomy plan.'],
['Northern Cyprus',['CY','TR'],[35.25,33.4],2,'A Turkish Cypriot state that only Turkey recognises.','Turkey landed in 1974 after a coup that aimed to join Cyprus to Greece.','A UN buffer zone splits the capital.'],
['Aegean islands and airspace',['GR','TR'],[37.8,26.5],1,'Greece holds the islands.','They dispute sea borders, airspace, and whether islands near Turkey may be armed.','Calmer since 2023.'],
['Kosovo',['XK','RS'],[42.6,20.9],2,'Kosovo governs itself.','It declared independence in 2008, nine years after NATO bombed Serbian forces out. Serbia, Russia, China and five EU states do not accept it.','NATO troops still patrol the Serb north.'],
['Abkhazia and South Ossetia',['GE','RU'],[42.6,42.3],2,'Local governments backed by Russian bases.','Wars in the 1990s and in 2008. Russia recognises them, and most states call it occupation.','Frozen.'],
['Transnistria',['MD','RU'],[47,29.4],1,'A pro-Russian local government with some Russian troops.','It broke away in 1992 as the Soviet Union fell.','Cut off since Ukraine closed its side.'],
['Armenia and Azerbaijan',['AM','AZ'],[39.6,46.4],1,'Azerbaijan retook all of Karabakh in 2023.','Karabakh had an Armenian majority inside Azerbaijan. Over 100,000 Armenians fled.','A peace treaty is initialled but not signed. Baku wants Armenia to change its constitution first.'],
['Essequibo',['GY','VE'],[5.5,-59.5],2,'Guyana.','Venezuela rejects a ruling of 1899. The region is two thirds of Guyana, and large oil fields lie off its coast.','The World Court heard the case in May 2026, and a ruling is expected early in 2027.'],
['Falklands or Malvinas',['GB','AR','FK'],[-51.7,-59],1,'Britain.','Argentina says they came with independence from Spain. Britain points to the islanders, who voted 99.8 percent to stay.','They fought in 1982. Quiet since.'],
['Belize and Guatemala',['BZ','GT'],[16.9,-89.1],1,'Belize.','Guatemala claims about half of Belize from a treaty of 1859.','Both peoples voted to let the World Court decide.'],
['Access to the sea for Bolivia',['BO','CL'],[-21.5,-69],1,'Chile.','Bolivia lost its coast in the war of 1879 to 1884.','The World Court ruled in 2018 that Chile need not negotiate.'],
['Guantánamo Bay',['CU','US'],[19.9,-75.1],1,'The United States.','Leased in 1903 with no end date. Cuba calls it illegal and does not cash the rent.','Unchanged.'],
['Greenland',['DK','US','GL'],[72,-41],1,'Self-governing within Denmark.','Not a legal claim but a demand: the US president wants it for defence, sea lanes and minerals.','Greenland and Denmark say it is not for sale.'],
['Ethiopia and Sudan, al-Fashaga',['SD','ET'],[14,36.3],3,'Sudan retook most of it in 2020.','Rich farmland that Ethiopians farmed under a loose deal.','Pulled into Sudan\'s war in December 2026.'],
['Badme and Assab',['ER','ET'],[14.7,37.8],3,'Eritrean troops are back at Badme. Assab is Eritrean.','A border war from 1998 to 2000 killed tens of thousands. Ethiopia lost its coast in 1993 and wants a way to the sea.','Both armies are massed.'],
['Somaliland',['SO','ER','DJ'].slice(0,1),[9.6,45],2,'Somaliland governs itself.','A former British colony that left Somalia in 1991. Israel recognised it in December 2025, the first UN member to do so.','Somalia, Egypt and Turkey object.'],
['Abyei',['SD','SS'],[9.6,28.4],2,'UN peacekeepers and local militias.','Oil and grazing land. A vote planned for 2011 was never held.','Unsettled.'],
['Halaib Triangle',['EG','SD'],[22.4,35.8],1,'Egypt.','Britain drew two different lines, in 1899 and 1902.','Quiet.'],
['Ilemi Triangle',['KE','SS','ET'],[5,35.4],1,'Kenya.','Vague colonial lines through grazing land.','Cattle raids.'],
['Bakassi and Lake Chad',['CM','NG'],[4.7,8.6],1,'Cameroon.','The World Court gave Bakassi to Cameroon in 2002, and Nigeria left in 2008.','Mostly settled.'],
['Eastern Congo',['CD','RW'],[-2,28.8],3,'M23, backed by Rwanda, holds Goma and Bukavu.','Rwanda says it is guarding against the heirs of the genocide. Congo says it wants the minerals.','Fighting.'],
['Preah Vihear and the temples',['KH','TH'],[14.4,104.7],3,'The World Court gave the main temple to Cambodia in 1962. Thai troops hold others.','French maps against the line of the ridge.','A ceasefire since December 2025.'],
['The Durand Line',['AF','PK'],[33.8,70.8],3,'Pakistan treats it as the border.','Drawn in 1893 through the middle of the Pashtun people. No Afghan government has accepted it.','Air strikes in December 2026.'],
['Abu Musa and the Tunbs',['AE','IR'],[25.9,55],2,'Iran, since 1971.','Small islands that watch over the Strait of Hormuz.','Sharper since the war.'],
['Fergana Valley',['KG','TJ','UZ'],[40.3,71],1,'Now divided by treaty.','Stalin\'s borders left pockets of one state inside another.','A deal in 2025 settled the last line after deadly clashes in 2022.'],
['Kalapani and Lipulekh',['NP','IN'],[30.2,80.9],1,'India.','Both read an 1816 treaty on the source of a river in their own way.','Nepal put the area on its map in 2020.'],
['Doklam',['BT','CN'],[27.3,88.95],1,'Bhutan and China both claim it.','It looks down on the narrow corridor that ties India to its north-east.','India and China faced off there in 2017.'],
['Sabah',['MY','PH'],[5.4,117],1,'Malaysia.','The heirs of the Sultan of Sulu say it was leased, not sold.','Dormant.'],
['Gibraltar',['GB','ES'],[36.14,-5.35],1,'Britain, since 1713.','Spain wants the Rock back. Its people want to stay British.','A deal with the EU aims to open the land border.'],
['Ceuta and Melilla',['ES','MA'],[35.6,-4.2],1,'Spain.','Two Spanish towns on the African coast, claimed by Morocco.','Quiet, apart from migrants at the fences.'],
['Hans Island',['CA','DK'],[80.8,-66.5],0,'Split in half.','For decades each side left a flag and a bottle, whisky or schnapps.','Settled in 2022. Canada and Denmark now share a land border.'],
['Antarctica',['AR','CL','GB','NO','AU','NZ','FR'],[-75,-60],1,'No one.','Seven countries claim slices, and three overlap.','All claims are frozen by the treaty of 1959.'],
['The Arctic seabed',['RU','CA','DK','NO','US'],[88,-150],1,'No one yet.','Russia, Canada and Denmark each say an undersea ridge is part of their own continent.','A UN body is studying the claims.']];
/* pacts where members promise to defend each other, or work as one in defence */
const PACT=[['NATO','NATO','AL BE BG CA HR CZ DK EE FI FR DE GR HU IS IT LV LT LU ME NL MK NO PL PT RO SK SI ES SE TR GB US','32 states. An attack on one is an attack on all. Founded in 1949 against the Soviet Union.'],['EU','European Union','AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE','27 states with a clause of mutual aid. Not an army.'],['Mecca','Mecca Defence Alliance','SA TR PK','Signed on 7 August 2026. An attack on one is an attack on all. Turkey is in NATO too.'],['CSTO','CSTO','RU BY KZ KG TJ','Russia\'s own pact. Armenia has frozen its part.'],['GCC','Gulf Cooperation Council','SA AE QA KW BH OM','Six monarchies with a joint defence deal, and quarrels of their own.'],['Sahel','Alliance of Sahel States','ML BF NE','Three juntas that left ECOWAS in January 2025.'],['ECOWAS','ECOWAS','BJ CV CI GM GH GN GW LR NG SN SL TG','West African states that can send troops to restore order.'],['AUKUS','AUKUS and ANZUS','AU US GB NZ','Nuclear-powered submarines for Australia, and a Pacific pact from 1951.'],['FPDA','Five Power Arrangements','GB AU NZ MY SG','A promise to consult if Malaysia or Singapore is attacked.'],['SADC','Southern African pact','BW SZ LS MU MZ NA ZA ZM ZW','A mutual defence pact in force since 2008.']];
/* friends outside the big pacts: a, b, why */
const FRI=`US JP Defence treaty, with 50,000 US troops
US KR Defence treaty since 1953
US PH Defence treaty since 1951
US TH Treaty ally since 1954
US IL Closest ally in the region
US TW Sells it arms, without a formal promise
US SA Bases, arms and oil
US QA Largest US base in the region
US KW Hosts US troops
US BH Hosts the US Fifth Fleet
US AE Hosts US forces
US JO Hosts US forces
US EG Large yearly military aid
US MA Oldest treaty partner
US IN Partner in the Quad
US AR Close to President Milei
US UA Arms and mediation
CN KP Defence treaty since 1961
CN RU Close partners against US power
CN PK Arms, roads and a port
CN KH Main patron
CN MM Trade and arms
CN IR Buys its oil
CN RS Investment and arms
RU KP Defence treaty of 2024
RU IR Partnership treaty of 2025
RU IN Decades of arms sales
RU RS Old friend
RU ML Africa Corps
RU BF Security partner
RU NE Security partner
RU CF Guards its president
RU DZ Main arms supplier
RU MM Sells it jets
RU CU Old ally
RU NI Security partner
GB UA Hundred-year partnership
FR UA Arms and training
DE UA Largest European donor
PL UA Main supply route
FR GR Defence pact of 2021
FR AM Sells it arms
FR AE Has a base there
FR IN Jets and submarines
GR CY Shared culture and defence
GR IL Energy and drills
TR AZ Two states, one nation, with a pact of 2021
TR QA Has troops there
TR SO Trains its army
TR LY Backs the Tripoli government
TR SY Closest backer of the new government
TR UA Sells it drones, and mediates
IN IL Arms and technology
IN AM Sells it arms
IN JP Partner in the Quad
IN AU Partner in the Quad
IN BT Guards its security
JP AU Troops may train on each other's soil
JP PH Troops may train on each other's soil
JP GB Building a fighter jet together
AE IL Ties since 2020
BH IL Ties since 2020
MA IL Ties since 2020
AE ET Money and drones
EG SD Backs the army
EG ER Shared worry about Ethiopia
EG SO Sent troops and arms
EG SA Close partner
SA YE Backs the recognised government
SA JO Close partner
SA SY Backs the new government
DZ TN Security pact
BI CD Has troops there
RW MZ Has troops there
VN LA Old comrades
BR GY Supports its borders
CU NI Old allies`.split("\n").map(l=>[l.slice(0,2),l.slice(3,5),l.slice(6)]);
/* rivals: a, b, 3 fighting 2 hostile 1 strained, why */
const RIV=`RU UA 3 At war
RU GE 2 Occupies two regions
RU MD 2 Troops in Transnistria
RU GB 2 Arms Ukraine, spy cases
RU PL 2 Arms Ukraine, drones and sabotage
RU LT 2 Fears of attack
RU LV 2 Fears of attack
RU EE 2 Fears of attack
RU FI 2 Joined NATO in 2023
RU DE 1 Arms Ukraine
RU FR 1 Arms Ukraine
RU SE 1 Joined NATO in 2024
RU NO 1 Arctic border
RU RO 1 Drones over its border
RU JP 1 The Kuril Islands
RU US 1 Rivals who also bargain
BY PL 2 Migrants pushed over the border
BY LT 2 Border closures
BY UA 2 Let Russia attack from its soil
IR US 3 At war since February 2026
IR IL 3 At war since February 2026
IR SA 3 Missiles and proxies
IR AE 3 Attacks, and three islands
IR KW 3 Struck bases there
IR BH 3 Struck bases there
IL PS 3 Occupation and war
IL LB 3 War with Hezbollah
IL SY 2 Golan and air raids
IL YE 2 War with the Houthis
IL TR 2 Gaza and Syria
IL IQ 1 Militias
IL DZ 1 No recognition
SD ET 3 Accused of letting the RSF attack
SD AE 2 Accused of arming the RSF
ET ER 3 Troops massed, ties cut
ET EG 2 The Nile dam
ET SO 1 Port deal with Somaliland
SA AE 1 Fell out over southern Yemen
PK IN 2 Kashmir, militants and water
PK AF 3 Air strikes across the border
CN TW 2 Claims it
CN JP 2 Islands, and Taiwan
CN PH 2 Clashes at sea
CN IN 1 A disputed border
CN VN 1 Islands in the sea
CN US 1 Trade, chips and Taiwan
CN AU 1 Pacific influence
KP KR 2 No peace since 1953
KP JP 2 Missiles overhead
KP US 2 Nuclear arms
TH KH 3 A fragile truce
CD RW 3 Backs M23, says the UN
BI RW 2 Closed border
UG RW 1 Rival interests in Congo
DZ MA 2 Western Sahara, ties cut in 2021
DZ ML 2 A drone shot down in 2025
DZ FR 1 Western Sahara and memory
ML FR 1 Troops told to leave
BF FR 1 Troops told to leave
NE FR 1 Troops told to leave
NE BJ 1 A closed border
BF CI 1 Accusations of plots
VE GY 2 Claims two thirds of it
CU US 2 Blockade and pressure
US CA 1 Tariffs and talk of a 51st state
US DK 1 Greenland
US CO 1 Drugs and tariffs
RS XK 2 Does not accept its independence
TR GR 1 Aegean
TR CY 2 Troops in the north
AM AZ 2 Treaty not signed yet
BO CL 1 A lost coast
GB AR 1 The Falklands
NI CR 1 River border and exiles
BZ GT 1 A land claim
BD MM 1 A million Rohingya refugees
BD IN 1 Cooler since 2024
SO KE 1 Sea border settled in court
SS SD 2 Abyei and militias
CM NG 1 Old border case
EG IL 1 A cold peace
JO SY 1 Drug smuggling`.split('\n').map(l=>[l.slice(0,2),l.slice(3,5),+l[6],l.slice(8)]);
/* how land shapes power: country, lat lng, zoom, headline, what it gives, what it denies, what leaders do about it */
const LAND=[
['RU',[56,45],1.5,'A plain with no wall','Depth. Napoleon and Hitler both ran out of road, food and warmth before they reached the end of it.','The flat land from Poland to Moscow has almost no natural barrier, and most ports freeze or lead through straits that others hold.','Every ruler, tsar or not, has tried to push the edge outward and to keep Crimea, the warm-water port.'],
['CN',[36,100],1.5,'A giant behind its own walls','Deserts, jungle and the Himalayas guard three sides. Holding Tibet means holding the high ground and the springs of great rivers.','The coast is hemmed in by a chain of islands from Japan to the Philippines, most of them friends of Washington.','It builds a navy, reefs with runways, and roads and pipelines to other seas.'],
['US',[39,-97],1.5,'The luckiest map','Two oceans as moats, weak or friendly neighbours, and a river system that joins the best farmland to the sea.','Little. Distance is its one problem: to shape Asia or Europe it must cross water.','It keeps bases and fleets far from home so that fights stay far from home.'],
['IN',[24,79],2,'A subcontinent with a locked door','The Himalayas to the north and sea on two sides made one world of it.','The door in the north-west let invaders in, and Pakistan now stands there. In the north-east a strip about 22 kilometres wide ties eight states to the rest.','It watches the passes, courts friends in the Indian Ocean, and cares about each glacier.'],
['PK',[30.5,70],2.6,'One river, one lifeline','The Indus valley feeds nearly everyone.','The river rises in land that India controls, the country is narrow, and the hills in the west obey few governments.','Water is treated as a matter of war, and a friendly Kabul has long been an aim.'],
['GB',[54,-3],3,'The advantage of a ditch','No invader has landed in force since 1066. The sea was also the road to an empire.','It cannot fully leave Europe or fully join it.','It bets on a navy and on Washington, and watches the gap from Greenland to Scotland.'],
['DE',[51,10],3,'Too big for its bed','Rivers, coal and a place in the middle made it rich.','The middle has no walls: France on one side, the open plain on the other.','After two wars it chose to tie itself to its neighbours rather than fear them.'],
['FR',[46.6,2.4],3,'Almost a natural fortress','Seas, the Alps and the Pyrenees guard most sides, with fine farmland inside.','One gap, the flat north-east, through which armies came in 1870, 1914 and 1940.','It built Europe round a friendship with Germany and kept its own bomb.'],
['IR',[32.5,53.5],2.2,'A castle of mountains','The Zagros and Alborz ring it like walls. Few have ever taken it by land.','Much of the inside is salt desert, and its oil sits at the edge, by the Gulf.','It fights through friends abroad, and holds the narrow door of Hormuz.'],
['TR',[39,35],2.6,'The hinge','It holds the Bosphorus, the only way out of the Black Sea, and stands on both Europe and Asia.','Hard neighbours on almost every side.','It plays all sides, in NATO and in the Mecca pact, and will not be taken for granted by either.'],
['SA',[24,45],2.2,'Sand, oil and two holy cities','A quarter of the oil that is easy to reach, and the care of Mecca and Medina.','No river at all. The oil fields lie in one corner and the ships must pass Hormuz or Bab el-Mandeb.','It buys protection, pipes oil to the Red Sea, and tries to build a life after oil.'],
['IL',[31.4,35],4.5,'No room to lose','Hills over the coast, and a sea at its back.','At its old waist it was about 15 kilometres wide, so no war can be lost.','It strikes early and holds high ground: the Golan and the West Bank ridge. That is also why peace is hard.'],
['EG',[27,31],2.6,'The gift of one river','The Nile valley is a green ribbon with desert as a wall on either side, and the Suez Canal pays rent.','Nearly all its water comes from outside, most of it from Ethiopia.','A dam upstream is a question of life, and Cairo looks for friends round Ethiopia.'],
['ET',[9,39.5],2.4,'The water tower without a coast','Cool highlands that were hard to conquer, and the source of the Blue Nile.','More people than any other state without a sea. Nearly all its trade goes through tiny Djibouti.','It has built the dam, and it wants a port.'],
['CD',[-3,23.5],1.9,'Too big to rule','The Congo river could light half of Africa, and the ground holds cobalt, copper and gold.','Rapids cut the river off from the sea, forest cuts town from town, and nine borders leak.','The capital sits at the far western edge, more than 1,500 kilometres from the wars of the east.'],
['ML',[17,-3],2.1,'The shore of the sand','Sahel means shore. For centuries salt and gold crossed here and made cities rich.','Straight colonial lines tie desert nomads and river farmers into one state, and the rain moves.','No army can hold a border of sand, so rulers borrow soldiers from abroad.'],
['ZA',[-29,25],2.3,'The corner that watches two oceans','High, cool, malaria-free land, gold, and the sea road round the Cape.','Far from every rich market.','Ships come back round the Cape each time Suez or the Red Sea turns dangerous.'],
['BR',[-12,-53],1.5,'Half a continent, turned to the coast','More farmland and fresh water than almost any other land.','An escarpment behind the coast made roads and ports costly, and the Amazon soil is poor for crops.','It moved its capital inland in 1960 to pull the country after it.'],
['MX',[23.5,-102],2.2,'So close to the United States','The richest market on Earth next door.','Mountains and desert that even the state finds hard to hold, and a border that sends guns south.','It builds for its neighbour and argues with it at the same time.'],
['JP',[37,138],2.6,'An island that must trade','Sea all round. The Mongols failed twice.','Three quarters mountain, with almost no oil, gas or iron.','It once took an empire to get them. Now it keeps sea lanes open with US help, and is arming again.'],
['KR',[37.5,127.5],3.6,'The peninsula in between','A land bridge between China and Japan, and used as one.','No river or ridge along the line drawn in 1945. Half the people of the South live within range of the North\'s guns.','A US army stands in the way, and nobody dares to pull the thread.'],
['AU',[-25,134],1.5,'Far, dry and exposed','An ocean on every side, and iron, coal and lithium inside.','Most of it cannot feed people, and its trade passes through straits it does not own.','It stays close to the strongest navy, first Britain, then the United States.'],
['GR',[38.8,24],3.6,'Mountains in the sea','Thousands of islands that watch the eastern Mediterranean.','Little good soil, and a larger neighbour within sight of its shores.','It spends more on arms than most of Europe and looks for friends in Paris, Nicosia and Jerusalem.'],
['GL',[74,-42],1.7,'The new northern road','Under melting ice: sea lanes, rare earths and the shortest missile path between Russia and America.','Dark, frozen, with 56,500 people and few harbours.','Russia has the most icebreakers, China calls itself a near-Arctic state, and Washington wants the island.']];
/* narrow places that the world depends on */
const GATE=[['Strait of Hormuz',[26.6,56.4],'Before the war, about a fifth of the world\'s oil. Iran holds the north shore.'],['Strait of Malacca',[2.5,101.5],'The short way from India to China. Under 3 kilometres wide at its tightest.'],['Suez Canal',[30.5,32.4],'Saves ships the whole trip round Africa.'],['Bab el-Mandeb',[12.6,43.3],'The gate of the Red Sea. The Houthis can reach it.'],['Panama Canal',[9.1,-79.7],'Runs on fresh water, so drought slows it.'],['Bosphorus',[41.1,29.1],'The only way out of the Black Sea. Turkey decides on warships.'],['Taiwan Strait',[24.5,119.5],'The factories of the best chips stand beside it.'],['Strait of Gibraltar',[35.95,-5.5],'The door of the Mediterranean, 13 kilometres wide.'],['Danish Straits',[55.6,11],'Russia\'s Baltic way out, now lined by NATO.'],['Greenland to Scotland gap',[63,-20],'Where NATO listens for Russian submarines.'],['Cape of Good Hope',[-35,18.5],'The long way round when the Red Sea is not safe.'],['Bering Strait',[65.8,-169],'Russia and the United States are 85 kilometres apart here.']];
