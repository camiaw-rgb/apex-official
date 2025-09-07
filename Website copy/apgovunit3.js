const questions = [
{
    question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>
    “In … [certain] cases, immunities that are valid as against the federal government by force of the specific pledges of particular amendments have been found to be implicit in the concept of ordered liberty, and thus, through the Fourteenth Amendment, become valid as against the states."<br><br><i>Associate Justice Cardozo, majority opinion in Palko v. Connecticut (1937)</i><br><br>Which of the following constitutional principles is most directly reflected in the excerpt?</p>`,
    choices: [
      "Selective incorporation of the Bill of Rights through the Fourteenth Amendment",
      "Judicial review of legislative acts by the Supreme Court",
      "Equal protection of all citizens under the law",
      "Separation of powers between the federal and state governments"
    ],
    correctAnswer: 0,
    hint: "Think about how the Supreme Court applied federal protections to the states using the Fourteenth Amendment.",
    explanation: `<p><strong>Step 1:</strong> The quote explains that some federal rights, like those in the Bill of Rights, are extended to apply to the states through the Fourteenth Amendment.<br><br>
    <strong>Step 2:</strong> This process is known as <em>selective incorporation</em>, which means only certain rights deemed essential to "ordered liberty" are incorporated.<br><br>
    <strong>Step 3:</strong> Eliminate:<br>
    - Choice B refers to <em>judicial review</em>, which is not the focus here.<br>
    - Choice C refers to <em>equal protection</em>, which is part of the 14th Amendment but not the specific point of this quote.<br>
    - Choice D deals with federalism, not incorporation.<br><br>
    <strong>Correct answer: A; Selective incorporation uses the 14th Amendment to apply Bill of Rights protections to the states.</strong></p>`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>
    “In … [certain] cases, immunities that are valid as against the federal government by force of the specific pledges of particular amendments have been found to be implicit in the concept of ordered liberty, and thus, through the Fourteenth Amendment, become valid as against the states."<br><br><i>Associate Justice Cardozo, majority opinion in Palko v. Connecticut (1937)</i><br><br>Which of the following best describes the legal doctrine developed in <em>Palko v. Connecticut</em> (1937)?</p>`,
    choices: [
      "All rights in the Bill of Rights were immediately applicable to state governments after ratification.",
      "Only those rights considered fundamental to liberty are incorporated against the states.",
      "The double jeopardy clause was incorporated because it is essential to ordered liberty.",
      "The Fourteenth Amendment only protects citizens from federal abuses, not state laws."
    ],
    correctAnswer: 1,
    hint: "Palko rejected the idea of full incorporation. Focus on what types of rights were protected instead.",
    explanation: `<p><strong>Step 1:</strong> In <em>Palko</em>, the Supreme Court ruled that only rights considered “fundamental” to ordered liberty were incorporated via the 14th Amendment.<br><br>
    <strong>Step 2:</strong> The Court refused to apply the double jeopardy clause to the states in this case, arguing it was not a fundamental right.<br><br>
    <strong>Step 3:</strong> Eliminate:<br>
    - A is incorrect because not all rights were incorporated.<br>
    - C is false; the double jeopardy clause was specifically <em>not</em> incorporated in this case.<br>
    - D is incorrect because the 14th Amendment was used <em>to apply federal rights to the states</em>.<br><br>
    <strong>Correct answer: B — Palko established selective incorporation based on fundamental rights.</strong></p>`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>
    “In … [certain] cases, immunities that are valid as against the federal government by force of the specific pledges of particular amendments have been found to be implicit in the concept of ordered liberty, and thus, through the Fourteenth Amendment, become valid as against the states."<br><br><i>Associate Justice Cardozo, majority opinion in Palko v. Connecticut (1937)</i><br><br>Which of the following later Supreme Court cases directly contradicted the precedent established in <em>Palko v. Connecticut</em> (1937)?</p>`,
    choices: [
      "<em>Gideon v. Wainwright</em> (1963)",
      "<em>McDonald v. Chicago</em> (2010)",
      "<em>Benton v. Maryland</em> (1969)",
      "<em>Roe v. Wade</em> (1973)"
    ],
    correctAnswer: 2,
    hint: "Focus on which case reversed Palko's ruling on the double jeopardy clause.",
    explanation: `<p><strong>Step 1:</strong> <em>Palko</em> ruled that protection from double jeopardy was not a fundamental right and therefore not incorporated.<br><br>
    <strong>Step 2:</strong> <em>Benton v. Maryland</em> reversed that ruling in 1969, incorporating the Fifth Amendment protection against double jeopardy.<br><br>
    <strong>Step 3:</strong> Eliminate:<br>
    - A deals with the right to counsel.<br>
    - B involves gun rights and the Second Amendment.<br>
    - D is about abortion rights and privacy.<br><br>
    <strong>Correct answer: C — <em>Benton v. Maryland</em> (1969) overruled <em>Palko</em> by incorporating double jeopardy protection.</strong></p>`
  },
 {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “[T]he attending physician, in consultation with his patient, is free to determine, without regulation by the state, that, in his medical judgment, the patient’s pregnancy should be terminated. If that decision is reached, the judgment may be effectuated by an abortion free of interference by the State.”<br><br>
<i>Associate Justice Harry Blackmun, majority opinion in Roe v. Wade (1973)</i><br><br>Which of the following statements is most consistent with the author’s argument in this passage?</p>`,
    choices: [
      "The right to life, liberty, and property is more important than an implied right to privacy",
      "The Bill of Rights implies that there is a right to privacy that the government cannot infringe upon",
      "The Constitution does not give the federal government the right to regulate abortions, therefore that is a state’s responsibility",
      "The Tenth Amendment gives states the right to infringe on a person’s right to privacy for the sake of regulating moral behavior"
    ],
    correctAnswer: 1,
    hint: "This case is centered on an individual's implied rights from the Bill of Rights, not explicit powers given to the states or federal government.",
    explanation: `<p>The correct answer is: <strong>The Bill of Rights implies that there is a right to privacy that the government cannot infringe upon</strong>.</p>
    <p>In <i>Roe v. Wade</i> (1973), Justice Blackmun argued that a woman’s decision to terminate a pregnancy falls under a broader implied right to privacy protected by the Due Process Clause of the Fourteenth Amendment. This right, though not explicitly stated in the Constitution, was deemed “fundamental” and thus protected from government interference, especially during the early stages of pregnancy. The opinion emphasized the liberty of individuals—specifically doctors and patients—to make medical decisions without unnecessary state interference, thereby establishing a precedent that privacy includes decisions about bodily autonomy.</p>`
  },
{
  question: `<p>Which of the following scenarios would be considered a violation of the equal protection clause of the Fourteenth Amendment?</p>`,
  choices: [
    "A university establishes race-based quotas in their admission policy",
    "A college uses race as a factor in their admission policy",
    "The police inspects the contents of a backpack without a warrant",
    "The state refuses to provide a lawyer to someone who cannot afford one"
  ],
  correctAnswer: 0,
  hint: "Focus on what makes a policy discriminatory by design rather than flexible or holistic.",
  explanation: `<p>The Equal Protection Clause of the Fourteenth Amendment prohibits states from denying any person equal protection under the law. The Supreme Court has ruled in cases such as <em>Regents of the University of California v. Bakke</em> (1978) that strict race-based quotas in admissions policies are unconstitutional because they discriminate against individuals solely on the basis of race. This creates unequal treatment under the law. However, using race as one factor among many in a holistic review process, as in <em>Grutter v. Bollinger</em> (2003), has been upheld by the Court. Therefore, a quota system would violate the equal protection clause.</p>`
},
{
  question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>“As the quotations earlier in this opinion demonstrate, the inherent right of self-defense has been central to the Second Amendment right. The handgun ban [by the District of Columbia] amounts to a prohibition of an entire class of ‘arms’ that is overwhelmingly chosen by American society for that lawful purpose. The prohibition extends, moreover, to the home, where the need for defense of self, family, and property is most acute. Under any of the standards of scrutiny that we have applied to enumerated constitutional rights. . . banning from the home ‘the most preferred firearm in the nation to ‘keep’ and use for protection of one’s home and family, . . .would fail constitutional muster.’”<br><br><i>Associate Justice Antonin Scalia, majority opinion in District of Columbia v. Heller (2008)</i><br><br>Which of the following best summarizes the constitutional reasoning Justice Scalia uses to strike down the handgun ban?</p>`,
  choices: [
    "The Second Amendment guarantees the right to bear arms only within the context of a militia, and the handgun ban did not affect militia membership.",
    "The Second Amendment protects individual ownership of firearms for self-defense, particularly within the home, making a blanket handgun ban unconstitutional.",
    "The handgun ban was unconstitutional because Congress did not authorize it and it violated Article I powers.",
    "The Supreme Court ruled the handgun ban unconstitutional because it applied only to federal enclaves like Washington D.C. and not the states."
  ],
  correctAnswer: 1,
  hint: "Focus on the emphasis on self-defense and the home in the justification.",
  explanation: `<p>Justice Scalia’s majority opinion in <em>District of Columbia v. Heller</em> (2008) emphasized that the Second Amendment protects an individual’s right to possess firearms for traditionally lawful purposes, such as self-defense within the home. The Court found that a ban on handguns, which are commonly used for this purpose, violated that right. This marked a major clarification that the Second Amendment is not limited to militia service but includes private gun ownership for self-defense.</p>`
},
{
  question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>“As the quotations earlier in this opinion demonstrate, the inherent right of self-defense has been central to the Second Amendment right. The handgun ban [by the District of Columbia] amounts to a prohibition of an entire class of ‘arms’ that is overwhelmingly chosen by American society for that lawful purpose. The prohibition extends, moreover, to the home, where the need for defense of self, family, and property is most acute. Under any of the standards of scrutiny that we have applied to enumerated constitutional rights. . . banning from the home ‘the most preferred firearm in the nation to ‘keep’ and use for protection of one’s home and family, . . .would fail constitutional muster.’”<br><br><i>Associate Justice Antonin Scalia, majority opinion in District of Columbia v. Heller (2008)</i><br><br>Which of the following constitutional principles is most directly supported by the reasoning in <em>District of Columbia v. Heller</em> (2008)?</p>`,
  choices: [
    "Selective incorporation of the Second Amendment under the Fourteenth Amendment",
    "Federalism as a check on state-level firearm regulation",
    "The protection of individual liberties from government intrusion",
    "Judicial restraint in matters of public safety legislation"
  ],
  correctAnswer: 2,
  hint: "Think about which fundamental principle limits what laws the government can pass.",
  explanation: `<p>The reasoning in <em>District of Columbia v. Heller</em> (2008) reflects the principle that individual liberties are protected from government infringement. Justice Scalia’s opinion emphasized that the right to bear arms for self-defense is an individual liberty guaranteed by the Second Amendment. The ruling restricted the government’s ability to pass laws that would ban commonly used firearms like handguns, particularly in the home, where self-defense is paramount.</p>`
},
{
  question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>“As the quotations earlier in this opinion demonstrate, the inherent right of self-defense has been central to the Second Amendment right. The handgun ban [by the District of Columbia] amounts to a prohibition of an entire class of ‘arms’ that is overwhelmingly chosen by American society for that lawful purpose. The prohibition extends, moreover, to the home, where the need for defense of self, family, and property is most acute. Under any of the standards of scrutiny that we have applied to enumerated constitutional rights. . . banning from the home ‘the most preferred firearm in the nation to ‘keep’ and use for protection of one’s home and family, . . .would fail constitutional muster.’”<br><br><i>Associate Justice Antonin Scalia, majority opinion in District of Columbia v. Heller (2008)</i><br><br>How did the decision in <em>District of Columbia v. Heller</em> (2008) reinterpret the Second Amendment?</p>`,
  choices: [
    "It reaffirmed that the Second Amendment applied only to state-regulated militias and not to private citizens.",
    "It interpreted the Second Amendment as applying only to rifles and shotguns, not handguns.",
    "It interpreted the Second Amendment as protecting an individual's right to own firearms independent of militia service.",
    "It limited the Second Amendment by allowing federal gun restrictions in high-crime areas like Washington D.C."
  ],
  correctAnswer: 2,
  hint: "Focus on the key shift from collective to individual interpretation of gun rights.",
  explanation: `<p>In <em>District of Columbia v. Heller</em> (2008), the Supreme Court ruled for the first time that the Second Amendment protects an individual’s right to possess a firearm for lawful purposes, such as self-defense in the home. This marked a shift away from the earlier interpretation that tied the right to bear arms only to militia service. Justice Scalia's opinion emphasized that this individual right is not dependent on active membership in a state militia.</p>`
},
 {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    "As the quotations earlier in this opinion demonstrate, the inherent right of self-defense has been central to the Second Amendment right. The handgun ban [by the District of Columbia] amounts to a prohibition of an entire class of ‘arms’ that is overwhelmingly chosen by American society for that lawful purpose. The prohibition extends, moreover, to the home, where the need for defense of self, family, and property is most acute. Under any of the standards of scrutiny that we have applied to enumerated constitutional rights... banning from the home ‘the most preferred firearm in the nation to ‘keep’ and use for protection of one’s home and family... would fail constitutional muster.’<br><br>
    - Associate Justice Antonin Scalia, majority opinion in District of Columbia v. Heller (2008)</p>
    <p>Which of the following best describes the constitutional principle that was reinforced in the Heller decision?</p>`,
    choices: [
      "The federal government may regulate firearm possession in all cases under the Commerce Clause.",
      "The Second Amendment protects an individual's right to possess firearms for lawful purposes, such as self-defense.",
      "States may restrict access to all firearms, including those used for self-defense, in order to ensure public safety.",
      "The federal government may impose strict licensing requirements for gun ownership across all states."
    ],
    correctAnswer: 1,
    hint: "Think about how the Court framed the Second Amendment in relation to individual rights and home protection.",
    explanation: "In District of Columbia v. Heller (2008), the Supreme Court ruled that the Second Amendment protects an individual's right to possess firearms for traditionally lawful purposes such as self-defense within the home. This decision marked a major interpretation of the Second Amendment as applying to individual rights rather than solely to militias."
  },

  {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    "In … [certain] cases, immunities that are valid as against the federal government by force of the specific pledges of particular amendments have been found to be implicit in the concept of ordered liberty, and thus, through the Fourteenth Amendment, become valid as against the states."<br><br>
    - Associate Justice Cardozo, majority opinion in Palko v. Connecticut (1937). Source: Justia</p>
    <p>Which of the following best explains the impact of the doctrine discussed in the passage?</p>`,
    choices: [
      "It established that all rights in the Bill of Rights are immediately enforceable against the states.",
      "It restricted the ability of the Supreme Court to interpret the Fourteenth Amendment in future decisions.",
      "It laid the foundation for selective incorporation of certain rights from the Bill of Rights to apply to state governments.",
      "It declared that due process protections were limited to the federal level of government."
    ],
    correctAnswer: 2,
    hint: "Think about what happens when the Court decides a right is fundamental to ordered liberty.",
    explanation: "The Palko v. Connecticut decision introduced the concept of selective incorporation, where only rights deemed essential to 'ordered liberty' would be applied to the states through the Fourteenth Amendment's Due Process Clause. This paved the way for future cases that gradually incorporated most of the Bill of Rights."
  },

  {
    question: `<p>Which of the following accurately explains how the Supreme Court has interpreted the Establishment Clause of the First Amendment?</p>`,
    choices: [
      "It prohibits all expressions of religion in public schools, regardless of context.",
      "It requires the federal government to fund all religious institutions equally.",
      "It prevents the government from establishing an official religion or unduly favoring one religion over another.",
      "It grants the President the power to limit religious practice during national emergencies."
    ],
    correctAnswer: 2,
    hint: "Think about what the Establishment Clause is meant to prevent.",
    explanation: "The Establishment Clause prohibits the government from creating an official religion or showing preferential treatment toward one religion. The Supreme Court has consistently interpreted this clause as requiring a separation between church and state, especially in public institutions such as schools."
  },
{
    question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>
    “As the quotations earlier in this opinion demonstrate, the inherent right of self-defense has been central to the Second Amendment right. The handgun ban [by the District of Columbia] amounts to a prohibition of an entire class of ‘arms’ that is overwhelmingly chosen by American society for that lawful purpose. The prohibition extends, moreover, to the home, where the need for defense of self, family, and property is most acute. Under any of the standards of scrutiny that we have applied to enumerated constitutional rights. . . banning from the home ‘the most preferred firearm in the nation to ‘keep’ and use for protection of one’s home and family, . . .would fail constitutional muster.’”<br>
    -Associate Justice Antonin Scalia, majority opinion in <i>District of Columbia v. Heller</i> (2008)</p>
    <p>Which of the following best summarizes the Supreme Court’s reasoning in the excerpt?</p>`,
    choices: [
      "The Second Amendment only protects firearms that are not used by the military.",
      "Gun control laws may be upheld even if they violate the right to self-defense in the home.",
      "A complete ban on commonly used firearms for lawful purposes violates the Second Amendment.",
      "The right to self-defense is subordinate to public safety regulations imposed by the city."
    ],
    correctAnswer: 2,
    hint: "Focus on the significance of handguns as a commonly used means of self-defense and the importance of the home in that context.",
    explanation: `<p>The Supreme Court, in this landmark decision authored by Justice Scalia, emphasized that the Second Amendment protects the individual right to possess firearms that are commonly used for lawful purposes such as self-defense. The Court reasoned that the D.C. ban was unconstitutional because it amounted to a total prohibition on handguns, which are widely chosen by Americans for protection, especially within the home. The explanation reinforces that no level of constitutional scrutiny could uphold such a sweeping ban. The Court did not say all gun control laws are unconstitutional but highlighted the centrality of self-defense and the particular importance of protecting that right in one’s residence.</p>`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>
    “In … [certain] cases, immunities that are valid as against the federal government by force of the specific pledges of particular amendments have been found to be implicit in the concept of ordered liberty, and thus, through the Fourteenth Amendment, become valid as against the states.”<br>
    -Associate Justice Cardozo, majority opinion in <i>Palko v. Connecticut</i> (1937)</p>
    <p>Which of the following constitutional doctrines is most clearly reflected in the excerpt?</p>`,
    choices: [
      "Judicial restraint",
      "Incorporation doctrine",
      "Originalism",
      "Federal supremacy"
    ],
    correctAnswer: 1,
    hint: "Focus on how rights originally only protected at the federal level are extended to apply to the states.",
    explanation: `<p>Justice Cardozo's language in the Palko decision illustrates the incorporation doctrine. This doctrine applies select protections in the Bill of Rights to the states through the Due Process Clause of the Fourteenth Amendment. The phrase “implicit in the concept of ordered liberty” was used by the Court to explain why only certain rights were considered fundamental enough to be incorporated. While Palko itself was later overturned by <i>Benton v. Maryland</i> (1969), it was a foundational case that outlined the selective incorporation approach still used today to apply federal constitutional protections to state governments.</p>`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>
    “In every free government, the people must give their assent to the laws by which they are governed. This is the true criterion between a free government and an arbitrary one. The former are ruled by the will of the whole, expressed in any manner they may agree upon; the latter by the will of one, or a few. If the people are to give their assent to the laws, by persons chosen and appointed by them, the manner of the choice and the number chosen, must be such, as to possess, be disposed, and consequently qualified to declare the sentiments of the people; for if they do not know, or are not disposed to speak the sentiments of the people, the people do not govern, but the sovereignty is in a few. Now, in a large extended country, it is impossible to have a representation, possessing the sentiments, and of integrity, to declare the minds of the people, without having it so numerous and unwieldy, as to be subject in great measure to the inconveniency of a democratic government.”<br>
    -Brutus 1</p>
    <p>Which of the following best reflects Brutus’s concern in the excerpt?</p>`,
    choices: [
      "Federal judges should be elected to ensure they reflect the will of the people.",
      "A strong executive branch is needed to balance the legislative branch.",
      "Large republics struggle to create a truly representative government.",
      "The Articles of Confederation provided a more effective form of governance."
    ],
    correctAnswer: 2,
    hint: "Think about Brutus’s skepticism about the feasibility of representative democracy in a large nation.",
    explanation: `<p>Brutus 1 is a foundational Anti-Federalist paper that warns against the dangers of creating a strong centralized republic over a vast territory. Brutus argues that in a large republic, representatives cannot accurately reflect the diverse interests of their constituents, and the government will become distant and unaccountable. His concern is rooted in the belief that a smaller, more localized form of governance is better suited to preserving liberty. This critique contrasts with Madison’s view in Federalist 10, which defends a large republic as a safeguard against factionalism.</p>`
  },
 {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “As the quotations earlier in this opinion demonstrate, the inherent right of self-defense has been central to the Second Amendment right. The handgun ban [by the District of Columbia] amounts to a prohibition of an entire class of ‘arms’ that is overwhelmingly chosen by American society for that lawful purpose. The prohibition extends, moreover, to the home, where the need for defense of self, family, and property is most acute. Under any of the standards of scrutiny that we have applied to enumerated constitutional rights... banning from the home 'the most preferred firearm in the nation to 'keep' and use for protection of one's home and family, ...would fail constitutional muster.'”<br><br>
    - Associate Justice Antonin Scalia, majority opinion in <em>District of Columbia v. Heller</em> (2008)</p>
    <p>Which of the following constitutional principles is most clearly supported by the opinion in the excerpt?</p>`,
    choices: [
      "Judicial restraint in the interpretation of the Bill of Rights",
      "The expansion of federal authority in regulating commerce",
      "The protection of individual liberties from government infringement",
      "The application of stare decisis in maintaining precedent"
    ],
    correctAnswer: 2,
    hint: "Focus on what Justice Scalia emphasizes about the right to self-defense in the home and how it relates to the Second Amendment.",
    explanation: `Justice Scalia's majority opinion in <em>District of Columbia v. Heller</em> (2008) emphasizes that the Second Amendment guarantees an individual right to possess firearms, especially for the purpose of self-defense in one's home. He argues that banning an entire class of arms commonly used by the public for lawful purposes violates this right. Therefore, the excerpt most clearly reflects the principle of protecting individual liberties from government infringement. Choice A is incorrect because this decision reflects judicial activism in limiting government regulation. Choice B is not relevant, as the case was not about federal commerce powers. Choice D is wrong because the Court in Heller departed from some earlier precedents, not adhered to them.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “In ... [certain] cases, immunities that are valid as against the federal government by force of the specific pledges of particular amendments have been found to be implicit in the concept of ordered liberty, and thus, through the Fourteenth Amendment, become valid as against the states.”<br><br>
    - Associate Justice Cardozo, majority opinion in <em>Palko v. Connecticut</em> (1937)</p>
    <p>The reasoning in the excerpt reflects which of the following constitutional interpretations?</p>`,
    choices: [
      "A strict constructionist view of the First Amendment",
      "An originalist approach to the Tenth Amendment",
      "The doctrine of selective incorporation",
      "The principle of judicial restraint"
    ],
    correctAnswer: 2,
    hint: "Focus on the phrase 'become valid as against the states' through the Fourteenth Amendment.",
    explanation: `Justice Cardozo's opinion in <em>Palko v. Connecticut</em> introduces the doctrine of selective incorporation, in which certain rights in the Bill of Rights are made applicable to the states through the Fourteenth Amendment's Due Process Clause. This excerpt shows that some protections are considered fundamental to ordered liberty and are thus extended to state actions. Choice A is incorrect because the excerpt is not about the First Amendment. Choice B is incorrect because it does not address the Tenth Amendment. Choice D is wrong because the Court in Palko actively interpreted the Constitution to determine which rights were fundamental.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof; or abridging the freedom of speech, or of the press; or the right of the people peaceably to assemble, and to petition the Government for a redress of grievances.”<br><br>
    - First Amendment, U.S. Constitution</p>
    <p>Which of the following scenarios would most likely be protected under the clause referenced in the excerpt?</p>`,
    choices: [
      "A state legislature passes a law requiring all students to recite a daily prayer in public schools",
      "A religious organization receives tax dollars from the federal government to promote a political candidate",
      "A group of citizens stages a peaceful protest against a proposed federal policy",
      "A private employer fires a worker for expressing political views on social media"
    ],
    correctAnswer: 2,
    hint: "Consider what actions the First Amendment protects from government interference.",
    explanation: `The First Amendment protects the right to peaceably assemble and petition the government, which includes staging a peaceful protest against a proposed federal policy. This is a core First Amendment protection. Choice A would likely violate the Establishment Clause. Choice B involves government entanglement in religion and politics, which is not protected. Choice D is incorrect because the First Amendment protects individuals from government, not private employer, actions.`
  },
{
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    "Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof; or abridging the freedom of speech, or of the press; or the right of the people peaceably to assemble, and to petition the Government for a redress of grievances."<br><br>
    Source: First Amendment, United States Constitution</p>
    <p>Which of the following government actions would most likely be considered unconstitutional under the principle established in the excerpt?</p>`,
    choices: [
      "A state legislature passes a law allowing public school students to voluntarily pray silently.",
      "A city government prohibits a controversial political group from holding a public rally.",
      "A court upholds a law limiting campaign contributions to candidates.",
      "A public university expels students for disrupting classes with loud protests inside academic buildings."
    ],
    correctAnswer: 1,
    hint: "Think about which freedom in the First Amendment is directly violated by the government’s restriction in this scenario.",
    explanation: `Choice B is correct because prohibiting a political group from holding a public rally directly infringes upon the First Amendment’s protection of the right to peaceably assemble. The government may impose reasonable time, place, and manner restrictions, but cannot suppress speech or assembly simply due to its content. Choice A allows silent voluntary prayer, which courts have upheld as permissible. Choice C relates to campaign finance, a regulated but not banned form of speech. Choice D may involve disruptions of education and could be seen as a reasonable limitation, not a suppression of free speech.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    "The Supreme Court has long held that certain provisions of the Bill of Rights are so fundamental that they apply to the states through the Fourteenth Amendment's Due Process Clause. This doctrine of selective incorporation has extended protections such as the right to counsel, the right against self-incrimination, and the right to a jury trial to state cases."<br><br>
    Source: Constitutional Law Scholar’s Digest, 2010</p>
    <p>Which of the following cases best illustrates the process described in the excerpt?</p>`,
    choices: [
      "McDonald v. Chicago (2010)",
      "Gibbons v. Ogden (1824)",
      "Marbury v. Madison (1803)",
      "United States v. Lopez (1995)"
    ],
    correctAnswer: 0,
    hint: "Look for a case where a right in the Bill of Rights was extended to apply to the states.",
    explanation: `Choice A is correct because McDonald v. Chicago (2010) held that the Second Amendment right to keep and bear arms applies to the states through the Fourteenth Amendment’s Due Process Clause. This is an example of selective incorporation. Gibbons v. Ogden dealt with the Commerce Clause. Marbury v. Madison established judicial review. United States v. Lopez limited Congress’s power under the Commerce Clause, but it was not a case of incorporation.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    "A fundamental principle of the Bill of Rights is that government shall not interfere with the rights of individuals to speak, worship, and protest. These rights are not absolute and must be balanced with the need to maintain order and protect the rights of others. Still, any restriction must serve a compelling government interest and be narrowly tailored to achieve that interest."<br><br>
    Source: American Civil Liberties Journal, 2018</p>
    <p>Which of the following best exemplifies a permissible government action under the principle described in the excerpt?</p>`,
    choices: [
      "Banning all protests within five miles of government buildings to prevent disruptions",
      "Prohibiting speech that criticizes military recruitment policies during wartime",
      "Requiring permits for large public demonstrations to ensure public safety",
      "Arresting individuals who distribute religious pamphlets in public parks"
    ],
    correctAnswer: 2,
    hint: "The key is whether the restriction targets content or regulates the time, place, and manner in a neutral way.",
    explanation: `Choice C is correct because requiring permits for large demonstrations is a content-neutral regulation that serves a compelling government interest—public safety—and is narrowly tailored. Choice A is overly broad and suppresses all protest, which courts have struck down. Choice B is a content-based restriction on political speech, which receives the highest protection. Choice D infringes on religious expression without a compelling justification.`
  },
 {
    question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>
    “As the quotations earlier in this opinion demonstrate, the inherent right of self-defense has been central to the Second Amendment right. The handgun ban [by the District of Columbia] amounts to a prohibition of an entire class of ‘arms’ that is overwhelmingly chosen by American society for that lawful purpose. The prohibition extends, moreover, to the home, where the need for defense of self, family, and property is most acute. Under any of the standards of scrutiny that we have applied to enumerated constitutional rights. . . banning from the home ‘the most preferred firearm in the nation to ‘keep’ and use for protection of one’s home and family, . . .would fail constitutional muster.’”<br>
    —Associate Justice Antonin Scalia, majority opinion in <em>District of Columbia v. Heller</em> (2008)</p>`,
    choices: [
      "It established the right of states to regulate firearm use without interference from the federal government.",
      "It upheld the power of the federal government to restrict gun ownership for public safety purposes.",
      "It affirmed that the Second Amendment protects an individual's right to possess firearms for lawful purposes.",
      "It overturned prior precedent that recognized any Second Amendment protections in the home."
    ],
    correctAnswer: 2,
    hint: "Focus on how the Court interpreted the relationship between the Second Amendment and individual rights.",
    explanation: `This case marked a pivotal moment in constitutional law, as it clarified that the Second Amendment protects an individual's right to possess firearms independently of service in a militia. The Court emphasized that self-defense within the home is a core component of that right. This interpretation rejected earlier collective-right theories and invalidated broad handgun bans like that of D.C. Therefore, choice C is correct. Choice A incorrectly suggests that Heller is about state powers. Choice B mischaracterizes the ruling, which limited—not expanded—federal authority. Choice D is inaccurate because the decision did not overturn precedent that protected home firearm possession—it established it more clearly.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>
    “In … [certain] cases, immunities that are valid as against the federal government by force of the specific pledges of particular amendments have been found to be implicit in the concept of ordered liberty, and thus, through the Fourteenth Amendment, become valid as against the states.”<br>
    —Justice Benjamin Cardozo, majority opinion in <em>Palko v. Connecticut</em> (1937)</p>`,
    choices: [
      "The Court fully incorporated all provisions of the Bill of Rights to apply to state governments.",
      "The Court began developing the doctrine of selective incorporation, applying some rights to the states.",
      "The Court ruled that only the Equal Protection Clause, not the Due Process Clause, applied to the states.",
      "The Court found that state courts were not subject to federal judicial review."
    ],
    correctAnswer: 1,
    hint: "Focus on what legal concept the Court was laying groundwork for in this case.",
    explanation: `In Palko v. Connecticut, the Court did not incorporate all rights in the Bill of Rights to the states but instead introduced the idea that some rights were so fundamental that they applied to the states through the Fourteenth Amendment. This became the foundation for the doctrine of selective incorporation, a legal process that would be expanded in later cases. Choice B correctly identifies this. Choice A inaccurately describes total incorporation. Choice C misstates the basis of incorporation, which was the Due Process Clause. Choice D is irrelevant to the holding in this case.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>
    “Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof . . .”<br>
    —First Amendment, U.S. Constitution</p>`,
    choices: [
      "The Establishment Clause restricts the government from favoring or endorsing any religion.",
      "The Free Exercise Clause only protects mainstream religious practices.",
      "Religious organizations may freely ignore all federal laws due to this protection.",
      "This provision ensures complete separation of church and state in all public activities."
    ],
    correctAnswer: 0,
    hint: "Think about the two components of the First Amendment's religious freedom protections.",
    explanation: `The Establishment Clause limits the government's ability to establish or favor a religion, while the Free Exercise Clause protects individuals' rights to practice their religion freely. Choice A accurately reflects the Establishment Clause. Choice B is incorrect because the Free Exercise Clause protects all religious practices unless there is a compelling government interest to restrict them. Choice C is a misinterpretation that suggests total immunity from laws. Choice D overstates the separation, which is a principle but not a literal mandate in every circumstance.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>
    “As the quotations earlier in this opinion demonstrate, the inherent right of self-defense has been central to the Second Amendment right. The handgun ban [by the District of Columbia] amounts to a prohibition of an entire class of ‘arms’ that is overwhelmingly chosen by American society for that lawful purpose. The prohibition extends, moreover, to the home, where the need for defense of self, family, and property is most acute. Under any of the standards of scrutiny that we have applied to enumerated constitutional rights. . . banning from the home ‘the most preferred firearm in the nation to ‘keep’ and use for protection of one’s home and family, . . .would fail constitutional muster.’<br><br>
    -Associate Justice Antonin Scalia, majority opinion in District of Columbia v. Heller (2008)</p>`,
    choices: [
      "It affirmed that the Second Amendment protects an individual's right to possess firearms for self-defense within the home.",
      "It upheld the federal government’s ability to regulate all firearm purchases and storage.",
      "It declared that states could override federal protections of the Second Amendment.",
      "It established that Congress must approve all firearm regulations in the District of Columbia."
    ],
    correctAnswer: 0,
    hint: "Focus on the Court's interpretation of the Second Amendment in relation to self-defense and home protection.",
    explanation: `The correct answer is choice A. In District of Columbia v. Heller (2008), the Supreme Court ruled that the Second Amendment protects an individual's right to possess a firearm, specifically for traditionally lawful purposes such as self-defense within the home. This marked a significant interpretation that emphasized personal liberties. Choice B is incorrect because the ruling did not support blanket federal regulation of all firearms. Choice C is incorrect because the ruling reinforced constitutional protections over state laws. Choice D is incorrect as the decision did not relate to congressional approval but rather the interpretation of individual rights.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>
    “In … [certain] cases, immunities that are valid as against the federal government by force of the specific pledges of particular amendments have been found to be implicit in the concept of ordered liberty, and thus, through the Fourteenth Amendment, become valid as against the states.”<br><br>
    -Associate Justice Cardozo, majority opinion in Palko v. Connecticut (1937). Source: Justia</p>`,
    choices: [
      "The ruling introduced the concept of selective incorporation, applying some Bill of Rights protections to the states.",
      "The decision fully incorporated all rights in the Bill of Rights to be applied against state governments.",
      "The Court ruled that states could freely ignore federal rights under the Constitution.",
      "The Court declared the Fourteenth Amendment invalid for enforcing individual liberties."
    ],
    correctAnswer: 0,
    hint: "Think about how this case influenced the application of the Bill of Rights to the states.",
    explanation: `The correct answer is choice A. Palko v. Connecticut (1937) was a landmark decision where the Court introduced the doctrine of selective incorporation. It determined that certain rights in the Bill of Rights are so fundamental that they are incorporated through the Fourteenth Amendment's Due Process Clause and therefore apply to the states. Choice B is incorrect because not all rights were incorporated. Choice C misrepresents the Court’s role in expanding rather than denying rights. Choice D is incorrect because the ruling affirmed the utility of the Fourteenth Amendment in protecting liberties.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>
    “As the quotations earlier in this opinion demonstrate, the inherent right of self-defense has been central to the Second Amendment right. The handgun ban [by the District of Columbia] amounts to a prohibition of an entire class of ‘arms’ that is overwhelmingly chosen by American society for that lawful purpose. The prohibition extends, moreover, to the home, where the need for defense of self, family, and property is most acute. Under any of the standards of scrutiny that we have applied to enumerated constitutional rights. . . banning from the home ‘the most preferred firearm in the nation to ‘keep’ and use for protection of one’s home and family, . . .would fail constitutional muster.’<br><br>
    -Associate Justice Antonin Scalia, majority opinion in District of Columbia v. Heller (2008)</p>`,
    choices: [
      "It reinforced the idea that public safety outweighs individual constitutional rights.",
      "It limited Second Amendment rights exclusively to members of state militias.",
      "It rejected the idea that banning handguns in the home was a constitutional policy.",
      "It proposed the expansion of gun control to include home searches for illegal weapons."
    ],
    correctAnswer: 2,
    hint: "Focus on what the Court said about bans on handguns and their role in home defense.",
    explanation: `The correct answer is choice C. In this case, the Supreme Court invalidated a Washington D.C. law banning handguns in the home, ruling it unconstitutional because it infringed on the individual’s right to self-defense. Choice A is incorrect because the decision emphasized protecting individual rights over broad public safety justifications. Choice B is incorrect because it rejected the collective rights interpretation of the Second Amendment. Choice D is incorrect because the ruling did not propose any such invasive expansion of gun control.`
  },
 {
    question: `<p><strong>Use the excerpt below to answer the questions that follow.</strong><br><br>
    “As the quotations earlier in this opinion demonstrate, the inherent right of self-defense has been central to the Second Amendment right. The handgun ban [by the District of Columbia] amounts to a prohibition of an entire class of ‘arms’ that is overwhelmingly chosen by American society for that lawful purpose. The prohibition extends, moreover, to the home, where the need for defense of self, family, and property is most acute. Under any of the standards of scrutiny that we have applied to enumerated constitutional rights. . . banning from the home ‘the most preferred firearm in the nation to ‘keep’ and use for protection of one’s home and family, . . .would fail constitutional muster.’”<br>
    —Associate Justice Antonin Scalia, majority opinion in <em>District of Columbia v. Heller</em> (2008)</p>`,
    choices: [
      "It affirmed the right to bear arms is not unlimited and can be regulated by the states without restriction.",
      "It interpreted the Second Amendment to protect an individual's right to possess firearms unconnected to service in a militia.",
      "It ruled that only militias organized by the state governments are protected under the Second Amendment.",
      "It determined that only hunting weapons fall under the protection of the Second Amendment."
    ],
    correctAnswer: 1,
    hint: "Focus on how the Court interpreted the purpose of the Second Amendment and individual self-defense.",
    explanation: `<p>The ruling in <em>District of Columbia v. Heller</em> (2008) was a landmark decision in which the Supreme Court interpreted the Second Amendment to protect an individual's right to own firearms, particularly in the home for self-defense. Justice Scalia’s opinion emphasized that the right is not limited to militia service but is deeply rooted in the concept of self-defense, especially within one’s home. This was the first time the Court directly addressed whether the Second Amendment protects an individual's right independent of service in a state militia. Therefore, choice B is correct. The other answer choices misinterpret the ruling or reflect incorrect conclusions that the Court rejected.</p>`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    —Excerpt from Justice Scalia’s majority opinion in <em>District of Columbia v. Heller</em> (2008), as cited above.</p>
    <p>Which of the following most accurately reflects the long-term implications of the ruling in <em>District of Columbia v. Heller</em>?</p>`,
    choices: [
      "It provided an expansive reading of the Second Amendment and set precedent for future rulings limiting gun regulation.",
      "It overturned all existing gun control laws across all fifty states.",
      "It allowed Congress to establish mandatory national gun licensing laws without judicial review.",
      "It repealed the Militia Act of 1903 as unconstitutional."
    ],
    correctAnswer: 0,
    hint: "Consider how this ruling influenced future judicial and legislative actions regarding firearm regulations.",
    explanation: `<p><em>District of Columbia v. Heller</em> (2008) was influential because it expanded the interpretation of the Second Amendment to protect individual ownership of firearms, especially for lawful purposes like self-defense. This interpretation laid the foundation for future cases to challenge gun restrictions, although it did not invalidate all forms of regulation. The Court made clear that certain limits, like those on felons or mentally ill individuals owning guns, are still permissible. Therefore, choice A is correct. The other options are incorrect because the ruling did not apply to every state law, repeal federal laws, or eliminate judicial review of gun-related legislation.</p>`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    —Excerpt from Justice Scalia’s majority opinion in <em>District of Columbia v. Heller</em> (2008), as cited above.</p>
    <p>Which of the following constitutional principles was most directly addressed in <em>District of Columbia v. Heller</em>?</p>`,
    choices: [
      "The Due Process Clause of the Fourteenth Amendment",
      "The Equal Protection Clause of the Fourteenth Amendment",
      "The Establishment Clause of the First Amendment",
      "The Second Amendment right to bear arms"
    ],
    correctAnswer: 3,
    hint: "Focus on the part of the Constitution that explicitly mentions the right to keep and bear arms.",
    explanation: `<p><em>District of Columbia v. Heller</em> (2008) directly addressed the Second Amendment of the U.S. Constitution. The Court analyzed the text and historical context of the Second Amendment and concluded that it protects an individual's right to possess firearms for lawful purposes such as self-defense. This was a major shift in how the Court had previously interpreted the Second Amendment, and it did not hinge on the Fourteenth Amendment or the First Amendment. Therefore, choice D is correct.</p>`
  },
{
    question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>
    "As the quotations earlier in this opinion demonstrate, the inherent right of self-defense has been central to the Second Amendment right. The handgun ban [by the District of Columbia] amounts to a prohibition of an entire class of ‘arms’ that is overwhelmingly chosen by American society for that lawful purpose. The prohibition extends, moreover, to the home, where the need for defense of self, family, and property is most acute. Under any of the standards of scrutiny that we have applied to enumerated constitutional rights. . . banning from the home ‘the most preferred firearm in the nation to ‘keep’ and use for protection of one’s home and family, . . .would fail constitutional muster.’"<br><br>
    -Associate Justice Antonin Scalia, majority opinion in <em>District of Columbia v. Heller</em> (2008)</p>
    <p>Which of the following constitutional principles is most directly affirmed in the Court's reasoning in the excerpt?</p>`,
    choices: [
      "Judicial restraint in evaluating local regulations",
      "Incorporation of federal rights against state laws",
      "Recognition of individual rights not explicitly listed in the Constitution",
      "Protection of individual liberties from government overreach"
    ],
    correctAnswer: 3,
    hint: "Focus on how the Court defends an individual’s use of firearms for self-defense in their home.",
    explanation: `The excerpt affirms the Second Amendment right to bear arms as an individual liberty that cannot be infringed by the government. Justice Scalia emphasizes the importance of this right in the context of personal defense, especially in the home. The opinion demonstrates the Court’s protection of individual rights from governmental encroachment, making choice D the most accurate. Choice A misrepresents the Court’s active constitutional intervention. Choice B is not directly relevant here, as this case was about a federal district law, not a state law. Choice C is incorrect because the right to bear arms is explicitly listed in the Constitution.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>
    "As the quotations earlier in this opinion demonstrate, the inherent right of self-defense has been central to the Second Amendment right. The handgun ban [by the District of Columbia] amounts to a prohibition of an entire class of ‘arms’ that is overwhelmingly chosen by American society for that lawful purpose. The prohibition extends, moreover, to the home, where the need for defense of self, family, and property is most acute. Under any of the standards of scrutiny that we have applied to enumerated constitutional rights. . . banning from the home ‘the most preferred firearm in the nation to ‘keep’ and use for protection of one’s home and family, . . .would fail constitutional muster.’"<br><br>
    -Associate Justice Antonin Scalia, majority opinion in <em>District of Columbia v. Heller</em> (2008)</p>
    <p>Which of the following best summarizes the Supreme Court's ruling in this case?</p>`,
    choices: [
      "The federal government can prohibit the use of handguns in all public spaces.",
      "The Second Amendment protects an individual's right to possess firearms unconnected with service in a militia.",
      "States may limit firearm ownership as long as the intent is public safety.",
      "Only members of formal militias are constitutionally guaranteed firearm rights."
    ],
    correctAnswer: 1,
    hint: "Consider how the Court interpreted the Second Amendment’s meaning in individual, not collective, terms.",
    explanation: `The ruling in District of Columbia v. Heller explicitly established that the Second Amendment protects an individual's right to possess firearms, especially for lawful purposes like self-defense in the home. Justice Scalia emphasized that the right was not limited to militia service. Therefore, choice B is correct. Choice A is incorrect as the ruling opposed blanket prohibitions. Choice C is misleading since this case didn’t uphold such broad state powers. Choice D mischaracterizes the ruling, as it rejected the militia-only interpretation.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>
    "As the quotations earlier in this opinion demonstrate, the inherent right of self-defense has been central to the Second Amendment right. The handgun ban [by the District of Columbia] amounts to a prohibition of an entire class of ‘arms’ that is overwhelmingly chosen by American society for that lawful purpose. The prohibition extends, moreover, to the home, where the need for defense of self, family, and property is most acute. Under any of the standards of scrutiny that we have applied to enumerated constitutional rights. . . banning from the home ‘the most preferred firearm in the nation to ‘keep’ and use for protection of one’s home and family, . . .would fail constitutional muster.’"<br><br>
    -Associate Justice Antonin Scalia, majority opinion in <em>District of Columbia v. Heller</em> (2008)</p>
    <p>Which of the following best explains the reasoning the Court used to reach its conclusion in this case?</p>`,
    choices: [
      "Firearm regulation by local governments is prohibited under the Tenth Amendment.",
      "The Constitution does not allow the government to regulate firearms used for hunting and sport.",
      "Fundamental rights like self-defense deserve the highest level of judicial scrutiny.",
      "Federal courts must defer to Congress on all Second Amendment regulations."
    ],
    correctAnswer: 2,
    hint: "Look at the Court’s emphasis on where and why firearms are protected: the home and self-defense.",
    explanation: `The Court concluded that the right to self-defense is a fundamental liberty protected by the Second Amendment, and laws that severely burden that right, such as banning handguns in the home, cannot stand. This rationale aligns with the idea that such rights warrant strict scrutiny. Therefore, choice C is correct. Choice A is incorrect because the case did not rest on the Tenth Amendment. Choice B is wrong because the decision did not hinge on hunting or sport. Choice D misrepresents the Court's role in evaluating constitutional rights.`
  },
{
    question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>
    "The Supreme Court’s decision in Engel v. Vitale (1962) declared that it is unconstitutional for state officials to compose an official school prayer and encourage its recitation in public schools, even if the prayer is non-denominational and students have the option not to participate. This landmark case marked a pivotal moment in the interpretation of the First Amendment’s Establishment Clause and set a precedent for future decisions involving religion in public education."<br><br>
    Which constitutional principle was the primary basis for the Supreme Court’s ruling in Engel v. Vitale (1962)?</p>`,
    choices: [
      "The right to free speech guaranteed by the First Amendment",
      "The prohibition of cruel and unusual punishment under the Eighth Amendment",
      "The Establishment Clause of the First Amendment",
      "The Equal Protection Clause of the Fourteenth Amendment"
    ],
    correctAnswer: 2,
    hint: "This clause prohibits the government from establishing an official religion or unduly favoring one religion over another.",
    explanation: `The Court's decision in Engel v. Vitale (1962) rested on the Establishment Clause of the First Amendment. The justices concluded that the government should not be in the business of composing official prayers for any group of the American people to recite. Even though participation in the prayer was technically voluntary, the Court held that its use in public schools still constituted government endorsement of religion. This reinforced the constitutional principle of a clear separation between church and state.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>
    "In its majority opinion for Tinker v. Des Moines Independent Community School District (1969), the Supreme Court stated that neither students nor teachers shed their constitutional rights to freedom of speech or expression at the schoolhouse gate. The case involved students who wore black armbands to protest the Vietnam War and were suspended by school authorities. The Court ruled in favor of the students, emphasizing that symbolic speech is protected under the First Amendment."<br><br>
    How did the Court’s ruling in Tinker v. Des Moines expand First Amendment protections for students?</p>`,
    choices: [
      "It allowed students to petition their local governments during school hours.",
      "It restricted teachers from disciplining students for protest actions.",
      "It upheld students’ rights to engage in symbolic speech at school.",
      "It guaranteed freedom of the press for school newspapers."
    ],
    correctAnswer: 2,
    hint: "Focus on how the Court defined symbolic speech in this context.",
    explanation: `The ruling in Tinker v. Des Moines (1969) expanded First Amendment protections by affirming that students retain their rights to free speech in public schools, so long as the speech does not cause substantial disruption to the educational process. The students’ choice to wear black armbands was a form of symbolic speech, which the Court determined was protected under the First Amendment. This decision became a cornerstone in the jurisprudence regarding students' rights.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>
    "In New York Times Co. v. United States (1971), often referred to as the Pentagon Papers case, the Supreme Court ruled that the First Amendment protected the right of the press to publish classified government documents without risk of government censorship or punishment, provided the publication did not cause inevitable, direct, and immediate harm to national security. The ruling reinforced a heavy presumption against prior restraint."<br><br>
    What was the major constitutional issue addressed in New York Times Co. v. United States (1971)?</p>`,
    choices: [
      "The right to bear arms as it relates to state militias",
      "The ability of the government to censor the press before publication",
      "The right to a speedy and public trial",
      "The protection against self-incrimination"
    ],
    correctAnswer: 1,
    hint: "This case focused on the First Amendment’s limits on government interference with the media.",
    explanation: `The key constitutional issue in New York Times Co. v. United States (1971) was whether the federal government could prevent a newspaper from publishing classified documents under the doctrine of prior restraint. The Supreme Court ruled in favor of the newspapers, emphasizing that any system of prior restraint comes with a heavy presumption against its constitutional validity. The ruling reinforced the First Amendment’s protection of freedom of the press, even in situations involving sensitive government information.`
  }


];

let current = 0;
let userAnswers = {};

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

    document.getElementById("current-q").textContent = index + 1;
    updateDropdownUI();
    MathJax.typeset();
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

    // ✅ Make LaTeX render inside feedback
    MathJax.typeset();

    localStorage.setItem("quizProgress", current);
    localStorage.setItem("quizAnswers", JSON.stringify(userAnswers));
  });

  skipBtn.addEventListener("click", () => {
    userAnswers[current] = null;
    feedbackEl.innerHTML = `⏭️ Skipped.<br><br><strong>Explanation:</strong> ${questions[current].explanation}`;
    feedbackEl.style.color = "#666";
    nextBtn.style.display = "inline-block";

    // ✅ Make LaTeX render inside feedback
    MathJax.typeset();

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
    container.innerHTML = "";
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

// Sidebar toggler for lessons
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