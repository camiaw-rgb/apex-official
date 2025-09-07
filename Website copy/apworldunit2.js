const questions = [
{
  question: `<p>Which of the following best describes the relationship between trade in the Indian Ocean and technology?</p>`,
  choices: [
    "New agricultural techniques drove the need for technological innovation due to shortages in food along the Indian coastline.",
    "New agricultural techniques were introduced but hindered technological innovation due to the spread of invasive diseases.",
    "Technological innovations expanded trade, while the exchange of ideas increased technological innovation."
  ],
  correctAnswer: 2,
  hint: "Think about how new tools like the compass and lateen sail affected trade, and what cultural contact often brings.",
  explanation: `<p>The correct answer is: <strong>Technological innovations expanded trade, while the exchange of ideas increased technological innovation.</strong><br><br>
Trade in the Indian Ocean was shaped by the introduction of navigational tools (like the compass and astrolabe), ship improvements (like the dhow and lateen sail), and shared knowledge. These innovations made long-distance trade more efficient. In return, the intercultural interactions that trade enabled led to the spread of more ideas — including technological ones — across Afro-Eurasia. This mutual reinforcement of trade and technology was key to the Indian Ocean network's growth.</p>`
},
{
  question: `<p>Mongol society and culture were remarkably open, accommodating diversity as a way to build strength. Which of the following is the best example of an effect of this process?</p>`,
  choices: [
    "Merchants attained a higher social class under the Mongols.",
    "Foreign scholars and physicians attained positions of power in the Mongol court.",
    "The Arabic number system was adopted throughout many European cities.",
"Chinese bureucrats were replaced because they resisted Mongol leadership."
  ],
  correctAnswer: 1,
  hint: "Think about how the Mongols used experts from conquered regions to build state strength.",
  explanation: `<p>The correct answer is: <strong>Foreign scholars and physicians attained positions of power in the Mongol court.</strong><br><br>
The Mongols were highly pragmatic rulers who valued talent and knowledge from across their vast empire. They brought in administrators, engineers, doctors, and scholars from conquered peoples — including Persians, Chinese, and Arabs — and elevated them to positions of influence. This inclusiveness was a key strength that helped the Mongol Empire govern diverse regions efficiently. While merchants did gain higher status, and Arabic numerals did spread (especially via Islamic scholars), those developments are less direct examples of Mongol policy than the appointment of foreign experts at court.</p>`
},
{
  question: `<p><strong>Use the excerpt below to answer the question that follows:</strong><br><br>
<i>"When we arrived at the foreign countries, barbarian kings who resisted transformation and were not respectful we captured alive, and bandit soldiers who looted and plundered recklessly we exterminated. Because of this, the sea routes became pure and peaceful and the foreign peoples could rely upon them and pursue their occupations in safety. All of this was due to the aid of the goddess."</i><br>
– Zheng He, inscribed on a granite tablet, Liujia Port, China<br><br>
Which of the following best describes the broad historical context for the development described above?</p>`,
  choices: [
    "The growth of trade in the Indian Ocean was largely due to the Ming Dynasty’s conquests along coastal trade routes and their exercise of military force to regulate them.",
    "The relatively harmonious nature of trade in the Indian Ocean allowed for robust transfers of culture and technology.",
    "The growth of trade in the Indian Ocean led to the death of large portions of indigenous peoples due to the spread of disease.",
"The relatively harmonious nature of trade in the Indian Ocean led to an industrial boom in China, fueled by resources acquired along trade routes."
  ],
  correctAnswer: 1,
  hint: "Consider how Indian Ocean trade operated overall — was there a single empire dominating it?",
  explanation: `<p><strong>Correct Answer:</strong> <strong>The relatively harmonious nature of trade in the Indian Ocean allowed for robust transfers of culture and technology.</strong><br><br>
While Zheng He's voyages did use shows of force, the broader context of the Indian Ocean trade network during this period (1200–1450) was one of relative peace and cooperation. No single power fully controlled the entire network. Instead, Muslim, Hindu, and later Chinese traders interacted in port cities like Calicut, Malacca, and Mogadishu.<br><br>
The Ming Dynasty's goals with Zheng He were diplomatic and tribute-based, not imperial conquest. His inscriptions might highlight military strength, but the larger picture was a peaceful and cosmopolitan trade system that enabled widespread cultural diffusion — including religion, technology, and commercial practices.</p>`
},
{
  question: `<p><strong>Use the excerpt below to answer the question that follows:</strong><br><br>
<i>"The emperor’s mint is in this city of Khanbaliq; and it is set up in such a way that you might well say he has mastered the art of alchemy, as I will now prove to you...he has money made for him in the following way. He has the bark stripped from the mulberry trees whose leaves are eaten by silkworms. Then the thin layer [that is] between bark and the wood of the tree is removed. After being ground and pounded, it is pressed into sheets like those of cotton paper, which are completely black. And when these sheets are ready, they are cut up into pieces of different sizes, rectangular in shape and of greater length than breadth...All these sheets of paper are stamped with the emperor’s seal."</i><br>
—Marco Polo, <i>Travels</i>, describing the creation of paper money in Yuan China, c. 1300 CE<br><br>
What is the best example of how developments like the one described in the excerpt directly impacted trade along the Silk Roads between 1200 and 1450 CE?</p>`,
  choices: [
    "Merchants resisted using new types of currency.",
    "City economies grew with larger markets.",
    "Traders could carry more goods.",
    "Travelers exchanged ideas across long distances."
  ],
  correctAnswer: 2,
  hint: "Think about how replacing metal coins with paper might help merchants traveling long distances.",
  explanation: `<p><strong>Correct Answer:</strong> <strong>Traders could carry more goods.</strong><br><br>
Paper money was a major innovation under the Yuan Dynasty. It replaced heavy metal coins, making it much easier for merchants and caravans to travel long distances across the Silk Roads without the burden of transporting large quantities of gold or silver. This innovation made trade more efficient and expanded commercial networks. While merchants adapted to new currencies and city economies did grow, the direct logistical impact on trade was the light, portable nature of paper money.</p>`
},
{
  question: `<p><strong>Use the excerpt below to answer the question that follows:</strong><br><br>
<i>"The emperor’s mint is in this city of Khanbaliq; and it is set up in such a way that you might well say he has mastered the art of alchemy, as I will now prove to you...he has money made for him in the following way. He has the bark stripped from the mulberry trees whose leaves are eaten by silkworms. Then the thin layer [that is] between bark and the wood of the tree is removed. After being ground and pounded, it is pressed into sheets like those of cotton paper, which are completely black. And when these sheets are ready, they are cut up into pieces of different sizes, rectangular in shape and of greater length than breadth...All these sheets of paper are stamped with the emperor’s seal."</i><br>
—Marco Polo, <i>Travels</i>, c. 1300 CE, recounting his visit to Yuan China<br><br>
Which of the following represents the broad historical context for the development described in the excerpt above?</p>`,
  choices: [
    "Technological innovations allowed for financial innovation.",
    "Financial innovations allowed for new methods of taxation.",
    "Financial innovations allowed states to mint their own currency.",
    "Technological innovations allowed long-distance travel."
  ],
  correctAnswer: 0,
  hint: "Think about what came first — the tech or the money?",
  explanation: `<p><strong>Correct Answer:</strong> <strong>Technological innovations allowed for financial innovation.</strong><br><br>
The development of paper money in Yuan China was made possible by earlier Chinese innovations in paper-making and printing. These technological foundations enabled governments to shift from metal-based currency to paper-based notes, which revolutionized trade and taxation. The excerpt describes Marco Polo’s fascination with how money was printed and circulated — a clear product of technological sophistication. Other answers confuse cause and effect; the broader historical context was innovation in paper and print, not financial administration or travel.</p>`
},
{
  question: `<p>Use the image below to answer the question that follows.<br><img src="https://i.ibb.co/rRyGBwFD/Screen-Shot-2025-07-14-at-11-49-19-AM.png" width="500"><br>Which of the following developments most directly contributed to Mansa Musa's pilgrimage across the Sahara?</p>`,
  choices: [
    "Camel caravans made travel across the Sahara viable.",
    "Horses arrived in Africa and could carry people and goods long distances.",
    "Trade networks motivated Mansa Musa to go find more gold.",
    "Communication networks brought news of European conquests of the Holy Land."
  ],
  correctAnswer: 0,
  hint: "What animal was uniquely suited for long-distance desert travel due to water storage and stamina?",
  explanation: `<p><strong>Correct Answer:</strong> <strong>Camel caravans made travel across the Sahara viable.</strong><br><br>
The use of camels — specifically dromedaries — revolutionized trade and pilgrimage across the Sahara. Camels could travel long distances without water, making them ideal for crossing the arid desert. Mansa Musa’s famous hajj to Mecca was only possible because of the well-established Trans-Saharan trade networks and camel caravans, which transported not only people but vast quantities of gold, supplies, and attendants. Other options are either inaccurate or irrelevant to the logistics of Saharan travel.</p>`
},
{
  question: `<p>The Mongol Empire is the largest contiguous land empire in history, stretching across much of Eurasia. What is the best description of their system of governance over this enormous territory?</p>`,
  choices: [
    "Decentralized with much authority resting in appointed local governors and officials",
    "Centralized around the Great Khan, who ruled from the Khanate in China",
    "Centralized around a leader with much authority resting on elected local officials",
"Decentralized with power going to ruling families in city-states across the empire"
  ],
  correctAnswer: 0,
  hint: "Think about how the empire managed distant areas like Russia, Persia, and China without modern communication tools.",
  explanation: `<p><strong>Correct Answer:</strong> <strong>Decentralized with much authority resting in appointed local governors and officials.</strong><br><br>
The Mongol Empire governed through a decentralized system. After the death of Genghis Khan, the empire was divided into four khanates: the Golden Horde, the Ilkhanate, the Chagatai Khanate, and the Yuan Dynasty in China. Each khanate operated semi-independently with its own rulers, administrators, and systems adapted to local conditions. While they shared loyalty to the Great Khan initially, each region had significant autonomy, allowing the Mongols to effectively govern their vast empire.</p>`
},
{
  question: `<p>The spread of citrus production from its origin in Southeast Asia to the Mediterranean region is most similar to which of the following developments from 1200 to 1450 CE?</p>`,
  choices: [
    "Champa rice production in Vietnam",
    "Sugar production in the Middle East",
    "Potato production in the Americas",
    "Banana production in Africa"
  ],
  correctAnswer: 3,
  hint: "Focus on where crops were introduced via trade or migration and adapted to new agricultural environments.",
  explanation: `<p><strong>Correct Answer:</strong> <strong>Banana production in Africa.</strong><br><br>
Both the Mediterranean and parts of Sub-Saharan Africa experienced agricultural diffusion during the period 1200–1450 CE. Bananas, originally from Southeast Asia, were introduced into Africa via Indian Ocean trade routes and Bantu migrations. Similarly, the Mediterranean adopted and adapted crops from the Islamic world and Asia, such as citrus fruits, sugarcane, and cotton. These regions were part of complex exchange networks that facilitated the spread of crops, technologies, and agricultural techniques.</p>`
},
{
  question: `<p>Which of the following developments best illustrates why networks of exchange grew during the period of 1200 to 1450 CE?</p>`,
  choices: [
    "Increased geographic knowledge and exploration",
    "The increased demand for specialized goods",
    "The increased demand for cash crops",
    "Increased demand for new technology"
  ],
  correctAnswer: 1,
  hint: "What kinds of goods were moving along the Silk Roads, Indian Ocean, and Trans-Saharan routes during this time?",
  explanation: `<p><strong>Correct Answer:</strong> <strong>The increased demand for specialized goods.</strong><br><br>
Between 1200 and 1450, long-distance trade routes like the Silk Roads, Indian Ocean maritime system, and Trans-Saharan caravan routes flourished largely due to rising demand for luxury and specialized goods — including silk, porcelain, gold, spices, ivory, and textiles. This demand fueled economic growth, city expansion, and innovations in credit and finance. While exploration, cash crops, and technology played roles, they were either more regional or developed more prominently in later periods. The primary engine for network expansion in this period was the desire for high-value goods.</p>`
},
{
  question: `<p>What development could a historian use to support the idea that trade routes grew to meet the demand for specialized goods?</p>`,
  choices: [
    "Silk production techniques were known only to highly skilled artisans in China.",
    "New shipbuilding techniques created larger and faster ships.",
    "Minting techniques for paper money were specialized in China and spread as far as the city-state of Venice, Italy by 1200 CE.",
    "Common goods like ammonium chloride, spices, and precious metals were widely available throughout Eurasia by 1200 CE."
  ],
  correctAnswer: 0,
  hint: "Which option highlights both exclusivity of a product and widespread demand across regions?",
  explanation: `<p><strong>Correct Answer:</strong> <strong>Silk production techniques were known only to highly skilled artisans in China.</strong><br><br>
This supports the idea that demand for specialized goods drove the expansion of trade routes. China deliberately guarded silk production secrets to retain monopoly over a highly valued commodity. The presence of Chinese silk as far as Europe shows how far networks extended to obtain such luxury goods. Other answers relate to trade infrastructure or circulation of goods, but they don’t directly prove that networks <i>grew in response to demand</i> for high-value, specialized items like silk.</p>`
},
{
  question: `<p>As Islam spread into West Africa, what is the best example of why the Sufi approach to Islam was adopted in the region?</p>`,
  choices: [
    "The mystical views of Sufi Islam made it easier for pastoral West Africans to keep some existing cultural, spiritual, and religious beliefs and practices.",
    "The strict views of Sufi Islam were appealing to urban West Africans because they desired a more hierarchical social structure.",
    "The political views of Sufi Islam appealed to West Africans because they gave elites access to power and authority.",
    "The farming practices of Sufi Islam gave pastoral West Africans an incentive to adopt new religious and spiritual beliefs and practices."
  ],
  correctAnswer: 0,
  hint: "Think about how flexible belief systems can adapt to local traditions.",
  explanation: `<p><strong>Correct Answer:</strong> <strong>The mystical views of Sufi Islam made it easier for pastoral West Africans to keep some existing cultural, spiritual, and religious beliefs and practices.</strong><br><br>
This is an example of <em>syncretism</em>, where a religion or belief system spreads more effectively by blending with local traditions. The mystical and adaptable nature of Sufism allowed West African communities to adopt Islam without abandoning their pre-Islamic practices entirely. This made it especially appealing in pastoral and rural regions. The other choices incorrectly describe Sufi Islam as strict or elite-driven, when in fact it was more inclusive and spiritually accessible.</p>`
},
{
  question: `<p><strong>Use the image below to answer the question that follows:</strong><br><img src="https://i.ibb.co/GftjWwqX/Screen-Shot-2025-07-14-at-12-12-02-PM.png" width="500"><br><br>Which of the following provides the best historical context for the purpose of the stone structure pictured above?</p>`,
  choices: [
    "Trade routes were safe, and merchants traveled many weeks to meet at caravanserai.",
    "Trade routes led to increased wealth in cities along each route.",
    "Trade routes fostered the cultural exchange of Muslim architecture.",
    "Trade routes were dangerous, and merchants needed safe places to rest."
  ],
  correctAnswer: 3,
  hint: "Think about why thick stone walls and secure rest stops would be built on busy trade networks like the Silk Roads.",
  explanation: `<p>The correct answer is <strong>“Trade routes were dangerous, and merchants needed safe places to rest.”</strong><br><br>
  Caravanserai like the one pictured (Sultan Han in modern-day Turkey) were specifically designed to offer shelter and safety to traveling merchants. The thick stone walls and courtyard layout helped protect travelers from potential threats such as bandits or harsh weather conditions on the Silk Roads. This infrastructure was crucial for maintaining long-distance trade routes, especially during the 13th century when security between cities could not always be guaranteed. While other options mention true developments, only this one provides the historical <em>context</em>—a reason these buildings were constructed in the first place.</p>`
},
{
    question: `<p>During the 13th and 14th centuries, the Mongol Empire facilitated trade across Eurasia in an unprecedented manner. Which of the following best explains how the Mongol Empire enabled greater exchange along the Silk Roads?</p>`,
    choices: [
      "By establishing tribute relationships with all regional empires east of Constantinople",
      "By converting the regions they conquered to Islam, which unified commercial practices",
      "By enforcing strict environmental regulations that protected Silk Road routes from degradation",
      "By securing and protecting long-distance trade routes under a unified imperial administration"
    ],
    correctAnswer: 3,
    hint: "Think about what made long-distance travel safer in Mongol-controlled territories.",
    explanation: `<p>The correct answer is: <strong>By securing and protecting long-distance trade routes under a unified imperial administration</strong>.<br><br>The Mongol Empire created a single political entity that stretched from China to Eastern Europe. This unification allowed the Mongols to implement consistent laws, patrol the roads, and protect merchants from banditry, enabling more efficient and safer trade along the Silk Roads. This political stability and protection greatly increased commercial activity between East Asia and the Mediterranean region.</p>`
  },
  {
    question: `<p>Which of the following is the best example of how the Indian Ocean trading network differed from the Silk Roads in terms of transportation and goods exchanged?</p>`,
    choices: [
      "Goods in the Indian Ocean trade were mostly transported by camel caravans",
      "Indian Ocean merchants primarily dealt in perishable agricultural goods rather than durable luxury goods",
      "The Indian Ocean trade used maritime technology like the dhow and the lateen sail to transport bulk goods",
      "Silk Roads merchants transported large volumes of porcelain and spices by sea between port cities"
    ],
    correctAnswer: 2,
    hint: "Think about the types of technology that enabled Indian Ocean trade.",
    explanation: `<p>The correct answer is: <strong>The Indian Ocean trade used maritime technology like the dhow and the lateen sail to transport bulk goods</strong>.<br><br>Unlike the Silk Roads, which relied heavily on overland caravan routes, the Indian Ocean trading network used ships equipped with lateen sails to carry bulky, heavy goods such as timber, grain, and cotton textiles. This allowed for more cost-effective long-distance commerce across maritime routes connecting East Africa, the Middle East, South Asia, and Southeast Asia.</p>`
  },
  {
    question: `<p>Which of the following best explains how cross-cultural interactions influenced science and learning during the height of the Silk Roads and Indian Ocean networks from 1200 to 1450?</p>`,
    choices: [
      "Merchants from the Mongol Empire forced universities to adopt Chinese philosophies",
      "Trade routes brought about strict cultural isolation, limiting academic sharing",
      "Scholars and texts moved along trade routes, spreading knowledge in medicine, astronomy, and mathematics",
      "Knowledge exchange was limited to only Christian European regions due to papal restrictions"
    ],
    correctAnswer: 2,
    hint: "What happens when scholars and texts move along trade routes?",
    explanation: `<p>The correct answer is: <strong>Scholars and texts moved along trade routes, spreading knowledge in medicine, astronomy, and mathematics</strong>.<br><br>During the 1200–1450 period, cultural and intellectual exchanges were facilitated by trade routes such as the Silk Roads and Indian Ocean network. Translations of Greek and Roman texts into Arabic, and later Latin, as well as the transmission of Indian numerals and Chinese innovations, advanced learning across Afro-Eurasia. This intellectual cross-fertilization was a hallmark of increased interconnectivity.</p>`
  },
  {
    question: `<p>Which of the following most directly contributed to the growth of cities like Timbuktu during the period of trans-Saharan trade expansion from 1200 to 1450?</p>`,
    choices: [
      "The spread of Christianity across North Africa",
      "The use of river systems instead of overland trade routes",
      "The gold and salt trade and Islamic scholarship attracted merchants and scholars",
      "The agricultural surplus of West Africa supported urban growth independent of trade"
    ],
    correctAnswer: 2,
    hint: "What two major resources were traded in West Africa?",
    explanation: `<p>The correct answer is: <strong>The gold and salt trade and Islamic scholarship attracted merchants and scholars</strong>.<br><br>Timbuktu grew in prominence as a key node on the trans-Saharan trade routes. Gold from West Africa and salt from the Sahara were two of the most valuable trade commodities. In addition, the spread of Islam brought with it a demand for education and literacy, contributing to the development of Islamic universities and libraries in cities like Timbuktu, making them centers of trade and learning.</p>`
  },
  {
    question: `<p>Why were diasporic merchant communities such as those in the Indian Ocean trading network important to cultural diffusion between 1200 and 1450?</p>`,
    choices: [
      "They forced the conversion of all local populations to their religion",
      "They formed religious alliances with Mongol rulers to protect their trade",
      "They established permanent trading posts that blended local and foreign customs",
      "They prevented interactions with local cultures to maintain economic advantage"
    ],
    correctAnswer: 2,
    hint: "How might permanent settlements influence local culture?",
    explanation: `<p>The correct answer is: <strong>They established permanent trading posts that blended local and foreign customs</strong>.<br><br>Merchant communities, such as Muslim merchants in East Africa or Chinese merchants in Southeast Asia, often settled in port cities and married into local populations. These diasporic communities served as cultural bridges, introducing foreign religions, languages, and customs while adopting elements of local traditions. This process enhanced cross-cultural interactions and helped facilitate long-term trade relationships.</p>`
  },
  {
    question: `<p>How did the Pax Mongolica contribute to the intensification of Silk Road trade in the 13th and 14th centuries?</p>`,
    choices: [
      "It led to the formation of Mongol naval fleets that dominated the Indian Ocean trade",
      "It decreased demand for goods in Europe by blocking trade to the West",
      "It created stability and protection across Mongol territory, encouraging trade and travel",
      "It restricted access to Chinese goods, increasing overland smuggling"
    ],
    correctAnswer: 2,
    hint: "What does peace across an empire do for merchants?",
    explanation: `<p>The correct answer is: <strong>It created stability and protection across Mongol territory, encouraging trade and travel</strong>.<br><br>The Pax Mongolica, or "Mongol Peace," refers to the period of political stability under Mongol rule. It facilitated the movement of goods, people, and ideas across Eurasia by making overland travel safer. Caravans, merchants, missionaries, and even diplomats traveled vast distances with greater security, reviving the Silk Road as a major conduit of transcontinental commerce and cultural exchange.</p>`
  },
  {
    question: `<p>Which of the following most accurately explains why the Swahili Coast was a major player in the Indian Ocean trading network between 1200 and 1450?</p>`,
    choices: [
      "It served as a land-based connection between the Sahara and the Mongol Empire",
      "Its coastal cities traded gold, ivory, and enslaved people with merchants from Arabia, India, and China",
      "The Swahili Coast was controlled by the Abbasid Caliphate, which mandated trade involvement",
      "Its economy was based entirely on agriculture and had no involvement in maritime trade"
    ],
    correctAnswer: 1,
    hint: "Think about East Africa's geography and its most desired exports.",
    explanation: `<p>The correct answer is: <strong>Its coastal cities traded gold, ivory, and enslaved people with merchants from Arabia, India, and China</strong>.<br><br>Located on the East African coast, cities like Kilwa, Mombasa, and Zanzibar participated actively in the Indian Ocean network. These cities became wealthy trading ports by exporting African goods such as gold, ivory, and enslaved individuals. In return, they imported textiles, porcelain, and spices. The Swahili language itself reflects this blend of African and Arabic influences, underscoring the cultural and commercial importance of the region.</p>`
  },
 {
    question: `<p><strong>Stimulus:</strong><br>
    "They are seldom unjust, and have a greater abhorrence of injustice than any other people. Their sultan shows no mercy to anyone guilty of the least act of it. There is complete security in their country."
    <br>– Ibn Battuta, describing Mali, 14th century<br><br>
    Which of the following best explains the significance of Ibn Battuta’s account for understanding Mali’s role in trans-Saharan trade and cultural interaction?</p>`,
    choices: [
      "Mali's culture remained entirely isolated from Afro-Eurasian influences despite trade.",
      "The empire enforced Christian moral codes adopted from European merchants.",
      "The empire's embrace of Islam influenced its governance and trade diplomacy.",
      "Mali restricted trans-Saharan trade to protect internal security."
    ],
    correctAnswer: 2,
    hint: "What religion spread alongside gold and salt in West Africa?",
    explanation: `<p><strong>Correct Answer:</strong> <strong>The empire's embrace of Islam influenced its governance and trade diplomacy.</strong><br><br>
    Ibn Battuta’s description highlights Mali’s adoption of Islamic values in its legal and political systems. As a devout Muslim, Ibn Battuta was impressed by Mali's justice system and the sultan’s adherence to Islamic principles. This supports the view that Islam, spread through trans-Saharan trade, played a central role in shaping Mali's political culture and facilitated diplomatic and commercial ties with the broader Islamic world.</p>`
  },

  // Question 9 (Stimulus-Based – Source: Marco Polo)
  {
    question: `<p><strong>Stimulus:</strong><br>
    "He causes trees to be planted on each side of the road, at intervals of five paces... And he also causes houses to be built at every 25 miles, in which travelers may lodge, and which are furnished with everything they can need."
    <br>– Marco Polo, describing Yuan China under Kublai Khan, c. 13th century<br><br>
    What does this account suggest about the Mongol approach to infrastructure and its impact on trade?</p>`,
    choices: [
      "The Mongols focused solely on military conquest, not trade infrastructure.",
      "Mongol policies encouraged overland trade by investing in roads and rest stops for merchants.",
      "Marco Polo misunderstood Chinese traditions and misrepresented Mongol priorities.",
      "Kublai Khan discouraged foreign travelers from using Chinese road networks."
    ],
    correctAnswer: 1,
    hint: "Why would the Mongols build infrastructure along trade routes?",
    explanation: `<p><strong>Correct Answer:</strong> <strong>Mongol policies encouraged overland trade by investing in roads and rest stops for merchants.</strong><br><br>
    Marco Polo's description of tree-lined roads and well-stocked lodges reflects the Mongol emphasis on facilitating commerce and communication. These innovations helped maintain the flow of goods and information across vast distances. The Mongols understood that infrastructure promoted economic growth and revenue through taxation of trade.</p>`
  },

  // Question 10
  {
    question: `<p>How did the use of monsoon wind knowledge enhance trade in the Indian Ocean between 1200 and 1450?</p>`,
    choices: [
      "It allowed merchants to plant crops on coastal plantations during dry seasons.",
      "It enabled predictable seasonal navigation, encouraging permanent trading settlements.",
      "It caused ships to avoid Southeast Asia entirely due to cyclones.",
      "It resulted in the collapse of inland caravan trade and desertification."
    ],
    correctAnswer: 1,
    hint: "What did knowledge of wind patterns allow sailors to do safely each year?",
    explanation: `<p><strong>Correct Answer:</strong> <strong>It enabled predictable seasonal navigation, encouraging permanent trading settlements.</strong><br><br>
    The monsoon wind system provided regular and reliable seasonal winds that allowed Indian Ocean sailors to travel long distances at predictable times. Merchants often stayed in port cities for months, waiting for the return monsoon, which led to permanent diasporic communities and deeper cultural exchanges in places like Malacca, Calicut, and Kilwa.</p>`
  },

  // Question 11 (Stimulus-Based – Source: Chinese court records from Zheng He’s voyages)
  {
    question: `<p><strong>Stimulus:</strong><br>
    "The countries beyond the horizon and from the ends of the earth have all become subjects... their kings come to court to pay homage... The barbarians are grateful for the Emperor’s grace."
    <br>– Chinese court record on Zheng He’s voyages, Ming Dynasty<br><br>
    What does this statement reveal about the political and diplomatic aims of the Ming voyages?</p>`,
    choices: [
      "They aimed to conquer territory through permanent colonial rule.",
      "They focused on tribute relationships and projecting imperial power overseas.",
      "They sought to spread Christianity through naval dominance.",
      "They were designed to establish free-market capitalism in foreign ports."
    ],
    correctAnswer: 1,
    hint: "What system did China use to manage foreign relations during the Ming?",
    explanation: `<p><strong>Correct Answer:</strong> <strong>They focused on tribute relationships and projecting imperial power overseas.</strong><br><br>
    Zheng He’s voyages were part of the Ming Dynasty’s effort to display Chinese power and prestige across the Indian Ocean. Rather than seeking territorial conquest, the voyages established tributary relationships in which foreign rulers acknowledged Chinese superiority in exchange for lavish gifts and diplomatic contact.</p>`
  },

  // Question 12
  {
    question: `<p>Which of the following is the most accurate comparison between Silk Road and Indian Ocean trade networks during the period 1200–1450?</p>`,
    choices: [
      "Both focused exclusively on luxury goods and avoided bulk items.",
      "Silk Roads were dominated by Muslim traders while Indian Ocean trade was run by Buddhist monks.",
      "Silk Roads were land-based and more expensive for bulk trade; Indian Ocean trade allowed transport of heavier goods over longer distances.",
      "Silk Roads connected African ports while Indian Ocean trade remained confined to China."
    ],
    correctAnswer: 2,
    hint: "Consider cost and scale of trade by land vs. sea.",
    explanation: `<p><strong>Correct Answer:</strong> <strong>Silk Roads were land-based and more expensive for bulk trade; Indian Ocean trade allowed transport of heavier goods over longer distances.</strong><br><br>
    Due to the limitations of camel caravans and overland transport, Silk Road trade focused on smaller, high-value goods like silk and spices. Indian Ocean shipping, using dhows and junks, made it feasible to move bulkier commodities like timber, rice, and cotton across vast maritime distances.</p>`
  },
  {
    question: `<p><strong>Stimulus:</strong><br>
    "The king of Malindi sent a giraffe as tribute to the Ming court... They have come with gifts to acknowledge the greatness of the Son of Heaven."
    <br>– Tribute account from Chinese imperial records, 15th century<br><br>
    What does this account indicate about the nature of diplomatic relations in the Indian Ocean world during this period?</p>`,
    choices: [
      "States were isolated and did not seek alliances beyond their region.",
      "Gift exchanges and tribute reinforced hierarchies in long-distance diplomatic networks.",
      "African states sent gifts to avoid conquest by European powers.",
      "Tribute was only used between Christian monarchs in Europe."
    ],
    correctAnswer: 1,
    hint: "What did tribute missions signify in Chinese foreign policy?",
    explanation: `<p><strong>Correct Answer:</strong> <strong>Gift exchanges and tribute reinforced hierarchies in long-distance diplomatic networks.</strong><br><br>
    The exchange of rare animals and other tribute items helped establish symbolic hierarchies between states, especially in Chinese tributary diplomacy. These relationships allowed for peaceful trade, recognition, and prestige without the need for conquest. It shows how cultural respect and status formed part of the Indian Ocean trading and diplomatic system.</p>`
  },
    {
    question: `<p><strong>Stimulus:</strong><br>
    "Mansa Musa, king of Mali, performed the pilgrimage to Mecca... he distributed so much gold that its value depreciated in the markets of Cairo."
    <br>– Al-Umari, 14th-century Arab historian<br><br>
    Which of the following is best supported by Al-Umari’s description of Mansa Musa’s pilgrimage?</p>`,
    choices: [
      "Mali’s economy was weakened by lack of access to trans-Saharan markets.",
      "Mali participated in the wider Islamic world through trade, wealth, and religious pilgrimage.",
      "The spread of Islam caused an economic depression throughout Africa.",
      "Mali was isolated from the commercial developments of the Indian Ocean world."
    ],
    correctAnswer: 1,
    hint: "How does religious pilgrimage reveal connections to other regions?",
    explanation: `<p><strong>Correct Answer:</strong> <strong>Mali participated in the wider Islamic world through trade, wealth, and religious pilgrimage.</strong><br><br>
    Mansa Musa’s famous hajj illustrates Mali’s deep integration into both the trans-Saharan trade networks and the Islamic cultural sphere. His distribution of gold during the pilgrimage also demonstrates the wealth generated by Mali’s control of gold and salt trade, as well as the diplomatic ties forged through shared religious identity.</p>`
  },

  // Question 16
  {
    question: `<p>What was one direct effect of the spread of Islam along the Indian Ocean trade network from 1200 to 1450?</p>`,
    choices: [
      "The end of long-distance trade in South Asia due to religious conflict",
      "The establishment of Islamic diasporic communities in port cities like Calicut and Malacca",
      "The decline of Buddhist influence in Central Asia and the Arabian Peninsula",
      "The destruction of Swahili culture through conquest by Muslim merchants"
    ],
    correctAnswer: 1,
    hint: "What kinds of communities did Muslim traders form along the coasts?",
    explanation: `<p><strong>Correct Answer:</strong> <strong>The establishment of Islamic diasporic communities in port cities like Calicut and Malacca.</strong><br><br>
    As Islam spread through trade (not conquest) in the Indian Ocean world, Muslim merchant communities settled in major ports. These diasporic groups built mosques, integrated into local cultures, and served as intermediaries in commerce and cultural exchange, helping diffuse Islam through peaceful contact.</p>`
  },

  // Question 17
  {
    question: `<p>How did camel saddle technology influence trade in the trans-Saharan network between 1200 and 1450?</p>`,
    choices: [
      "It allowed for maritime trade to bypass deserts entirely.",
      "It enabled merchants to transport larger quantities of goods across harsh desert conditions.",
      "It facilitated the use of elephants in long-distance Saharan trade.",
      "It discouraged trade due to the complexity of the technology."
    ],
    correctAnswer: 1,
    hint: "Why were camels superior to horses in desert travel?",
    explanation: `<p><strong>Correct Answer:</strong> <strong>It enabled merchants to transport larger quantities of goods across harsh desert conditions.</strong><br><br>
    Camel saddles were a crucial innovation that allowed for better weight distribution and stability during desert crossings. Merchants could now travel longer distances with heavier loads of gold, salt, ivory, and other goods, making trans-Saharan commerce viable and profitable.</p>`
  },

  // Question 18 (Stimulus-Based – Source: Letters from Pope Innocent IV to the Mongols)
  {
    question: `<p><strong>Stimulus:</strong><br>
    "We have heard of your rise to power and the vastness of your empire... We request that you and your people accept baptism and come into the faith of Christ."
    <br>– Letter from Pope Innocent IV to the Mongols, 1245 CE<br><br>
    What does this letter reveal about European views of the Mongol Empire during the 13th century?</p>`,
    choices: [
      "They saw the Mongols as insignificant tribal peoples of the steppe.",
      "They viewed the Mongols as a threat to Silk Road trade and sought to blockade it.",
      "They recognized the Mongols as a major political power and sought to convert them diplomatically.",
      "They had no knowledge of Mongol expansion and ignored their military success."
    ],
    correctAnswer: 2,
    hint: "Why would the Pope reach out to the Mongols?",
    explanation: `<p><strong>Correct Answer:</strong> <strong>They recognized the Mongols as a major political power and sought to convert them diplomatically.</strong><br><br>
    Pope Innocent IV’s letters to the Mongols were part of an effort to initiate diplomatic relations and possibly bring the Mongols into the Christian world. These overtures reflected European awareness of Mongol military success and their growing influence across Asia and the Middle East.</p>`
  },

  // Question 19
  {
    question: `<p>Which of the following best explains the role of Kashgar and Samarkand in the Silk Road network during the 13th and 14th centuries?</p>`,
    choices: [
      "They were military garrisons that rejected trade to protect their populations.",
      "They served as agricultural hubs with no relevance to cultural exchange.",
      "They were key oasis cities that facilitated trade, rest, and cultural diffusion.",
      "They remained isolated from global trade due to mountain geography."
    ],
    correctAnswer: 2,
    hint: "What made cities along caravan routes valuable to merchants and empires?",
    explanation: `<p><strong>Correct Answer:</strong> <strong>They were key oasis cities that facilitated trade, rest, and cultural diffusion.</strong><br><br>
    Kashgar and Samarkand were vital Silk Road cities located at geographic crossroads. They provided water, lodging, security, and access to goods. These cities also served as centers of scholarship and cultural exchange where Islam, Buddhism, and other traditions intermingled.</p>`
  },

  // Question 20 (Stimulus-Based – Source: Arab merchant account from Calicut)
  {
    question: `<p><strong>Stimulus:</strong><br>
    "The port is filled with goods from all over: horses from Arabia, spices from the Moluccas, silks from China... Muslims, Hindus, and even Christians trade peacefully."
    <br>– Anonymous Arab merchant, Calicut, early 14th century<br><br>
    What does this description of Calicut reveal about Indian Ocean trade networks?</p>`,
    choices: [
      "Trade was conducted exclusively between Muslim empires and local Hindus were excluded.",
      "Indian Ocean trade was limited to goods from the Middle East and South Asia.",
      "Port cities like Calicut were cosmopolitan hubs where diverse people and products circulated.",
      "Merchants refused to cooperate due to religious differences and piracy."
    ],
    correctAnswer: 2,
    hint: "What does a city with global goods and multi-faith merchants suggest?",
    explanation: `<p><strong>Correct Answer:</strong> <strong>Port cities like Calicut were cosmopolitan hubs where diverse people and products circulated.</strong><br><br>
    Calicut (in modern Kerala) was one of the most active Indian Ocean trade ports. It attracted merchants from across Afro-Eurasia, fostering peaceful interactions and a cultural melting pot. Its prosperity came from the interconnection of different trading regions and the movement of both goods and ideas.</p>`
  },

  // Question 21
  {
    question: `<p>Which of the following most clearly illustrates the impact of cross-cultural interactions on artistic developments between 1200 and 1450?</p>`,
    choices: [
      "The spread of Confucian temple architecture from China into Eastern Europe",
      "The use of Arabic calligraphy in West African manuscripts such as those from Timbuktu",
      "The decline of artistic production due to Silk Road warfare",
      "The imposition of Byzantine religious iconography on Mongol temples"
    ],
    correctAnswer: 1,
    hint: "What happened when Islam and literacy reached West Africa?",
    explanation: `<p><strong>Correct Answer:</strong> <strong>The use of Arabic calligraphy in West African manuscripts such as those from Timbuktu.</strong><br><br>
    Cross-cultural contact, especially the spread of Islam via trade, brought new religious, artistic, and intellectual traditions into West Africa. Manuscripts written in Arabic script demonstrate both Islamic influence and local intellectual life in centers like Timbuktu. This is a key example of how global exchange shaped artistic expression.</p>`
  },
{
    question: `<p>Which of the following best explains why the Mongol Empire facilitated such extensive cultural and technological exchange during the 13th and 14th centuries?</p>`,
    choices: [
      "The Mongols completely destroyed Silk Road infrastructure, forcing maritime alternatives.",
      "Mongol rulers enforced religious uniformity and banned foreign artisans.",
      "The Mongols united a large land area under one administration, allowing safer trade and communication.",
      "Their empire was focused exclusively on nomadic herding and resisted foreign contact."
    ],
    correctAnswer: 2,
    hint: "What happens when a single empire controls many trade routes?",
    explanation: `<p><strong>Correct Answer:</strong> <strong>The Mongols united a large land area under one administration, allowing safer trade and communication.</strong><br><br>
    The Pax Mongolica, or Mongol Peace, enabled goods, ideas, and technologies to move more easily between East Asia, the Middle East, and Europe. By standardizing laws, protecting merchants, and using a relay communication system, the Mongols actively promoted cross-cultural exchange along the Silk Roads.</p>`
  },

  // Question 23 (Stimulus-Based – Source: Persian account of gunpowder weapons)
  {
    question: `<p><strong>Stimulus:</strong><br>
    "The Chinese use a device filled with powder that explodes and throws fire... the Mongols learned of it and began to use it in sieges."
    <br>– Persian chronicler, early 14th century<br><br>
    Which development does this passage most clearly illustrate?</p>`,
    choices: [
      "Mongol rejection of Chinese technology",
      "The diffusion of military innovations through cross-cultural interaction",
      "The decline of Chinese science due to foreign conquest",
      "The exclusive use of gunpowder by Islamic empires"
    ],
    correctAnswer: 1,
    hint: "Think about how warfare technologies spread along trade networks.",
    explanation: `<p><strong>Correct Answer:</strong> <strong>The diffusion of military innovations through cross-cultural interaction.</strong><br><br>
    This account shows how Chinese gunpowder technology was adopted by the Mongols and then spread further west. As the Mongol Empire expanded, it transmitted innovations like gunpowder, printing, and papermaking across Eurasia, which profoundly influenced military and technological development in other regions.</p>`
  },

  // Question 24
  {
    question: `<p>Why did trade on the Silk Roads decline significantly by the end of the 15th century?</p>`,
    choices: [
      "The fall of the Mongol Empire led to less protection and greater fragmentation of trade routes.",
      "European rulers banned overland trade due to Mongol religious practices.",
      "Chinese silk production ended due to widespread famine.",
      "Indian Ocean trade became illegal in the Middle East."
    ],
    correctAnswer: 0,
    hint: "What was the effect of losing a unified authority over trade networks?",
    explanation: `<p><strong>Correct Answer:</strong> <strong>The fall of the Mongol Empire led to less protection and greater fragmentation of trade routes.</strong><br><br>
    After the fragmentation of the Mongol Empire, regional instability, rising banditry, and lack of coordination between successor states made overland trade less secure. This, combined with the rise of maritime exploration by Europeans, contributed to the long-term decline of the Silk Roads.</p>`
  },

  // Question 25
  {
    question: `<p>How did environmental factors influence trade along the trans-Saharan routes from 1200 to 1450?</p>`,
    choices: [
      "Desert expansion made trans-Saharan trade easier and more efficient.",
      "Oasis towns provided critical rest and resupply points for caravans crossing harsh desert terrain.",
      "Constant flooding of the Sahara encouraged river transport instead of camels.",
      "High rainfall in the desert allowed for extensive agriculture along trade routes."
    ],
    correctAnswer: 1,
    hint: "What allowed traders to survive desert journeys?",
    explanation: `<p><strong>Correct Answer:</strong> <strong>Oasis towns provided critical rest and resupply points for caravans crossing harsh desert terrain.</strong><br><br>
    Environmental conditions in the Sahara made long-distance trade extremely difficult. Oasis towns such as Taghaza and Timbuktu provided essential water, food, and shelter, becoming centers of commerce and cultural exchange that sustained the trans-Saharan trade system.</p>`
  },

  // Question 26
  {
    question: `<p>Which of the following best demonstrates the economic impact of Mongol control on Silk Road trade?</p>`,
    choices: [
      "The imposition of tariffs that shut down trade across Asia",
      "The creation of a universal currency used in all trade zones",
      "The standardization of weights and measures across Eurasia",
      "The decline of all local markets in favor of state-run economies"
    ],
    correctAnswer: 2,
    hint: "What administrative changes helped merchants trade across long distances?",
    explanation: `<p><strong>Correct Answer:</strong> <strong>The standardization of weights and measures across Eurasia.</strong><br><br>
    The Mongol Empire facilitated trade by introducing common systems of measurement, using relay stations, and ensuring safety on trade routes. These innovations lowered transaction costs and increased efficiency, encouraging the movement of goods across vast areas.</p>`
  },

  // Question 27
  {
    question: `<p>How did diasporic communities contribute to the development of Indian Ocean trade between 1200 and 1450?</p>`,
    choices: [
      "They discouraged local cultural integration to protect their merchant monopolies.",
      "They served as economic and cultural bridges, connecting regions through shared religious and ethnic identities.",
      "They focused only on smuggling rather than legitimate commerce.",
      "They replaced local governments and ruled independent city-states."
    ],
    correctAnswer: 1,
    hint: "What kinds of relationships did diasporic communities build?",
    explanation: `<p><strong>Correct Answer:</strong> <strong>They served as economic and cultural bridges, connecting regions through shared religious and ethnic identities.</strong><br><br>
    Diasporic communities—such as Chinese in Southeast Asia or Arab traders in East Africa—helped transmit commercial practices, religions, and languages. They built trust and familiarity across regions, creating networks that supported long-distance trade and cultural exchange.</p>`
  },

  // Question 28
  {
    question: `<p>Which of the following cultural effects was most directly caused by long-distance trade networks between 1200 and 1450?</p>`,
    choices: [
      "The spread of Confucianism into Western Europe",
      "The conversion of many East African city-states to Islam through peaceful exchange",
      "The complete decline of Hinduism in South Asia",
      "The isolation of Southeast Asia from Eurasian interaction"
    ],
    correctAnswer: 1,
    hint: "What religion spread along Indian Ocean routes into places like Kilwa and Mombasa?",
    explanation: `<p><strong>Correct Answer:</strong> <strong>The conversion of many East African city-states to Islam through peaceful exchange.</strong><br><br>
    Through contact with Muslim merchants, many East African port cities such as Kilwa, Mombasa, and Mogadishu converted to Islam. These conversions were voluntary and tied to trade, reflecting the cultural influence of the Indian Ocean network and the role of merchants in spreading religion and language.</p>`
  }







];


let current = 0;
let userAnswers = {}; // Tracks user selections

window.onload = () => {
  const questionEl = document.querySelector(".quiz h2");
  const choicesContainer = document.querySelector(".choice-group");
  const checkBtn = document.querySelector(".check");
  const skipBtn = document.querySelector(".skip");
  const footer = document.querySelector(".footer");
  const progressEl = document.getElementById("progress");

  const feedbackEl = document.createElement("div");
  feedbackEl.id = "feedback";
  feedbackEl.style.marginTop = "20px";
  feedbackEl.style.fontSize = "16px";
  footer.insertAdjacentElement("beforebegin", feedbackEl);

  const savedProgress = localStorage.getItem("quizProgress");
  const savedAnswers = localStorage.getItem("quizAnswers");
  if (savedProgress) current = parseInt(savedProgress);
  if (savedAnswers) userAnswers = JSON.parse(savedAnswers);

  const nextBtn = document.createElement("button");
  nextBtn.id = "nextBtn";
  nextBtn.textContent = "Next";
  nextBtn.classList.add("check");
  nextBtn.style.display = "none";
  footer.appendChild(nextBtn);

  const backBtn = document.createElement("button");
  backBtn.id = "backBtn";
  backBtn.textContent = "Back";
  backBtn.classList.add("check");
  footer.insertBefore(backBtn, checkBtn);
  backBtn.style.display = "none";

  function loadQuestion(index) {
    const q = questions[index];
    questionEl.innerHTML = q.question;
    feedbackEl.innerHTML = "";
    progressEl.textContent = `Question ${index + 1} of ${questions.length}`;
    choicesContainer.innerHTML = "";
    nextBtn.style.display = "none";

    q.choices.forEach((choice, i) => {
      const label = document.createElement("label");
      label.classList.add("choice");
      const checked = userAnswers[index] === i ? 'checked' : '';
      label.innerHTML = `
        <input type="radio" name="answer" value="${i}" ${checked} />
        <div class="choice-circle">${String.fromCharCode(65 + i)}</div>
        <div class="choice-text">${choice}</div>
      `;
      choicesContainer.appendChild(label);
    });

    backBtn.style.display = index === 0 ? "none" : "inline-block";
    nextBtn.textContent = index === questions.length - 1 ? "Finish" : "Next";

    // update current question number display
    document.getElementById("current-q").textContent = index + 1;
    updateDropdownUI();
  }

  checkBtn.addEventListener("click", () => {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (!selected) {
      feedbackEl.innerHTML = "⚠️ Please select an answer.";
      feedbackEl.style.color = "#d9534f";
      return;
    }

    const selectedIndex = parseInt(selected.value);
    userAnswers[current] = selectedIndex;
    const correctIndex = questions[current].correctAnswer;

    if (selectedIndex === correctIndex) {
      feedbackEl.innerHTML = `✅ Correct!<br><br><strong>Explanation:</strong> ${questions[current].explanation}`;
      feedbackEl.style.color = "#28a745";
      nextBtn.style.display = "inline-block";
    } else {
      feedbackEl.innerHTML = `❌ Incorrect.<br><br><strong>Hint:</strong> ${questions[current].hint}`;
      feedbackEl.style.color = "#d9534f";
      nextBtn.style.display = "none";
    }

    localStorage.setItem("quizProgress", current);
    localStorage.setItem("quizAnswers", JSON.stringify(userAnswers));
  });

  skipBtn.addEventListener("click", () => {
    userAnswers[current] = null;
    feedbackEl.innerHTML = `⏭️ Skipped.<br><br><strong>Explanation:</strong> ${questions[current].explanation}`;
    feedbackEl.style.color = "#666";
    nextBtn.style.display = "inline-block";
    localStorage.setItem("quizProgress", current);
    localStorage.setItem("quizAnswers", JSON.stringify(userAnswers));
  });

  nextBtn.addEventListener("click", () => {
    if (current < questions.length - 1) {
      current++;
      localStorage.setItem("quizProgress", current);
      loadQuestion(current);
    } else {
      showCompletion();
    }
  });

  backBtn.addEventListener("click", () => {
    if (current > 0) {
      current--;
      localStorage.setItem("quizProgress", current);
      loadQuestion(current);
    }
  });

  function showCompletion() {
    const score = Object.entries(userAnswers).filter(([i, ans]) => parseInt(ans) === questions[i].correctAnswer).length;

    questionEl.innerHTML = `✅ Quiz Complete!`;
    progressEl.innerHTML = `<strong>Score: ${score} / ${questions.length}</strong>`;
    choicesContainer.innerHTML = "";
    feedbackEl.innerHTML = `<p>Great job! You're done ✅</p>`;

    skipBtn.style.display = "none";
    checkBtn.style.display = "none";
    nextBtn.style.display = "none";
    backBtn.style.display = "none";
    localStorage.removeItem("quizProgress");
    localStorage.removeItem("quizAnswers");
  }

  // 🟦 Dropdown Navigation Logic
  function goToQuestion(index) {
    current = index;
    localStorage.setItem("quizProgress", current);
    loadQuestion(current);
  }

  function updateDropdownUI() {
    const buttons = document.querySelectorAll("#question-buttons button");
    buttons.forEach((btn, i) => {
      btn.classList.toggle("active", i === current);
    });
  }

  function generateQuestionButtons() {
    const container = document.getElementById("question-buttons");
    container.innerHTML = ""; // clear previous
    for (let i = 0; i < questions.length; i++) {
      const btn = document.createElement("button");
      btn.textContent = i + 1;
      btn.onclick = () => goToQuestion(i);
      container.appendChild(btn);
    }
    updateDropdownUI();
    document.getElementById("total-q").textContent = questions.length;
  }

  generateQuestionButtons();
  loadQuestion(current);
};

// Toggle dropdown
function toggleDropdown() {
  document.getElementById("dropdown-menu").classList.toggle("hidden");
}

// For lesson sidebar
const lessonBtns = document.querySelectorAll(".lesson-btn");
lessonBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const subtopics = btn.nextElementSibling;
    const isVisible = subtopics.style.display === "block" || getComputedStyle(subtopics).display === "block";
    subtopics.style.display = isVisible ? "none" : "block";
    btn.innerHTML = isVisible
      ? btn.innerHTML.replace("▾", "▸")
      : btn.innerHTML.replace("▸", "▾");
  });
});