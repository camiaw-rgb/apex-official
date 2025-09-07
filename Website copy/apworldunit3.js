const questions = [
{
  question: `<p>Which of the following developments do the major religious changes that occurred in Eurasia between 1450 and 1750 all have in common?</p>`,
  choices: [
    "the emergence of taxation intensified war between nations, and increased social equality",
    "urbanization, the rise of absolutism, inflation in the economy, and societal shifts",
"climate change, the rise of monarchies, economic growth, and improved rural life",
"new agricultural methods, the growth of trade networks, nd political unification under major empires"
  ],
  correctAnswer: 1,
  hint: "Consider how shifts in governance, economy, and population affected religious institutions.",
  explanation: `<p>The correct answer is <strong>urbanization, the rise of absolutism, inflation in the economy, and societal shifts</strong>.<br><br>
  During this period, cities were growing, and rulers began to claim absolute authority and exert that authority using gunpowder. The Little Ice Age meant production went down, prices went up, and there were new tensions between segments of society. All of this led to major changes in the belief systems of Christianity, Islam, and Hinduism.</p>`
},
{
  question: `<p>Which of the following developments did the first Ming emperor, Hongwu, use to maintain power and gain legitimacy in China?</p>`,
  choices: [
    "a large navy and prioritizing military achievements",
    "infrastructure and prioritizing developments in agriculture",
    "an education system built around the Civil Service examination",
    "the Grand Canal that connected northern and southern China"
  ],
  correctAnswer: 1,
  hint: "Think about Emperor Hongwu's background and who he wanted to support through his rule.",
  explanation: `<p>The correct answer is <strong>infrastructure and prioritizing developments in agriculture</strong>.<br><br>
  Emperor Hongwu ruled from 1368–1398 CE and had spent much of his life as a peasant. Because of this background, he understood the importance of agriculture and the lower classes. He focused on improving infrastructure like roads and irrigation to support food production and ensure the well-being of peasants. This focus reveals his priorities in stabilizing society through agricultural strength, rather than military or educational reforms.</p>`
},
{
  question: `<p>Which of the following accurately describes a similarity in how the Ottoman and Safavid Empires expanded?</p>`,
  choices: [
    "Both consolidated power by conquering land filled with relatively homogeneous populations.",
    "Both widely used forced conversions to create a loyal, religiously similar populace.",
    "Both practiced Sunni Islam, which expedited power consolidation by capitalizing on religious authority.",
    "Both created bureaucratic governmental systems that effectively ruled over ethnically and religiously diverse populations."
  ],
  correctAnswer: 3,
  hint: "Think about how these empires managed to govern large, diverse populations effectively.",
  explanation: `<p>The correct answer is <strong>Both created bureaucratic governmental systems that effectively ruled over ethnically and religiously diverse populations.</strong><br><br>
  Both the Ottoman and Safavid Empires were land-based empires that encompassed large and diverse populations. Instead of relying solely on religious uniformity or forced conversions, they developed complex bureaucracies and administrative systems that allowed them to govern effectively despite ethnic and religious differences within their territories. This adaptability was a key reason for their political stability and longevity.</p>`
},
{
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong></p>
<p>My father always associated with the learned of every creed and religion, especially with Pandits and the learned of India ...</p>
<p>[During my reign] at the city of [Varanasi] a temple had been erected ... The principal idol in this temple had on its head a tiara ... enriched with jewels ... It was the belief of these [non-Muslims] that a dead Hindu ... when laid before this idol would be restored to life. As I could not possibly give credit to such a pretense, I employed a confidential person to ascertain the truth; and, as I justly supposed, the whole was detected to be [a deception] ...[so I destroyed] this temple ... and on the spot, with the very same materials, I erected the great mosque, because the very name of Islam was proscribed at [Varanasi], and with God's blessing it is my design, if I live, to fill it with true believers.</p>
<p><em>Source: The Memoirs of Jahangir, Mughal Emperor Nur-ud-din Muhammad Jahangir, 1625. OER</em></p>
<p>Which of the following changes within belief systems during the Mughal Empire’s rule over India does the excerpt above best represent?</p>`,
    choices: [
      "Later emperors in the Mughal Empire extended more tolerance to non-Muslim subjects.",
      "Mughal rulers blended Hindu traditions into Muslim practices throughout the course of the empire.",
      "Later emperors in the Mughal Empire extended less tolerance to non-Muslim subjects.",
      "Mughal rulers made an effort to create spaces for Muslims to worship safely."
    ],
    correctAnswer: 2,
    hint: "Consider how the religious policies of earlier Mughal emperors like Akbar differed from those of later rulers like Jahangir or Aurangzeb.",
    explanation: `<p>The correct answer is <strong>Later emperors in the Mughal Empire extended less tolerance to non-Muslim subjects.</strong></p>
<p>In the excerpt, Emperor Jahangir details the destruction of a Hindu temple and the construction of a mosque in its place — a clear indication of declining religious tolerance compared to earlier Mughal rulers. Akbar the Great, for instance, promoted syncretic religious practices and tolerance of Hindus and other non-Muslim subjects. However, Jahangir and later rulers like Aurangzeb moved away from that policy. The excerpt provides a direct example of this shift: Jahangir's actions reflect an effort to promote Islam at the expense of non-Muslim religious spaces. This decline in tolerance marks a significant transformation in the religious climate of the Mughal Empire over time.</p>`
  },
{
  question: `<p><strong>Use the excerpt below to answer the question that follows.</strong></p>
<p>My father always associated with the learned of every creed and religion, especially with Pandits and the learned of India ...</p>
<p>[During my reign] at the city of [Varanasi] a temple had been erected ... The principal idol in this temple had on its head a tiara ... enriched with jewels ... It was the belief of these [non-Muslims] that a dead Hindu ... when laid before this idol would be restored to life. As I could not possibly give credit to such a pretense, I employed a confidential person to ascertain the truth; and, as I justly supposed, the whole was detected to be [a deception] ...[so I destroyed] this temple ... and on the spot, with the very same materials, I erected the great mosque, because the very name of Islam was proscribed at [Varanasi], and with God's blessing it is my design, if I live, to fill it with true believers.</p>
<p><em>Source: The Memoirs of Jahangir, Mughal Emperor Nur-ud-din Muhammad Jahangir, 1625. OER</em></p>
<p>Which of the following best provides historical context for the passage above?</p>`,
  choices: [
    "In the early Mughal Empire, Islamic and Hindu communities co-existed.",
    "The rise of Sikhism led to the widespread persecution of both Hindus and Muslims.",
    "Many leaders made an attempt to create a more secular society that accepted those of Islamic, Hindu, and Sikh traditions.",
    "In the late Mughal Empire, Hinduism dominated Islam."
  ],
  correctAnswer: 0,
  hint: "Think about how Akbar, one of the early Mughal rulers, approached religious tolerance.",
  explanation: `<p>The correct answer is <strong>In the early Mughal Empire, Islamic and Hindu communities co-existed.</strong><br><br>
  Early Mughal emperors like Akbar sought to foster religious tolerance and mutual respect among their diverse subjects, including both Hindus and Muslims. This period was marked by policies aimed at reducing religious conflict and promoting unity across different faiths. Jahangir’s more rigid stance, seen in later generations, marked a shift away from this inclusivity.</p>`
},
 {
    question: `<p>How did the first Qing emperor, Kangxi, bring about relative stability after the tumultuous end of the Ming Dynasty in China?</p>`,
    choices: [
      "He reinvested in exploration and built a strong military.",
      "He encouraged business and provided subsidies for agriculture.",
      "He increased tariffs on imports and tightened restrictions on merchants.",
      "He reduced the size of the army and froze taxes on peasants."
    ],
    correctAnswer: 3,
    hint: "Think about how the Qing government addressed internal instability among the lower classes rather than focusing on military expansion or external trade.",
    explanation: `<p>The correct answer is <strong>He reduced the size of the army and froze taxes on peasants.</strong></p>
<p>Following the fall of the Ming Dynasty, the Kangxi Emperor sought to restore economic and political stability. Instead of pursuing aggressive military expansion or increasing government spending, Kangxi prioritized policies that would ease the burden on the lower classes and allow the empire to recover from prior turmoil. Reducing military size allowed funds to be redirected toward domestic stability, while freezing taxes helped alleviate economic pressure on peasants — a large and critical segment of the Qing population. These pragmatic decisions reflect an inward focus and an understanding of the socioeconomic issues threatening imperial cohesion during the early Qing era.</p>`
  },
  {
    question: `<p><strong>Use the image below to answer the question:</strong><br><img src = "https://i.ibb.co/TBHhryF4/Screen-Shot-2025-07-14-at-8-12-45-PM.png" width="300"><br><i>Source: This painting is a portrait of Saru Taqi (born c.1579 CE) who served as Grand Vizier to two Safavid kings. Taqi was known for his administrative skills and incorruptibilitiy; he established a highly efficient administrative system and succeeded in raising state revenues to levels never before known in Iran.</i><br><br> The geographic location of the Safavid empire made it uniquely suited for which of the following methos of raising state revenue?</p>`,
    choices: [
      "taxes on agriculture",
      "tribute system",
      "taxes on nobles",
      "tariffs"
    ],
    correctAnswer: 3,
    hint: "Think about the Safavid Empire's strategic location along key trade routes connecting Europe and Asia.",
    explanation: `<p>The correct answer is <strong>tariffs</strong>.</p>
<p>The Safavid Empire was located at a geographic crossroads between Asia, the Mediterranean, and Europe, making it ideal for taxing commercial trade. Safavid administrators like Tariq developed sophisticated systems to generate revenue through trade tariffs rather than relying on agriculture or taxing nobles, which proved ineffective. Caravans using imperial roads were charged for access, and merchants were sometimes even required to rent entire trade routes. This system leveraged the empire's central location and thriving trade networks to support state finances far more effectively than domestic taxation strategies.</p>`
  },
{
    question: `<p><strong>Use the image below to answer the question that follows.</strong><br>
    <img src="https://i.ibb.co/C3hF6L6T/Screen-Shot-2025-07-14-at-8-29-47-PM.png" width="300"><br>
    <br>
    Which of the following historical generalizations about the expansion of gunpowder empires is best supported by the painting above?</p>`,
    choices: [
      "Empires failed to capitalize on the political opportunities that could be afforded through marriage, leaving them instead vulnerable to outside attacks from hostile forces.",
      "Empires failed to promote gender equality, instead becoming vulnerable to revolts from peasants searching for a more egalitarian society for both genders.",
      "Empires used military and diplomatic means to expand, which in turn made the role of women more complex.",
      "Empires used military and diplomatic means to expand, which in turn led to the widespread subjugation of women."
    ],
    correctAnswer: 2,
    hint: "What role does the woman in the painting appear to play in a royal or diplomatic setting?",
    explanation: `<p>The correct answer is <strong>Empires used military and diplomatic means to expand, which in turn made the role of women more complex.</strong><br><br>
    The image shows Khanzada Begum, sister of Babur, in a diplomatic context. Her reunion with Babur after being involved in a political marriage illustrates how elite women in gunpowder empires often had influential roles in diplomacy and governance. While the empires were patriarchal, royal women sometimes served as advisors, negotiators, and intermediaries. This painting exemplifies that complexity, rather than complete subjugation or equality.</p>`
  },
 {
  question: `<p>Which of the following historical examples most accurately depicts the role of religious disputes in conflict between states?</p>`,
  choices: [
    "The schism between the Roman Catholic Church and the Orthodox Church led to the decline of the Ottoman Empire.",
    "The schism between the Roman Catholic Church and the Orthodox Church led to the decline of the Russian Empire.",
    "The schism between Sunni and Shi’ite Islamic Empires eventually led to the defeat of the Safavid Empire.",
    "The schism between Sunni and Shi’ite Islamic Empires eventually led to the defeat of the Mughal Empire."
  ],
  correctAnswer: 2,
  hint: "Think about how religious differences contributed to military alliances and rivalries between major Islamic powers.",
  explanation: `<p>The correct answer is <strong>The schism between Sunni and Shi’ite Islamic Empires eventually led to the defeat of the Safavid Empire.</strong><br><br>
  Religious conflicts between Sunni and Shi’ite factions played a major role in regional politics. The Safavid Empire, which was Shi’ite, faced hostility from both the Sunni Ottoman Empire in the west and the Sunni Mughals in the east. In 1726, these forces contributed to the downfall of the Safavid dynasty. This is a prime example of how religious divisions directly influenced interstate conflict and imperial collapse.</p>`
},
{
  question: `<p>Which of the following is the best example of how the <em>devshirme</em> system in the Ottoman Empire helped maintain the power of the sultan?</p>`,
  choices: [
    "By training Christian boys from a very young age to be soldiers and officials, it developed an elite corps with fierce loyalty to the sultan.",
    "By instituting a system whereby land was not given to nobles, it meant aristocrats never gained much power to overthrow the sultan.",
    "By developing a system whereby Christians and Jews from surrounding regions found safety in the empire, the sultan gained the fierce loyalty of diverse groups.",
"By training boys from the best Muslim families to be elite soldiers and diplomats, it produced a meritocratic system that promoted social equality."
  ],
  correctAnswer: 0,
  hint: "Focus on how the devshirme system created a class of people who were raised to serve the sultan alone, without ties to nobility or local powers.",
  explanation: `<p>The correct answer is <strong>By training Christian boys from a very young age to be soldiers and officials, it developed an elite corps with fierce loyalty to the sultan.</strong><br><br>
  The <em>devshirme</em> system was a form of forced recruitment where Christian boys from the Balkans and other parts of the empire were taken from their families, converted to Islam, and trained to serve as janissaries or government administrators. These boys had no local loyalties and were deeply loyal to the sultan, forming a centralized elite class that strengthened the sultan’s direct control and reduced the power of local nobility.</p>`
},
{
question: `<p><strong>Use the passage below to help answer the following question:</strong><br>“About a century before the capture of Constantinople, when Amurath I was on the throne, his vizier suggested to him that he had a right not only to one-fifth of the spoils of battle, but also to one-fifth of the captives. ‘Let officers be stationed at Gallipoli,’ he said, ‘and as the Christians pass by, let them choose the fairest and strongest of the Christian boys to become your soldiers.’ Thus was formed the famous corps of the Janizaries. To keep it up, the agents of the sultan went once in four years to all the Christian villages under Turkish control. Every boy between six and nine years of age must be brought before them, and the agents carried away one-fifth of the number, carefully selecting the strongest and most intelligent.

The advice of the vizier was followed; the edict was proclaimed; many thousands of the European captives were educated in the Mohammedan religion and arms... Teachers come every morning, who remain with them until evening, and teach them to read and write. Those who have performed hard labor are made Janizaries. Those who are educated in the seraglios (living quarters) become spahis (cavalry) or higher officers of state.”<br>
<i>—James L. Ludlow, The Tribute of Children, Circa 1514</i><br><br>Which of the following characteristics of the Ottoman Empire best explains what the author describes in the passage?</p>`,
choices: [
"The Ottoman Sultan was trying to reinstate the system of taxation in the rural areas",
"The Ottoman Empire was one of the strongest militaries in Eurasia, which made them engage in wars in Eastern Europe",
"The Ottoman Empire was a cosmopolitan society in which all religions were tolerated",
"The Ottoman devshirme system of recruiting and converting Christian subjects to Islam and training them for service as soldiers and bureaucrats"
],
correctAnswer: 3,
hint: "Focus on what the passage is saying.",
explanation: "The correct answer is (D). This passage focuses on how the Ottomans recruited Christian subjects, converted them into Muslims, and trained them for service. Answer (D) describes the main characteristic mentioned."
},
{
question: `<p><strong>Use the passage below to help answer the following question:</strong><br>“About a century before the capture of Constantinople, when Amurath I was on the throne, his vizier suggested to him that he had a right not only to one-fifth of the spoils of battle, but also to one-fifth of the captives. ‘Let officers be stationed at Gallipoli,’ he said, ‘and as the Christians pass by, let them choose the fairest and strongest of the Christian boys to become your soldiers.’ Thus was formed the famous corps of the Janizaries. To keep it up, the agents of the sultan went once in four years to all the Christian villages under Turkish control. Every boy between six and nine years of age must be brought before them, and the agents carried away one-fifth of the number, carefully selecting the strongest and most intelligent.

The advice of the vizier was followed; the edict was proclaimed; many thousands of the European captives were educated in the Mohammedan religion and arms... Teachers come every morning, who remain with them until evening, and teach them to read and write. Those who have performed hard labor are made Janizaries. Those who are educated in the seraglios (living quarters) become spahis (cavalry) or higher officers of state.”<br>
<i>—James L. Ludlow, The Tribute of Children, Circa 1514</i><br><br>The author’s statement in the second paragraph that instructors “teach them to read and write” most directly refers to the Ottoman policy of</p>`,
choices: [
"Educating the converts on Islam and the Koran so they could become government officials",
"Preventing Christian men that were captured from obtaining positions of high status in their government",
"Paying for inclusive schools that are welcoming of all religions with funds precluded from taxes",
"Promoting a literacy movement for the religious minorities within the empire"
],
correctAnswer: 0,
hint: "Consider why the Ottomans would invest in educating these boys after capturing them. What role might literacy play in shaping their loyalty or future responsibilities?", 
explanation: "The correct answer is (A). The passage states, “Teachers come every morning, who remain with them until evening, and teach them to read and write.” This refers to the practices of teaching these captured men to read and write so that they would have knowledge of Islam and the Koran."
},
{
question: `<p><strong>Use the passage below to help answer the following question:</strong><br>“About a century before the capture of Constantinople, when Amurath I was on the throne, his vizier suggested to him that he had a right not only to one-fifth of the spoils of battle, but also to one-fifth of the captives. ‘Let officers be stationed at Gallipoli,’ he said, ‘and as the Christians pass by, let them choose the fairest and strongest of the Christian boys to become your soldiers.’ Thus was formed the famous corps of the Janizaries. To keep it up, the agents of the sultan went once in four years to all the Christian villages under Turkish control. Every boy between six and nine years of age must be brought before them, and the agents carried away one-fifth of the number, carefully selecting the strongest and most intelligent.

The advice of the vizier was followed; the edict was proclaimed; many thousands of the European captives were educated in the Mohammedan religion and arms... Teachers come every morning, who remain with them until evening, and teach them to read and write. Those who have performed hard labor are made Janizaries. Those who are educated in the seraglios (living quarters) become spahis (cavalry) or higher officers of state.”<br>
<i>—James L. Ludlow, The Tribute of Children, Circa 1514</i><br><br>The process described by the author in the passage is best seen as an early example of which of the following?</p>`,
choices: [
"The rapid expansion of the Ottoman Empire as a result of Suleiman’s conquests",
"The way in which Christian boys would be converted into Islam and become a member of the the Ottoman bureaucracy",
"The early formations of a Janissary corps independent of the Ottoman Sultans",
"The spread of religious diversity within the eastern territories of the Ottoman Empire"
],
correctAnswer: 1,
hint: "Focus on what happens to the Christian boys after they are taken—how are they transformed, and what roles do they later serve in?",
explanation: "The correct answer is (B). This passage does not make mention of the expansion of the Ottoman Empire or that the Janissary Corps were independent of the Ottoman Sultans. It also does not show a society that advocated for the spread of religious diversity."
},
{
question: `<p><strong>Use the image below to answer the following question</strong><br><img src="https://i.ibb.co/bMTrWjmM/Screen-Shot-2025-07-14-at-8-51-19-PM.png" width="400"><br>Which of the answers below best describes the actions taken by the Spanish in response to the events depicted in the image above?</p>`,
choices: [
"The formation of democratic nations in Latin America",
"The construction of the Sun Temple",
"The Spanish conquistadors burning the Aztec manuscripts",
"The use of human sacrifice at Tikal"
],
correctAnswer: 2,
hint: "Think about how the Spanish reacted to indigenous religious practices they considered unacceptable or threatening to their own beliefs.",
explanation: "The correct answer is (C) because it most directly shows a critique of the practice of human sacrifice as shown in the image. The Spanish conquistadors burning the Aztec manuscripts is a direct reaction to those sacrifices."
},
  {
    question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
    “O people of the faith, know that I am God’s shadow on earth. I am the protector of the faith and sword against heresy. As Solomon judged among his people, so too shall I, with God’s wisdom, guard the believers and crush the hypocrites. The empire is a trust, and I, the Sultan, will not waver in delivering justice to the high and low alike.”<br><br>
    —Excerpt from a Friday sermon (khutbah) delivered in the name of Sultan Suleiman I, 16th century Ottoman Empire<br><br>
    Which of the following best describes how the Ottoman Empire legitimized political authority as demonstrated in this sermon?</p>`,
    choices: [
      "By presenting the Sultan as a descendant of Muhammad and rightful caliph of all Muslims",
      "By invoking divine guidance and linking the Sultan’s rule to religious and historical figures",
      "By portraying the Sultan as a constitutional monarch ruling by consensus",
      "By rejecting the authority of religious institutions in favor of secular rule"
    ],
    correctAnswer: 1,
    hint: "Focus on how the Sultan is presented as divinely guided and morally responsible.",
    explanation: `<p>The correct answer is <strong>(B)</strong>. The khutbah emphasizes the Sultan as God's shadow and compares him to Solomon, a biblical and Qur'anic figure associated with divine wisdom and justice. This aligns with how many Islamic rulers, particularly in the Ottoman Empire, used religion and historical continuity to legitimize their rule. The Ottoman sultans did not claim direct descent from Muhammad, nor was their rule secular or based on constitutionalism during this era.</p>`
  },

  {
    question: `<p>Which of the following strategies did both the Mughal and Ottoman empires use most effectively to maintain centralized control over their multiethnic populations in the 16th and 17th centuries?</p>`,
    choices: [
      "Encouraging the widespread conversion of non-Muslim populations to Islam through forced religious campaigns",
      "Promoting local autonomy and avoiding central government intervention in distant regions",
      "Incorporating local elites into administrative structures and offering religious tolerance to maintain loyalty",
      "Relocating ethnic minorities to newly conquered territories to avoid rebellion"
    ],
    correctAnswer: 2,
    hint: "Think about the Mughal use of zamindars and the Ottoman millet system.",
    explanation: `<p>The correct answer is <strong>(C)</strong>. Both empires successfully managed religious and ethnic diversity by adopting policies of pragmatic tolerance. The Mughals allowed Hindu elites to serve as zamindars (local tax collectors) and promoted policies like Akbar’s syncretic Din-i-Ilahi. The Ottomans used the millet system to grant religious communities autonomy in exchange for loyalty and taxes. This helped maintain stability across vast and diverse territories.</p>`
  },

  {
    question: `<p><strong>Use the passage below to answer the question.</strong><br><br>
    “When the Emperor of the Great Qing visits the southern provinces, the roads are cleared and officials kneel for hours. Villagers build shrines to commemorate his presence, even though he is Manchu and we are Han. His mandate is proclaimed with rituals and banners, and poems are composed to celebrate his virtue and Heaven’s favor.”<br><br>
    —Han Chinese scholar writing during the reign of Emperor Qianlong, 18th century<br><br>
    The events described in the passage best illustrate which of the following methods used by Qing emperors to legitimize their rule?</p>`,
    choices: [
      "Reliance on hereditary succession laws passed down from the Yuan Dynasty",
      "Appealing to Confucian ideals and ritual practices to unify Han and Manchu populations",
      "Enforcing cultural conformity by requiring all Chinese citizens to learn the Manchu language",
      "Delegating rule to Buddhist monks to accommodate local traditions"
    ],
    correctAnswer: 1,
    hint: "Focus on how the Manchu used Chinese cultural traditions to gain legitimacy from the Han majority.",
    explanation: `<p>The correct answer is <strong>(B)</strong>. The Qing dynasty, though Manchu in origin, actively employed Confucian rituals, sponsored classical education, and adopted Chinese customs to justify their rule. Ceremonial tours, Confucian temples, and the promotion of Confucian scholars like the author helped reinforce the idea that the Manchu emperors ruled with the Mandate of Heaven—just like native Chinese dynasties before them.</p>`
  },

  {
    question: `<p>Which of the following best explains how the Safavid Empire differed from both the Ottoman and Mughal empires in its approach to religion?</p>`,
    choices: [
      "The Safavid Empire was officially Sunni and embraced religious pluralism, unlike its rivals.",
      "The Safavid Empire was officially Shi'a and used Shi'a Islam as a unifying and distinguishing feature of the state.",
      "The Safavid Empire adopted Christianity as the state religion to appeal to European allies.",
      "The Safavid Empire officially separated church and state and avoided religious justifications for political authority."
    ],
    correctAnswer: 1,
    hint: "Think about which Islamic sect the Safavids promoted and how that set them apart.",
    explanation: `<p>The correct answer is <strong>(B)</strong>. The Safavid Empire was a Shi’a Islamic state, and its rulers promoted Shi’a Islam as a core aspect of imperial identity. This led to frequent conflict with the Sunni Ottomans. In contrast, the Mughals were Sunni but allowed for more religious diversity, and the Ottomans, while also Sunni, used the millet system to manage religious pluralism. The Safavids used religion not just as a unifying force internally but as a means of distinguishing themselves geopolitically.</p>`
  },

  {
    question: `<p><strong>Use the primary source excerpt below to answer the question.</strong><br><br>
    “His Majesty has decreed that the Jesuits may construct a church in Agra. Let it be known that while I do not accept their claims as superior to our own faith, we must show tolerance toward all those who seek the truth, for truth is not the property of one community alone.”<br><br>
    —Edict attributed to Emperor Akbar, Mughal Empire, late 16th century<br><br>
    What broader political objective is reflected in Akbar’s decree, as shown in the passage?</p>`,
    choices: [
      "His effort to unify the Mughal Empire through religious toleration and cross-cultural engagement",
      "His reliance on European allies to help him suppress regional rebellions",
      "His rejection of Islam in favor of Christianity as a method of strengthening foreign diplomacy",
      "His attempt to convert the majority of his empire to a syncretic religion using state force"
    ],
    correctAnswer: 0,
    hint: "Akbar’s policies were designed to foster stability in a diverse population.",
    explanation: `<p>The correct answer is <strong>(A)</strong>. Akbar is well-known for his policy of religious tolerance and curiosity, which included hosting religious debates, inviting Jesuits to his court, and developing the syncretic Din-i-Ilahi. His goal was to create political cohesion across the diverse population of the Mughal Empire, which included Hindus, Muslims, Christians, and others. The edict illustrates his pragmatic, pluralistic approach to governance.</p>`
  },
{
    question: `<p><strong>Use the following excerpt to answer the question.</strong><br><br>
    “We, Shah Abbas the Great, by the grace of Allah, decree that the Ulama shall instruct the faithful in the ways of the Twelve Imams. Let no man teach contrary to the truth of Shi’a Islam, for it is our duty to protect the faith and purge the land of heresy.”<br>
    —Royal decree, Safavid Persia, early 17th century<br><br>
    Based on this source, which of the following best describes a method the Safavid state used to unify its empire?</p>`,
    choices: [
      "Encouraging trade with the Ottomans to spread Persian culture",
      "Mandating the exclusive teaching of Sunni orthodoxy in all madrasas",
      "Promoting Shi’a Islam as the official doctrine through religious education and enforcement",
      "Supporting missionary campaigns in Europe to expand Shi’a influence"
    ],
    correctAnswer: 2,
    hint: "Think about what version of Islam the Safavids promoted and how they used it.",
    explanation: `<p><strong>(C)</strong> is correct. The Safavids used Shi’a Islam to centralize authority, unify the Persian population, and distinguish themselves from Sunni neighbors like the Ottomans. The excerpt explicitly states that only Shi’a Islam should be taught, reflecting state control of religious doctrine.</p>`
  },

  {
    question: `<p>Which of the following best explains how the Mughal Empire under Akbar and the Ottoman Empire under Suleiman both exemplified methods of state-building in the early modern era?</p>`,
    choices: [
      "Both used forced religious conversion to unify diverse empires.",
      "Both rejected Islamic law in favor of purely secular systems.",
      "Both codified laws and tolerated diverse religious communities to legitimize their power.",
      "Both excluded non-Muslims from positions of political influence."
    ],
    correctAnswer: 2,
    hint: "Look at legal reform and religion in both empires.",
    explanation: `<p><strong>(C)</strong> is correct. Suleiman the Magnificent codified Ottoman law (Kanun) while preserving Sharia, and Akbar implemented policies like Sulh-i-kul (universal tolerance) while also maintaining central authority. Both empires allowed religious minorities some autonomy, reinforcing imperial cohesion and legitimacy.</p>`
  },

  {
    question: `<p><strong>Use the passage below to answer the question.</strong><br><br>
    “They say that in the great capital of Isfahan, the King prays with the common people, surrounded by nobles, clerics, and guards. He enforces the faith of Ali and honors the memory of Husayn. All praise be to him for protecting us from the tyranny of the Sunnis.”<br>
    —Anonymous traveler’s letter from Safavid Persia, c. 1650<br><br>
    What does the passage suggest about the relationship between religion and state in Safavid Persia?</p>`,
    choices: [
      "Religion was kept entirely separate from governance.",
      "Sunni Islam was the dominant and official faith of the empire.",
      "The Safavid ruler promoted Shi’a Islam as a tool of both political and spiritual authority.",
      "Religious practices were handled by village councils with no state involvement."
    ],
    correctAnswer: 2,
    hint: "The Shah is seen praying publicly and reinforcing one sect's dominance.",
    explanation: `<p><strong>(C)</strong> is correct. The Safavids not only declared Shi’a Islam the state religion but used it as a tool of legitimacy and national identity, especially in contrast to their Sunni rivals (like the Ottomans). This traveler’s note emphasizes the king’s active public religious role.</p>`
  },

  {
    question: `<p>What was one primary strategy the Qing Dynasty used to consolidate power over a large and ethnically diverse empire?</p>`,
    choices: [
      "Forcibly converting non-Manchus to Tibetan Buddhism",
      "Expanding the civil service exam and embracing Confucian traditions",
      "Replacing Chinese bureaucrats with Mongol warlords",
      "Creating a parliament made up of all ethnic minorities"
    ],
    correctAnswer: 1,
    hint: "The Manchus were not Chinese but still adopted what kind of political structure?",
    explanation: `<p><strong>(B)</strong> is correct. The Qing emperors—though Manchu—adopted Confucian rituals and expanded the civil service exam to promote loyalty among the Han Chinese majority. This helped maintain stability and facilitated imperial control over a vast population.</p>`
  },

  {
    question: `<p><strong>Use the following excerpt to answer the question.</strong><br><br>
    “We bow to His Majesty, the Padishah of the Ottoman lands, whose word is law and whose justice binds all people. It is by his firman that our taxes are collected, our disputes are settled, and our security is ensured, whether Christian, Jew, or Muslim.”<br>
    —Petition by a Greek Orthodox patriarch to an Ottoman court, 17th century<br><br>
    The passage best illustrates which characteristic of Ottoman imperial administration?</p>`,
    choices: [
      "Complete religious uniformity enforced by the state",
      "A centralized legal system coupled with religious tolerance through the millet system",
      "Forced conversion of Christians and Jews into Islam",
      "A military regime that rejected court systems in favor of violence"
    ],
    correctAnswer: 1,
    hint: "The millet system allowed communities to govern themselves religiously. Think legal autonomy.",
    explanation: `<p><strong>(B)</strong> is correct. This passage reflects the millet system, a hallmark of Ottoman rule. Religious communities like Greek Orthodox Christians were allowed internal legal autonomy under their own religious leaders but still owed allegiance and taxes to the Sultan, who was seen as the ultimate authority.</p>`
  },

  {
    question: `<p>What long-term effect did Emperor Akbar’s policies of religious tolerance have on the Mughal Empire?</p>`,
    choices: [
      "They led to widespread rebellion and rapid decline due to weakened Islamic identity.",
      "They helped integrate a diverse population and stabilize Mughal rule over a multiethnic empire.",
      "They resulted in conversion of most Hindus to Islam through subtle coercion.",
      "They forced Europeans out of Mughal territory due to restrictions on Christianity."
    ],
    correctAnswer: 1,
    hint: "Akbar’s policies were aimed at bringing together Muslims, Hindus, Jains, and others.",
    explanation: `<p><strong>(B)</strong> is correct. Akbar’s promotion of interfaith dialogue and toleration was essential for managing the vast and diverse empire, particularly with a Hindu majority. These policies supported imperial legitimacy and allowed the Mughal state to endure during his reign.</p>`
  },

  {
    question: `<p><strong>Use the following description of a painting to answer the question.</strong><br><br>
    A 16th-century Mughal miniature painting shows Emperor Jahangir seated on a golden throne, with a radiant halo around his head. Below him stand a Sufi saint, a Hindu Brahmin, and a Jesuit priest, all receiving gifts. An inscription reads: “The light of divine reason flows from the Emperor.”<br><br>
    What does the artwork most clearly suggest about Mughal imperial ideology during Jahangir’s reign?</p>`,
    choices: [
      "Jahangir saw himself as an equal among world religions and declined all state rituals.",
      "The Mughal Empire was controlled by European missionaries who dictated religious policy.",
      "Jahangir promoted an image of universal kingship rooted in spiritual wisdom and religious inclusivity.",
      "Religious minorities were excluded from imperial favor and punished through taxation."
    ],
    correctAnswer: 2,
    hint: "Focus on symbols like the halo, throne, and religious diversity depicted.",
    explanation: `<p><strong>(C)</strong> is correct. Mughal emperors, especially Akbar and Jahangir, cultivated images of themselves as spiritually enlightened rulers above sectarian divisions. This painting reflects the ideology of divine kingship combined with tolerance, diplomacy, and multi-faith legitimacy.</p>`
  },
{
    question: `<p><strong>Use the following excerpt to answer the question.</strong><br><br>
    “We, Shah Abbas the Great, by the grace of Allah, decree that the Ulama shall instruct the faithful in the ways of the Twelve Imams. Let no man teach contrary to the truth of Shi’a Islam, for it is our duty to protect the faith and purge the land of heresy.”<br>
    —Royal decree, Safavid Persia, early 17th century<br><br>
    Based on this source, which of the following best describes a method the Safavid state used to unify its empire?</p>`,
    choices: [
      "Encouraging trade with the Ottomans to spread Persian culture",
      "Mandating the exclusive teaching of Sunni orthodoxy in all madrasas",
      "Promoting Shi’a Islam as the official doctrine through religious education and enforcement",
      "Supporting missionary campaigns in Europe to expand Shi’a influence"
    ],
    correctAnswer: 2,
    hint: "Think about what version of Islam the Safavids promoted and how they used it.",
    explanation: `<p><strong>(C)</strong> is correct. The Safavids used Shi’a Islam to centralize authority, unify the Persian population, and distinguish themselves from Sunni neighbors like the Ottomans. The excerpt explicitly states that only Shi’a Islam should be taught, reflecting state control of religious doctrine.</p>`
  },

  {
    question: `<p>Which of the following best explains how the Mughal Empire under Akbar and the Ottoman Empire under Suleiman both exemplified methods of state-building in the early modern era?</p>`,
    choices: [
      "Both used forced religious conversion to unify diverse empires.",
      "Both rejected Islamic law in favor of purely secular systems.",
      "Both codified laws and tolerated diverse religious communities to legitimize their power.",
      "Both excluded non-Muslims from positions of political influence."
    ],
    correctAnswer: 2,
    hint: "Look at legal reform and religion in both empires.",
    explanation: `<p><strong>(C)</strong> is correct. Suleiman the Magnificent codified Ottoman law (Kanun) while preserving Sharia, and Akbar implemented policies like Sulh-i-kul (universal tolerance) while also maintaining central authority. Both empires allowed religious minorities some autonomy, reinforcing imperial cohesion and legitimacy.</p>`
  },

  {
    question: `<p><strong>Use the passage below to answer the question.</strong><br><br>
    “They say that in the great capital of Isfahan, the King prays with the common people, surrounded by nobles, clerics, and guards. He enforces the faith of Ali and honors the memory of Husayn. All praise be to him for protecting us from the tyranny of the Sunnis.”<br>
    —Anonymous traveler’s letter from Safavid Persia, c. 1650<br><br>
    What does the passage suggest about the relationship between religion and state in Safavid Persia?</p>`,
    choices: [
      "Religion was kept entirely separate from governance.",
      "Sunni Islam was the dominant and official faith of the empire.",
      "The Safavid ruler promoted Shi’a Islam as a tool of both political and spiritual authority.",
      "Religious practices were handled by village councils with no state involvement."
    ],
    correctAnswer: 2,
    hint: "The Shah is seen praying publicly and reinforcing one sect's dominance.",
    explanation: `<p><strong>(C)</strong> is correct. The Safavids not only declared Shi’a Islam the state religion but used it as a tool of legitimacy and national identity, especially in contrast to their Sunni rivals (like the Ottomans). This traveler’s note emphasizes the king’s active public religious role.</p>`
  },

  {
    question: `<p>What was one primary strategy the Qing Dynasty used to consolidate power over a large and ethnically diverse empire?</p>`,
    choices: [
      "Forcibly converting non-Manchus to Tibetan Buddhism",
      "Expanding the civil service exam and embracing Confucian traditions",
      "Replacing Chinese bureaucrats with Mongol warlords",
      "Creating a parliament made up of all ethnic minorities"
    ],
    correctAnswer: 1,
    hint: "The Manchus were not Chinese but still adopted what kind of political structure?",
    explanation: `<p><strong>(B)</strong> is correct. The Qing emperors—though Manchu—adopted Confucian rituals and expanded the civil service exam to promote loyalty among the Han Chinese majority. This helped maintain stability and facilitated imperial control over a vast population.</p>`
  },

  {
    question: `<p><strong>Use the following excerpt to answer the question.</strong><br><br>
    “We bow to His Majesty, the Padishah of the Ottoman lands, whose word is law and whose justice binds all people. It is by his firman that our taxes are collected, our disputes are settled, and our security is ensured, whether Christian, Jew, or Muslim.”<br>
    —Petition by a Greek Orthodox patriarch to an Ottoman court, 17th century<br><br>
    The passage best illustrates which characteristic of Ottoman imperial administration?</p>`,
    choices: [
      "Complete religious uniformity enforced by the state",
      "A centralized legal system coupled with religious tolerance through the millet system",
      "Forced conversion of Christians and Jews into Islam",
      "A military regime that rejected court systems in favor of violence"
    ],
    correctAnswer: 1,
    hint: "The millet system allowed communities to govern themselves religiously. Think legal autonomy.",
    explanation: `<p><strong>(B)</strong> is correct. This passage reflects the millet system, a hallmark of Ottoman rule. Religious communities like Greek Orthodox Christians were allowed internal legal autonomy under their own religious leaders but still owed allegiance and taxes to the Sultan, who was seen as the ultimate authority.</p>`
  },

  {
    question: `<p>What long-term effect did Emperor Akbar’s policies of religious tolerance have on the Mughal Empire?</p>`,
    choices: [
      "They led to widespread rebellion and rapid decline due to weakened Islamic identity.",
      "They helped integrate a diverse population and stabilize Mughal rule over a multiethnic empire.",
      "They resulted in conversion of most Hindus to Islam through subtle coercion.",
      "They forced Europeans out of Mughal territory due to restrictions on Christianity."
    ],
    correctAnswer: 1,
    hint: "Akbar’s policies were aimed at bringing together Muslims, Hindus, Jains, and others.",
    explanation: `<p><strong>(B)</strong> is correct. Akbar’s promotion of interfaith dialogue and toleration was essential for managing the vast and diverse empire, particularly with a Hindu majority. These policies supported imperial legitimacy and allowed the Mughal state to endure during his reign.</p>`
  },

  {
    question: `<p><strong>Use the following image of a painting to answer the question.</strong><br><img src="https://i.ibb.co/rKRvDJDp/Screen-Shot-2025-07-14-at-9-09-39-PM.png" width="400"><br>
    <i>A 16th-century Mughal miniature painting shows Emperor Jahangir seated on a golden throne, with a radiant halo around his head. Below him stand a Sufi saint, a Hindu Brahmin, and a Jesuit priest, all receiving gifts. An inscription reads: “The light of divine reason flows from the Emperor.”<i><br><br>
    What does the artwork most clearly suggest about Mughal imperial ideology during Jahangir’s reign?</p>`,
    choices: [
      "Jahangir saw himself as an equal among world religions and declined all state rituals.",
      "The Mughal Empire was controlled by European missionaries who dictated religious policy.",
      "Jahangir promoted an image of universal kingship rooted in spiritual wisdom and religious inclusivity.",
      "Religious minorities were excluded from imperial favor and punished through taxation."
    ],
    correctAnswer: 2,
    hint: "Focus on symbols like the halo, throne, and religious diversity depicted.",
    explanation: `<p><strong>(C)</strong> is correct. Mughal emperors, especially Akbar and Jahangir, cultivated images of themselves as spiritually enlightened rulers above sectarian divisions. This painting reflects the ideology of divine kingship combined with tolerance, diplomacy, and multi-faith legitimacy.</p>`
  },
 {
    question: `<p><strong>Use the passage below to help answer the following question:</strong><br>"The vast Mughal Empire was composed of a variety of peoples—Hindus, Muslims, Sikhs—and yet under the reign of Akbar, there was an effort to incorporate all of these groups into a centralized bureaucratic system. He eliminated the jizya, a tax on non-Muslims, and hosted regular discussions in his House of Worship where religious leaders of different faiths were invited to debate theology and philosophy."<br><i>—Based on a synthesis of primary accounts of Akbar’s rule, circa late 16th century</i><br><br>The actions described in the passage best demonstrate which strategy used by rulers to maintain and legitimize their power in land-based empires between 1450–1750?</p>`,
    choices: [
      "The development of maritime trade networks to secure naval dominance",
      "The use of monumental architecture to glorify imperial rule",
      "The implementation of religious tolerance and syncretism to unify diverse populations",
      "The repression of minority groups through military conquest"
    ],
    correctAnswer: 2,
    hint: "Focus on Akbar’s approach to diverse religious communities within the Mughal Empire.",
    explanation: `<p>The correct answer is <strong>(C)</strong>. Akbar’s decision to abolish the jizya tax and create a House of Worship where interfaith dialogue occurred shows his use of religious tolerance to unify his diverse empire. This policy helped legitimize his rule among non-Muslims and foster stability. Options (A), (B), and (D) refer to other imperial strategies but do not match the specific details of the passage.</p>`
  },
  {
    question: `<p>In the Safavid Empire under Shah Abbas I, which of the following best explains how religion was used to legitimize political authority?</p>`,
    choices: [
      "Shah Abbas enforced Sunni orthodoxy across the empire",
      "He embraced Catholic missionaries to appease European powers",
      "He made Twelver Shi'ism the official state religion and used it to unify the population",
      "He permitted complete religious freedom to prevent civil unrest"
    ],
    correctAnswer: 2,
    hint: "What branch of Islam did the Safavids promote?",
    explanation: `<p>The correct answer is <strong>(C)</strong>. Shah Abbas I promoted Twelver Shi’ism as a central aspect of Safavid identity, distinguishing his empire from the Sunni Ottomans. This religious policy helped legitimize his authority and centralize control. Option (A) incorrectly refers to Sunni Islam, and options (B) and (D) are not representative of Safavid religious policy.</p>`
  },
  {
    question: `<p><strong>Use the passage below to help answer the following question:</strong><br>"They took young boys from the Christian villages, converted them, and trained them to become the most loyal soldiers and administrators of the Sultan. These Janissaries owed everything to him, for they had been raised by his command, educated in the arts of war and statecraft, and kept apart from the temptations of ordinary life."<br><i>—Ottoman chronicler, early 17th century</i><br><br>Which imperial strategy is best demonstrated in the passage above?</p>`,
    choices: [
      "The use of coerced military labor to maintain elite warrior status",
      "The creation of bureaucratic elites through state-sponsored education and loyalty programs",
      "The enforcement of trade monopolies to suppress European competition",
      "The expansion of civil service examinations modeled after Chinese dynasties"
    ],
    correctAnswer: 1,
    hint: "Focus on the Janissary system and the idea of loyalty to the state over kin.",
    explanation: `<p>The correct answer is <strong>(B)</strong>. The Janissary system involved recruiting young Christian boys through the devshirme, converting them to Islam, and training them as elite bureaucrats and soldiers loyal to the Sultan. This created a ruling class directly tied to the central government. Options (A), (C), and (D) do not match the content or structure described in the source.</p>`
  },
  {
    question: `<p>Which of the following statements most accurately describes how the Qing (Manchu) rulers maintained their legitimacy after conquering China?</p>`,
    choices: [
      "They eradicated all Han cultural practices to impose full Manchu rule",
      "They rejected the civil service system in favor of a new military meritocracy",
      "They adopted Confucian rituals and maintained traditional Chinese institutions",
      "They divided the empire into Islamic, Buddhist, and Daoist provinces"
    ],
    correctAnswer: 2,
    hint: "Think about how the Qing gained acceptance from the Chinese majority.",
    explanation: `<p>The correct answer is <strong>(C)</strong>. The Qing emperors, despite being ethnically Manchu, adopted Chinese Confucian rituals and maintained bureaucratic institutions such as the civil service exams to gain legitimacy. This approach helped them rule over a largely Han Chinese population. Options (A), (B), and (D) are historically inaccurate or exaggerated.</p>`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question:</strong><br>"He alone, the king of kings, rules by divine favor... From Isfahan to Tabriz, from the Caucasus to the shores of the Persian Gulf, the law of Ali and the wisdom of the imams are enforced, for Shah Abbas the Great is their shadow on earth."<br><i>—Safavid inscription, early 1600s</i><br><br>What is the most significant idea conveyed by the inscription above about the nature of political authority in the Safavid Empire?</p>`,
    choices: [
      "That religious leaders had total power and the Shah was symbolic only",
      "That the legitimacy of the Shah was rooted in religious authority and divine favor",
      "That the Safavid Empire encouraged pluralistic governance by multiple councils",
      "That divine kingship was inherited through Sunni caliphs from the Abbasid dynasty"
    ],
    correctAnswer: 1,
    hint: "Focus on the phrases 'king of kings' and 'shadow on earth.'",
    explanation: `<p>The correct answer is <strong>(B)</strong>. The inscription emphasizes the Shah’s role as a divine ruler and enforcer of Shia Islam. This linkage between political and religious legitimacy was central to Safavid ideology. Options (A), (C), and (D) misrepresent the religious structure of the Safavid Empire.</p>`
  },
  {
    question: `<p>In what way did monumental architecture play a key role in legitimizing the rule of Mughal emperors like Shah Jahan?</p>`,
    choices: [
      "It enabled mass production of religious texts for public education",
      "It visually demonstrated the wealth, power, and religious devotion of the emperor",
      "It allowed the emperor to communicate legal codes across the empire",
      "It facilitated direct military control over rebellious provinces"
    ],
    correctAnswer: 1,
    hint: "Think of buildings like the Taj Mahal or large mosques in Delhi and Agra.",
    explanation: `<p>The correct answer is <strong>(B)</strong>. Shah Jahan commissioned monumental buildings like the Taj Mahal and Jama Masjid not only as religious or funerary monuments but also as visual symbols of imperial splendor and religious devotion. These projects were political tools used to impress both domestic and foreign audiences. Options (A), (C), and (D) are not relevant to the architectural strategies of the Mughals.</p>`
  },
{
    question: `<p><strong>Use the passage below to answer the question:</strong><br><br>
    “Religious tolerance is good policy, for the Almighty is not pleased with the blood of innocents. Let temples stand, let churches sing, let mosques call to prayer. All faiths serve the same God, even if by different names.”<br>
    —Attributed to Emperor Akbar, Mughal Empire, from the Akbarnama (16th century)<br><br>
    Based on the excerpt, which of the following policies most directly reflects the religious outlook of the Mughal emperor Akbar?</p>`,
    choices: [
      "Forbidding Christians and Hindus from entering the Mughal capital of Fatehpur Sikri",
      "Implementing jizya taxes on all non-Muslims to strengthen Islamic supremacy",
      "Abolishing jizya taxes and promoting interfaith dialogue to unify his diverse subjects",
      "Mandating conversion to Islam as a condition for government service"
    ],
    correctAnswer: 2,
    hint: "Akbar's policies promoted coexistence rather than forced conversion or taxation.",
    explanation: `<p><strong>(C)</strong> is correct. Akbar famously abolished the jizya tax on non-Muslims and welcomed representatives of different faiths to his court for philosophical and religious discussions. The quote reflects his pluralistic vision for governance in the Mughal Empire.</p>`
  },


  {
    question: `<p>Which of the following best describes a key difference between the political strategies of the Safavid and Ottoman Empires during the 16th and 17th centuries?</p>`,
    choices: [
      "The Ottomans embraced Shi’a Islam to unify their state, while the Safavids remained secular.",
      "The Safavids promoted religious unity by enforcing Shi’a Islam, while the Ottomans allowed religious pluralism through the millet system.",
      "The Safavids embraced Protestant missionaries to undermine Ottoman rule, while the Ottomans persecuted all Christian sects.",
      "The Ottomans and Safavids both excluded religious leaders from politics to maintain stability."
    ],
    correctAnswer: 1,
    hint: "Think about how religious tolerance varied between these empires.",
    explanation: `<p><strong>(B)</strong> is correct. The Safavid Empire was a Shi’a theocracy that enforced a single religious doctrine, while the Ottoman Empire, though Sunni, allowed religious minorities to govern their own affairs through the millet system. This difference was critical in shaping political control and internal unity.</p>`
  },

  {
    question: `<p>Which of the following accurately describes a strategy used by Qing rulers to consolidate and maintain their authority in China between 1600 and 1800?</p>`,
    choices: [
      "Imposing Confucian rituals and dress codes on non-Han peoples like the Mongols and Tibetans",
      "Eliminating Chinese administrative systems in favor of Manchu-only bureaucracy",
      "Banning the civil service exam to weaken Confucian scholars' influence",
      "Adopting Chinese cultural practices, including Confucian principles, to legitimize their rule among Han Chinese"
    ],
    correctAnswer: 3,
    hint: "The Manchus ruled a Chinese population. How did they maintain legitimacy?",
    explanation: `<p><strong>(D)</strong> is correct. The Qing dynasty, though founded by non-Han Manchus, adopted Confucian rituals, upheld traditional Chinese bureaucratic systems like the civil service exam, and maintained continuity with past dynasties to win support and stabilize their empire.</p>`
  },

  {
    question: `<p><strong>Use the passage below to answer the question:</strong><br><br>
    “All glory belongs to Allah and his representative, the Shah. Let the Friday sermons mention only the Twelve Imams. The Sunni doctrine is false and must not be taught in any madrasas of Persia.”<br>
    —Safavid cleric’s proclamation, 17th century<br><br>
    Which of the following best describes the historical context of this proclamation?</p>`,
    choices: [
      "The Safavid Empire attempted to create religious unity by forcefully promoting Shi’a Islam and suppressing Sunni practices.",
      "Sunni Islam was the official religion of the Safavid Empire, and this edict reflects rebellion.",
      "The Ottomans and Safavids shared religious doctrines and supported theological cooperation.",
      "Safavid rulers gave complete religious freedom to their subjects, including Sunnis and Christians."
    ],
    correctAnswer: 0,
    hint: "The Safavid Empire is known for enforcing one particular branch of Islam.",
    explanation: `<p><strong>(A)</strong> is correct. The Safavids declared Shi’a Islam the official state religion and actively suppressed Sunni religious practices to differentiate themselves from the Sunni Ottoman Empire. This edict illustrates that enforcement clearly.</p>`
  },

  {
    question: `<p>Why did the Ottoman Empire maintain a corps of enslaved soldiers known as Janissaries instead of using traditional tribal cavalry?</p>`,
    choices: [
      "Janissaries were free men who volunteered for elite status and commanded tribal loyalty.",
      "Janissaries were Christian boys taken through the devshirme system, trained to serve the Sultan directly, making them more loyal than local tribal forces.",
      "The Janissaries were recruited from among Ottoman Muslim elites to ensure ideological purity.",
      "The Ottomans allowed tribal forces only in frontier territories to avoid urban disruption."
    ],
    correctAnswer: 1,
    hint: "Think about loyalty and centralization of military power.",
    explanation: `<p><strong>(B)</strong> is correct. The Janissary corps was created to centralize and professionalize the Ottoman military. By recruiting and converting young Christian boys loyal only to the Sultan, the Ottomans reduced reliance on tribal groups that could challenge central authority.</p>`
  },

  {
    question: `<p>In what way did religion contribute to the rivalry between the Safavid and Ottoman Empires during the 16th and 17th centuries?</p>`,
    choices: [
      "Both empires were Shi’a and allied against Sunni powers in Arabia.",
      "The Safavids were Sunni while the Ottomans were Christian.",
      "The Ottomans were Sunni Muslims and the Safavids were Shi’a Muslims, leading to sectarian conflict and mutual hostility.",
      "Religious beliefs played no role in imperial rivalries during this period."
    ],
    correctAnswer: 2,
    hint: "They were both Muslim but adhered to opposing sects.",
    explanation: `<p><strong>(C)</strong> is correct. Sectarian differences were central to the rivalry between the Sunni Ottomans and Shi’a Safavids. These religious divisions influenced warfare, diplomacy, and internal policy in both empires, with each seeking to delegitimize the other's religious claims.</p>`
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