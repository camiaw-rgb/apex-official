const questions = [
{
  question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
  “The next justice could fundamentally alter the direction of the Supreme Court and have a profound impact on our country, so of course the American people should have a say in the Court’s direction. It is a President’s constitutional right to nominate a Supreme Court justice and it is the Senate’s constitutional right to act as a check on a President and withhold its consent. As Chairman Grassley and I declared weeks ago, and reiterated personally to President Obama, the Senate will continue to observe the Biden Rule so that the American people have a voice in this momentous decision. The American people may well elect a President who decides to nominate Judge Garland for Senate consideration.”<br><br>
<i>Public statement by Senate Majority Leader Mitch McConnell (R-KY) after the nomination of Merrick Garland to fill the Supreme Court seat vacated by Justice Antonin Scalia</i><br><br>What does this statement show about the impact of divided government on congressional behavior?</p>`,
  choices: [
    "The Senate is constitutionally required to confirm all nominees within a single legislative session.",
    "Senate leaders may delay or block judicial appointments when the president is from the opposing party.",
    "Judicial nominations must be approved by both chambers of Congress to become official.",
    "The president must withdraw judicial nominations if they are not confirmed before the next election."
  ],
  correctAnswer: 1,
  hint: "Pay attention to how the Senate’s role in the confirmation process changes based on who controls the presidency and Senate.",
  explanation: `<p><strong>Step 1:</strong> The excerpt emphasizes that while the president can nominate a justice, the **Senate has the power to withhold consent**, especially when the branches are controlled by different parties.<br><br>
  <strong>Step 2:</strong> McConnell’s invocation of the "Biden Rule" shows how **partisan politics in a divided government** can lead to obstruction or delay in the confirmation process.<br><br>
  <strong>Step 3:</strong> Eliminate distractors:<br>
  - <strong>Choice A</strong> is incorrect because the Constitution sets no timeline for Senate action.<br>
  - <strong>Choice C</strong> is wrong because only the **Senate**, not the House, confirms judicial nominees.<br>
  - <strong>Choice D</strong> falsely suggests the president is obligated to withdraw a nominee.<br><br>
  <strong>Correct answer: B; Senate leaders may delay or block judicial appointments when the president is from the opposing party.</strong></p>`
},
{
  question: `<p>Which of the following is an enumerated power Congress has in making foreign policy?</p>`,
  choices: [
    "Negotiating treaties with other countries",
    "Committing troops to military endeavors",
    "Appointing foreign policy officials",
    "Confirming ambassadors to foreign countries"
  ],
  correctAnswer: 3,
  hint: "Congress doesn’t initiate foreign policy, but it does play a role in approving presidential appointments.",
  explanation: `<p><strong>Step 1:</strong> Enumerated powers are those specifically granted in the Constitution.<br><br>
  <strong>Step 2:</strong> The president has the sole power to negotiate treaties, appoint ambassadors, and commit troops.<br><br>
  <strong>Step 3:</strong> However, **the Senate (as part of Congress)** has the power to **confirm or reject ambassadors**, as stated in Article II, Section 2.<br><br>
  <strong>Correct answer: D; Confirming ambassadors to foreign countries.</strong> This is an explicit congressional check on the executive's foreign policy power.</p>`
},
{
  question: `<p>Which of the following scenarios would be considered logrolling?</p>`,
  choices: [
    "A senator adds a federally-funded project that benefits their district to a bill that will be passed through Congress",
    "A senator agrees to vote on another senator’s bill, provided that the senator will support their own legislation",
    "A senator holds the floor of the Senate, refusing to give it up and preventing a vote on the bill",
"A senator proposes a plan to redraw the geographic boundaries of legislative districts in their state to support one political party over the other"
  ],
  correctAnswer: 1,
  hint: "Logrolling involves an exchange of favors, especially vote trading between lawmakers.",
  explanation: `<p><strong>Step 1:</strong> Logrolling occurs when legislators exchange support (for example: “you vote for my bill, and I’ll vote for yours.”)<br><br>
  <strong>Step 2:</strong> This is distinct from <strong>pork barrel legislation</strong>, where members secure funding for local projects, and from a <strong>filibuster</strong>, where a senator delays proceedings by holding the floor. It is also different from  <strong>gerrymandering</strong>, where a politician redraws the boundaries of voting districts in a way that gives their party an unfair advantage.<br><br>
  <strong>Correct answer: B;  A senator agrees to vote on another senator’s bill, provided that the senator will support their own legislation.</strong></p>`
},
{
 question: `<p>What is the best explanation of how divided government can influence congressional behavior?</p>`,
  choices: [
    "Members of Congress are less likely to use oversight powers to investigate the executive branch.",
    "Members of Congress are more likely to give the president greater control over policymaking.",
    "Members of Congress are less likely to cooperate with the president on major legislation.",
    "Members of Congress are more likely to change parties to avoid political pressure."
  ],
  correctAnswer: 2,
  hint: "Think about what happens when Congress and the presidency are controlled by different political parties.",
  explanation: `<p><strong>Step 1:</strong> In a **divided government**, one or both chambers of Congress are controlled by a different party than the president.<br><br>
  <strong>Step 2:</strong> This often results in **gridlock**, where members of Congress are reluctant to pass the president’s legislation due to partisan differences.<br><br>
  <strong>Step 3:</strong> Eliminate distractors:<br>
  - <strong>A</strong> is false—oversight often increases under divided government.<br>
  - <strong>B</strong> is false—Congress is less likely to support the president’s agenda.<br>
  - <strong>D</strong> is uncommon—party switching is rare and not a major feature of divided government.<br><br>
  <strong>Correct answer: C; Members of Congress are less likely to cooperate with the president on major legislation.</strong></p>`
},
{
    question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
    “The mystique of inside information—”if you only knew what we know”—was a most effective way to defend the national-security monopoly and prevent democratic control of foreign policy . . .
<br><br>"The power to leak meant the power to tell the people what it served the government’s purpose that they should know . . .
<br><br>"The power to withhold and the power to leak led on inexorably to the power to lie. The secrecy system instilled in the executive branch the idea that foreign policy was no one’s business save its own, and the uncontrolled secrecy made it easy for lying to become routine.”<br><br><i>Arthur Schlesinger, The Imperial Presidency, 1973</i><br><br>Which of the following best explains the concern Schlesinger expresses about the executive branch in this excerpt?</p>`,
    choices: [
      "The president has limited formal authority to conduct foreign policy.",
      "Secrecy and lack of oversight can allow the executive to dominate foreign policy beyond its constitutional bounds.",
      "The judicial branch has expanded its influence in the area of national security.",
      "Congress and the president equally share the power to leak classified information."
    ],
    correctAnswer: 1,
    hint: "Schlesinger is warning about excessive secrecy and unchecked executive behavior in foreign affairs.",
    explanation: `<p><strong>Step 1:</strong> Schlesinger critiques how **secrecy, selective leaks, and unilateral decision-making** give the executive branch excessive control over foreign policy.<br><br>
    <strong>Step 2:</strong> This reflects the concept of the **“imperial presidency,”** where presidents operate beyond constitutional constraints, especially in national security matters.<br><br>
    <strong>Step 3:</strong> Eliminate distractors:<br>
    - A is false—the president does have significant formal foreign policy authority.<br>
    - C is off-topic—the judiciary is not mentioned in this excerpt.<br>
    - D is incorrect—Congress does not have an equal role in classified leaks.<br><br>
    <strong>Correct answer: B.</strong></p>`
  },

  {
    question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
    “The mystique of inside information—”if you only knew what we know”—was a most effective way to defend the national-security monopoly and prevent democratic control of foreign policy . . .
<br><br>"The power to leak meant the power to tell the people what it served the government’s purpose that they should know . . .
<br><br>"The power to withhold and the power to leak led on inexorably to the power to lie. The secrecy system instilled in the executive branch the idea that foreign policy was no one’s business save its own, and the uncontrolled secrecy made it easy for lying to become routine.”<br><br><i>Arthur Schlesinger, The Imperial Presidency, 1973</i><br><br>Based on Schlesinger’s argument, which of the following mechanisms would best help restore democratic accountability in foreign policymaking?</p>`,
    choices: [
      "Allowing the president to unilaterally sign executive agreements with foreign nations",
      "Increasing the size and secrecy of the National Security Council",
      "Strengthening congressional oversight of executive agencies involved in foreign policy",
      "Expanding the president’s authority to deploy troops without congressional authorization"
    ],
    correctAnswer: 2,
    hint: "What constitutional mechanism exists to check executive overreach?",
    explanation: `<p><strong>Step 1:</strong> Schlesinger warns against the **unchecked concentration of foreign policy power** in the executive.<br><br>
    <strong>Step 2:</strong> The logical democratic solution is to strengthen **Congress’s oversight role**, especially over agencies like the State Department, CIA, and Defense Department.<br><br>
    <strong>Step 3:</strong> Eliminate distractors:<br>
    - A and D expand presidential power, which is the concern.<br>
    - B makes secrecy worse.<br><br>
    <strong>Correct answer: C — Strengthening congressional oversight.</strong></p>`
  },

  {
    question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
    “The mystique of inside information—”if you only knew what we know”—was a most effective way to defend the national-security monopoly and prevent democratic control of foreign policy . . .
<br><br>"The power to leak meant the power to tell the people what it served the government’s purpose that they should know . . .
<br><br>"The power to withhold and the power to leak led on inexorably to the power to lie. The secrecy system instilled in the executive branch the idea that foreign policy was no one’s business save its own, and the uncontrolled secrecy made it easy for lying to become routine.”<br><br><i>Arthur Schlesinger, The Imperial Presidency, 1973</i><br><br>Which of the following best describes a broader constitutional concern implied in Schlesinger’s criticism?</p>`,
    choices: [
      "The president’s veto power over legislation weakens the Supreme Court's authority.",
      "The accumulation of unchecked executive power threatens the separation of powers.",
      "The bureaucracy has too much independence from the executive branch.",
      "Congress’s power to declare war undermines executive control of national security."
    ],
    correctAnswer: 1,
    hint: "What happens when one branch claims too much unchecked power?",
    explanation: `<p><strong>Step 1:</strong> The **Constitution is based on the separation of powers**, with checks and balances to prevent any branch from dominating.<br><br>
    <strong>Step 2:</strong> Schlesinger’s critique of the “imperial presidency” reflects the fear that the **executive branch is amassing too much control**, undermining this balance.<br><br>
    <strong>Step 3:</strong> Eliminate incorrect choices:<br>
    - A is about presidential veto power, not related to secrecy or foreign policy.<br>
    - C misunderstands that Schlesinger critiques the executive, not the bureaucracy's independence from it.<br>
    - D is false—Schlesinger argues the opposite: Congress isn’t exerting enough control.<br><br>
    <strong>Correct answer: B.</strong></p>`
  },
{
  question: `<p><strong>Use the image below to answer the question</strong><br><img src="https://i.ibb.co/HfwFt9XL/Screen-Shot-2025-07-18-at-7-58-40-PM.png" width="500"><br><br>Which of the following is an accurate comparison of the two court cases?</p>`,
  choices: [
    "Comparison A",
    "Comparison B",
    "Comparison C",
    "Comparison D"
  ],
  correctAnswer: 1,
  hint: "One case established judicial review; the other case opened the door to judicial involvement in redistricting.",
  explanation: `<p><strong>Step 1:</strong> <i>Marbury v. Madison</i> (1803) gave the Supreme Court the power of <strong>judicial review</strong>, allowing it to overturn laws or executive actions it finds unconstitutional.<br><br>
  <strong>Step 2:</strong> <i>Baker v. Carr</i> (1961) enabled federal courts to hear redistricting cases and led to the <strong>“one person, one vote”</strong> doctrine in subsequent rulings like <i>Reynolds v. Sims</i>.<br><br>
  <strong>Step 3:</strong> Eliminate incorrect comparisons:<br>
  - <strong>A</strong> confuses Marbury with <i>McCulloch v. Maryland</i> and Baker with <i>U.S. v. Lopez</i>.<br>
  - <strong>C</strong> is wrong about Marbury; supremacy was from <i>McCulloch</i>.<br>
  - <strong>D</strong> misstates Baker; gerrymandering was not ended.<br><br>
  <strong>Correct answer: Comparison B.</strong></p>`
},
{
  question: `<p>Which of the following is a legitimate course of action for Congress to take to place a restriction on the Supreme Court?</p>`,
  choices: [
    "Appoint new justices to the Supreme Court",
    "Pass legislation to modify the impact of the decision",
    "Veto parts of the Court’s decision",
"Send the case to a lower court for a different decision"
  ],
  correctAnswer: 1,
  hint: "Think about how the legislative branch can respond to or counteract judicial rulings without violating separation of powers.",
  explanation: `<p><strong>Step 1:</strong> The president appoints Supreme Court justices with Senate confirmation — Congress as a whole cannot make appointments (A is incorrect).<br><br>
  <strong>Step 2:</strong> Congress cannot veto or overrule Supreme Court decisions directly — that would violate the separation of powers (C is incorrect).<br><br>
<strong>Step 3:</strong> Congress does not have the power to send a case to a lower court. That decision lies with the Supreme Court when they vote to hear a case
  <strong>Step 4:</strong> Congress <strong>can</strong> pass new laws that change the legal framework or address the issues the Court ruled on, thereby limiting the ruling’s effect. This is an example of using legislative authority to respond to a judicial interpretation.<br><br>
  <strong>Correct answer: B — Pass legislation to modify the impact of the decision.</strong></p>`
},
{
  question: `<p>Which of the following statements explains how an executive order can cause conflict between the president and Congress?</p>`,
  choices: [
    "An executive order enhances the power of the legislative branch because it creates laws the president cannot veto",
    "An executive order enhances the power of the president because it creates laws without congressional approval",
    "An executive order enhances the power of the president’s cabinet because it creates laws without the president’s approval",
    "An executive order enhances the power of Senate committees because it allows a simple majority vote to confirm presidential appointments"
  ],
  correctAnswer: 1,
  hint: "Think about how a president can act alone and bypass the lawmaking process involving Congress.",
  explanation: `<p><strong>Step 1:</strong> Executive orders are official directives issued by the president to manage operations of the federal government.<br><br>
  <strong>Step 2:</strong> These orders do <strong>not require congressional approval</strong>, which gives the president a unilateral way to shape policy.<br><br>
  <strong>Step 3:</strong> This can cause tension with Congress, especially when executive orders conflict with congressional priorities.<br><br>
  <strong>Step 4:</strong> Eliminate distractors:<br>
  - A is incorrect—executive orders are presidential, not legislative, and the president doesn’t veto their own actions.<br>
  - C is incorrect—executive orders are issued by the president, not the cabinet.<br>
  - D is unrelated—Senate confirmations are not tied to executive orders.<br><br>
  <strong>Correct answer: B — Executive orders enhance presidential power by bypassing Congress.</strong></p>`
},
{
    question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
    "I have already introduced a constitutional amendment to preserve the authority of elected state legislatures to define marriage ... and also legislation stripping the federal courts of jurisdiction over legal assaults on marriage."  
    <br><br><i>—Senator Ted Cruz, 2015</i></p>
    <p>Which of the following best explains the constitutional power Senator Cruz is exercising in response to Supreme Court rulings?</p>`,
    choices: [
      "Congress’s power to veto a Supreme Court ruling by joint resolution",
      "The Senate’s authority to confirm judicial nominees",
      "The president’s power to sign executive orders altering judicial precedent",
   "Congress’s ability to limit the jurisdiction of lower federal courts"
    ],
    correctAnswer: 3,
    hint: "Cruz refers to introducing legislation that would limit what types of cases courts can hear.",
    explanation: `<p><strong>Step 1:</strong> Article III, Section 2 of the Constitution gives Congress the power to make exceptions and regulations about the jurisdiction of lower federal courts.<br><br>
    <strong>Step 2:</strong> Cruz is proposing to use this legislative tool to prevent federal courts from ruling on marriage laws — an example of **jurisdiction stripping**.<br><br>
    <strong>Step 3:</strong> Eliminate other choices:<br>
    - A is false—Congress cannot veto a Supreme Court ruling.<br>
    - B is about appointments, not limiting power after a decision.<br>
    - D is incorrect—the president cannot override the judiciary.<br><br>
    <strong>Correct answer: D; Congress’s ability to limit the jurisdiction of lower federal courts.</strong></p>`
  },

  {
    question: `<p>Which of the following powers would best allow Congress to permanently reverse a Supreme Court ruling such as the one mentioned by Senator Cruz?</p>`,
    choices: [
      "Passing a law declaring the Supreme Court's decision unconstitutional",
      "Enacting legislation to remove justices from the bench",
      "Proposing and ratifying a constitutional amendment",
      "Filing a brief requesting the Court to rehear the case"
    ],
    correctAnswer: 2,
    hint: "Consider which congressional action has the highest legal authority under the Constitution.",
    explanation: `<p><strong>Step 1:</strong> The only way to override a Supreme Court ruling permanently is by amending the Constitution.<br><br>
    <strong>Step 2:</strong> Cruz references a proposed **constitutional amendment** to restore legislative authority over marriage definitions — this would supersede judicial interpretation.<br><br>
    <strong>Step 3:</strong> Eliminate incorrect answers:<br>
    - A is unconstitutional—Congress can’t declare Court rulings unconstitutional.<br>
    - B is unrealistic—removing justices requires impeachment, not just legislation.<br>
    - D is a legal request, not a power.<br><br>
    <strong>Correct answer: C; Proposing and ratifying a constitutional amendment.</strong></p>`
  },

  {
    question: `<p>What principle of the judiciary is being challenged in Senator Cruz’s criticism of recent Supreme Court rulings?</p>`,
    choices: [
      "Stare decisis",
      "Judicial restraint",
      "Judicial review",
      "Judicial independence"
    ],
    correctAnswer: 2,
    hint: "Cruz objects to the Court's power to strike down laws or redefine legal concepts like marriage.",
    explanation: `<p><strong>Step 1:</strong> Cruz criticizes the Court for overturning state laws and for interpreting the Constitution to protect same-sex marriage rights.<br><br>
    <strong>Step 2:</strong> This reflects opposition to the principle of **judicial review** — the power of courts to declare laws or actions unconstitutional.<br><br>
    <strong>Step 3:</strong> Eliminate distractors:<br>
    - A (stare decisis) refers to respecting precedent — not central to Cruz’s critique.<br>
    - B (judicial restraint) is what Cruz prefers, not what he’s attacking.<br>
    - D (judicial independence) is about freedom from external pressure, which Cruz is challenging, not defending.<br><br>
    <strong>Correct answer: C; Judicial review.</strong></p>`
  },
{
  question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
  "The accumulation of all powers, legislative, executive, and judiciary, in the same hands ... may justly be pronounced the very definition of tyranny. Were the federal Constitution, therefore, really chargeable with this accumulation of power, no further arguments would be necessary to inspire a universal reprobation of the system. I have endeavored to show, in what manner this accumulation of power has been provided against. It was shown that, by the Constitution, the Legislature is divided into two branches ... that the executive is divided from the legislature, and that the judiciary is distinct from both."<br><br>
  "It was likewise shown that each of these departments has a will of its own; and that it is so constituted that the members of each department should have as little agency as possible in the appointment of the members of the others. The great security against a gradual concentration of the several powers in the same department consists in giving to those who administer each department the constitutional means and personal motives to resist encroachments of the others."</p>
  <p><i>—James Madison, Federalist No. 47 and 51, 1788</i></p>
  <p>Which of the following principles of American government is most clearly defended in the passage above?</p>`,
  choices: [
    "Judicial review",
    "Checks and balances",
    "Federalism",
    "Popular sovereignty"
  ],
  correctAnswer: 1,
  hint: "Madison is explaining how departments can push back against one another.",
  explanation: `<p><strong>Step 1:</strong> Madison warns against tyranny caused by combining all powers in one body. He supports dividing power among distinct branches.<br><br>
  <strong>Step 2:</strong> He goes beyond separation by arguing each branch must have the **tools and motivation to resist the others** — this is the definition of **checks and balances**.<br><br>
  <strong>Step 3:</strong> Eliminate distractors:<br>
  - A (judicial review) is never mentioned.<br>
  - C (federalism) is about national vs. state, not internal branch separation.<br>
  - D (popular sovereignty) is people-based, not institutional.<br><br>
  <strong>Correct answer: B — Checks and balances.</strong></p>`
},


{
  question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
  "The duties of the President are not limited to executing the legislative will of Congress. He is also the Chief Magistrate of the United States, and as such is charged with the faithful execution of the laws. He must interpret them to determine their application. And when the laws are silent or ambiguous, he must act upon his own judgment, subject always to the Constitution and to the scrutiny of Congress and the courts."<br><br>
  "In times of emergency, or when Congress is not in session, the President may find it necessary to act quickly and independently to protect the interests of the nation. This is not an assumption of legislative power, but a practical necessity in a system where the executive must be responsive to immediate national needs while still accountable to the other branches."</p>
  <p><i>—President Harry S. Truman, Address on the Role of the Executive, 1950</i></p>
  <p>Which constitutional concept is best supported by President Truman's reasoning in this excerpt?</p>`,
  choices: [
    "Unitary executive theory",
    "War Powers Resolution",
    "Executive privilege",
    "Informal powers of the presidency"
  ],
  correctAnswer: 3,
  hint: "Truman refers to action in the absence of legislation, especially in emergencies.",
  explanation: `<p><strong>Step 1:</strong> Truman describes moments when the president must act without congressional input — especially in emergencies or ambiguities.<br><br>
  <strong>Step 2:</strong> This is an example of the president’s **informal powers**, which include executive agreements, orders, and fast response to crises.<br><br>
  <strong>Step 3:</strong> Eliminate distractors:<br>
  - A (unitary executive theory) is more modern and legalistic.<br>
  - B (War Powers Resolution) came in 1973, and isn't referenced.<br>
  - C (executive privilege) relates to withholding information, not quick action.<br><br>
  <strong>Correct answer: D — Informal powers of the presidency.</strong></p>`
},


{
  question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
  "We do not sit as a super-legislature to weigh the wisdom of legislation. The policy arguments for and against laws passed by Congress are to be made by the people's representatives. Our duty is to determine the constitutionality of such laws, not to substitute our own judgment about their necessity or desirability."<br><br>
  "It is not the role of the judiciary to anticipate all the effects a statute may have or to craft outcomes we think are more just. That is the domain of the political branches. Our authority ends where theirs begins: with the will of the people expressed through lawmaking."</p>
  <p><i>—Chief Justice John Roberts, Opinion of the Court, National Federation of Independent Business v. Sebelius, 2012</i></p>
  <p>Which judicial philosophy is most consistent with the ideas expressed in the excerpt?</p>`,
  choices: [
    "Judicial activism",
    "Judicial restraint",
    "Stare decisis",
    "Originalism"
  ],
  correctAnswer: 1,
  hint: "Roberts is arguing that the Court must avoid policy decisions and defer to Congress.",
  explanation: `<p><strong>Step 1:</strong> Chief Justice Roberts emphasizes judicial limits, deference to the legislature, and avoiding policy judgment.<br><br>
  <strong>Step 2:</strong> These are hallmarks of **judicial restraint**, a philosophy that courts should avoid striking down laws unless absolutely necessary.<br><br>
  <strong>Step 3:</strong> Eliminate:<br>
  - A (judicial activism) implies judges override or actively shape policy.<br>
  - C (stare decisis) is about following precedent.<br>
  - D (originalism) interprets texts based on the Founders’ intent, not deference to Congress.<br><br>
  <strong>Correct answer: B — Judicial restraint.</strong></p>`
},

{
  question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
  "There is no liberty, if the power of judging be not separated from the legislative and executive powers. Were it joined with the legislative, the life and liberty of the subject would be exposed to arbitrary control. Were it joined to the executive, the judge might behave with violence and oppression."<br><br>
  "There would be an end of everything, were the same man or the same body, whether of nobles or of the people, to exercise those three powers — that of enacting laws, that of executing public resolutions, and that of judging crimes or the disputes of individuals."</p>
  <p><i>—Baron de Montesquieu, The Spirit of the Laws, 1748</i></p>
  <p>Which constitutional principle in the U.S. government most directly reflects Montesquieu’s warning?</p>`,
  choices: [
    "Checks and balances",
"Separation of powers",
    "Federalism",
    "Limited government"
  ],
  correctAnswer: 1,
  hint: "Montesquieu emphasizes that each core function must be handled by a separate institution.",
  explanation: `<p><strong>Step 1:</strong> Montesquieu describes the dangers of combining lawmaking, law enforcement, and judging.<br><br>
  <strong>Step 2:</strong> This forms the foundation for the U.S. principle of **separation of powers** — where legislative, executive, and judicial functions are distinct.<br><br>
  <strong>Step 3:</strong> Eliminate:<br>
  - A is related, but focuses on interaction among branches.<br>
  - C (federalism) is state vs. national power.<br>
  - D (limited government) is a broader value.<br><br>
  <strong>Correct answer: B; Separation of powers.</strong></p>`
},


{
  question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
  "The Congress shall have power to lay and collect taxes ... to pay the debts and provide for the common defense and general welfare of the United States; but all duties, imposts and excises shall be uniform throughout the United States. ... To make all laws which shall be necessary and proper for carrying into execution the foregoing powers."<br><br>
  "No money shall be drawn from the Treasury, but in Consequence of Appropriations made by Law; and a regular Statement and Account of the Receipts and Expenditures of all public Money shall be published from time to time."</p>
  <p><i>—U.S. Constitution, Article I, Sections 8 and 9</i></p>
  <p>What is the primary function of Congress reflected in the text above?</p>`,
  choices: [
    "Oversight of the executive through confirmation power",
    "Representation of regional interests through bicameralism",
    "Budgetary authority and power of the purse",
    "Law enforcement through investigative committees"
  ],
  correctAnswer: 2,
  hint: "Focus on the powers related to taxing, spending, and control of the Treasury.",
  explanation: `<p><strong>Step 1:</strong> The excerpt grants Congress the power to **collect taxes**, **spend money**, and **authorize appropriations**.<br><br>
  <strong>Step 2:</strong> This describes the **power of the purse**, Congress’s constitutional control over the federal budget.<br><br>
  <strong>Step 3:</strong> Eliminate:<br>
  - A (confirmation) isn’t mentioned.<br>
  - B (bicameralism) relates to House/Senate, not fiscal authority.<br>
  - D (investigation) is a separate oversight power.<br><br>
  <strong>Correct answer: C; Budgetary authority and power of the purse.</strong></p>`
},
{
  question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
  "The executive Power shall be vested in a President of the United States of America. ... He shall have Power, by and with the Advice and Consent of the Senate, to make Treaties, provided two-thirds of the Senators present concur; and he shall nominate, and by and with the Advice and Consent of the Senate, shall appoint Ambassadors, other public Ministers and Consuls, Judges of the supreme Court."<br><br>
  "He shall from time to time give to the Congress Information of the State of the Union, and recommend to their Consideration such Measures as he shall judge necessary and expedient; he may, on extraordinary Occasions, convene both Houses, or either of them."</p>
  <p><i>—U.S. Constitution, Article II, Sections 1–3</i></p>
  <p>Which of the following best reflects a check on presidential power described in the passage?</p>`,
  choices: [
    "The president may only serve two terms in office",
    "Congress can override a presidential veto by a two-thirds vote",
    "Senators must confirm many presidential appointments and treaties",
    "The House of Representatives may vote to remove the president from office"
  ],
  correctAnswer: 2,
  hint: "Focus on which part of the Constitution involves shared power between the president and Senate.",
  explanation: `<p><strong>Step 1:</strong> The passage describes presidential duties and powers that are explicitly shared with the Senate.<br><br>
  <strong>Step 2:</strong> This includes the **Advice and Consent Clause** — the Senate must approve treaties and appointments.<br><br>
  <strong>Step 3:</strong> Eliminate incorrect options:<br>
  - A refers to the 22nd Amendment, not this passage.<br>
  - B is a check by Congress but not mentioned here.<br>
  - D is correct in other contexts, but not related to appointments.<br><br>
  <strong>Correct answer: C; Senate confirms appointments and treaties.</strong></p>`
},


{
  question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
  "Our Government is founded upon the separation of powers among the legislative, executive and judicial branches. ... While Congress makes the laws and the President executes them, it is emphatically the province and duty of the judicial department to say what the law is."<br><br>
  "This duty, to declare what the law is, extends to all cases arising under the Constitution and laws of the United States. It is essential to the very definition of judicial power that the courts can strike down laws or executive actions that violate the Constitution."</p>
  <p><i>—Chief Justice John Marshall, Marbury v. Madison (1803)</i></p>
  <p>Which best describes the principle established in this case?</p>`,
  choices: [
    "The Supreme Court can review and reject actions of the other branches if unconstitutional",
    "The federal judiciary has no power to overrule Congress or the president",
    "The president’s veto power is the final check in lawmaking",
    "Federal courts must follow congressional intent, not interpret the Constitution themselves"
  ],
  correctAnswer: 0,
  hint: "This case defines the most fundamental power of the judiciary.",
  explanation: `<p><strong>Step 1:</strong> Marshall explicitly states that the judiciary must determine whether laws or actions are consistent with the Constitution.<br><br>
  <strong>Step 2:</strong> This established the doctrine of **judicial review**, giving the courts power to strike down unconstitutional laws.<br><br>
  <strong>Step 3:</strong> Eliminate incorrect answers:<br>
  - B is the opposite of judicial review.<br>
  - C relates to the executive branch, not the courts.<br>
  - D is not consistent with independent judicial interpretation.<br><br>
  <strong>Correct answer: A; Courts can reject unconstitutional actions by other branches.</strong></p>`
},


{
  question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
  "The executive branch today is not just the president and his cabinet. It includes hundreds of departments, agencies, and regulatory commissions that issue rules with the force of law, enforce those rules, and sometimes adjudicate disputes as well."<br><br>
  "This vast bureaucracy, often shielded from political accountability, can shape policy and public life in ways never envisioned in the Constitution. And while Congress may delegate authority, it must also maintain oversight and prevent unelected administrators from replacing the will of the people."</p>
  <p><i>—Congressional Testimony, Committee on Government Oversight, 2019</i></p>
  <p>What concern about the bureaucracy is raised by the author of this testimony?</p>`,
  choices: [
    "The federal bureaucracy is shrinking and losing effectiveness",
    "The president has lost complete control over the executive branch",
    "Bureaucrats often exercise quasi-legislative and quasi-judicial power without sufficient oversight",
    "Most federal agencies are unconstitutional under Article III of the Constitution"
  ],
  correctAnswer: 2,
  hint: "Look at the concern over unelected officials making and enforcing rules like a legislature or court.",
  explanation: `<p><strong>Step 1:</strong> The author worries that bureaucrats can **make rules**, **enforce them**, and **settle disputes** — mimicking all three branches of government.<br><br>
  <strong>Step 2:</strong> This reflects the concern that bureaucracies can become too powerful and bypass democratic accountability.<br><br>
  <strong>Step 3:</strong> Eliminate wrong answers:<br>
  - A is false — the concern is expansion, not shrinkage.<br>
  - B misstates the president’s general authority.<br>
  - D is incorrect — most agencies operate under Article I or II.<br><br>
  <strong>Correct answer: C; Bureaucrats exercise mixed powers without strong oversight.</strong></p>`
},


{
  question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
  "In 1973, Congress passed the War Powers Resolution in response to concerns over presidential overreach during the Vietnam War. The law requires the president to notify Congress within 48 hours of deploying military forces, and limits deployments to 60 days (plus 30 for withdrawal) unless Congress authorizes further action."<br><br>
  "Presidents have often challenged the law’s constitutionality or circumvented it by using military force under other legal authorities. Nevertheless, the resolution reflects congressional intent to reclaim its constitutional war-making powers."</p>
  <p><i>—Congressional Research Service Briefing, 2021</i></p>
  <p>Which of the following best describes the purpose of the War Powers Resolution?</p>`,
  choices: [
    "To expand the president’s authority to declare war without Congress",
    "To limit judicial oversight of military decisions",
    "To provide Congress greater oversight over military deployments",
    "To prevent Congress from interfering in diplomatic affairs"
  ],
  correctAnswer: 2,
  hint: "Think about how Congress reasserted itself after Vietnam.",
  explanation: `<p><strong>Step 1:</strong> The War Powers Resolution was passed to limit **unilateral presidential military action**.<br><br>
  <strong>Step 2:</strong> It attempts to restore congressional authority by requiring **notifications and limits**.<br><br>
  <strong>Step 3:</strong> Eliminate wrong answers:<br>
  - A is the opposite.<br>
  - B isn’t relevant — the courts play little role here.<br>
  - D misrepresents the focus — this is about war, not diplomacy.<br><br>
  <strong>Correct answer: C; Congress reasserting military oversight.</strong></p>`
},


{
  question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
  "The House of Representatives shall be composed of Members chosen every second Year by the People of the several States ... and the Number of Representatives shall not exceed one for every thirty Thousand, but each State shall have at least one Representative."<br><br>
  "The Senate of the United States shall be composed of two Senators from each State, chosen by the Legislature thereof for six Years; and each Senator shall have one Vote. ... The Senate shall have the sole Power to try all Impeachments."</p>
  <p><i>—U.S. Constitution, Article I, Sections 2 & 3</i></p>
  <p>Which structural feature of Congress is most clearly illustrated in the excerpt above?</p>`,
  choices: [
    "Separation of powers between the branches of government",
    "Judicial review of legislative actions",
    "Checks and balances between the House and Senate",
    "Bicameralism and distinct functions of the two chambers"
  ],
  correctAnswer: 3,
  hint: "Focus on how the two chambers are organized and what roles they play.",
  explanation: `<p><strong>Step 1:</strong> The passage outlines how the House and Senate are elected and their respective powers.<br><br>
  <strong>Step 2:</strong> These differences reflect **bicameralism**, the two-house structure of Congress.<br><br>
  <strong>Step 3:</strong> Eliminate wrong answers:<br>
  - A is broader and not the focus.<br>
  - B is about courts.<br>
  - C may sound correct but is vague — the excerpt focuses on **structure**, not just inter-chamber checks.<br><br>
  <strong>Correct answer: D; Bicameralism and distinct chamber roles.</strong></p>`
},
{
  question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
  "The process of appointing Supreme Court justices has become increasingly politicized, as nominees are scrutinized not only for their legal qualifications, but also for their perceived ideological leanings. This trend has led to more contentious confirmation hearings and party-line Senate votes."<br><br>
  "While the Constitution gives the president the power to nominate and the Senate the power to confirm, the increasing role of partisanship has raised concerns about whether judicial independence and impartiality are being compromised in the process."</p>
  <p><i>—Judiciary Committee Report, 2021</i></p>
  <p>What concern is raised in the excerpt regarding the judicial appointment process?</p>`,
  choices: [
    "The president no longer consults the Senate before making appointments",
    "The rise in ideological partisanship may undermine judicial independence",
    "Congress has removed the president’s power to nominate federal judges",
    "The Supreme Court is no longer subject to lifetime appointment protections"
  ],
  correctAnswer: 1,
  hint: "Focus on how partisanship affects the confirmation process and the legitimacy of the judiciary.",
  explanation: `<p><strong>Step 1:</strong> The excerpt discusses how political divisions have affected the confirmation of justices, with concerns about ideological bias and legitimacy.<br><br>
  <strong>Step 2:</strong> This raises a concern about the **erosion of judicial independence** if justices are viewed as partisan tools.<br><br>
  <strong>Step 3:</strong> Eliminate:<br>
  - A is false — consultation isn’t required.<br>
  - C is factually incorrect.<br>
  - D is false — lifetime tenure remains intact.<br><br>
  <strong>Correct answer: B; Partisan appointment battles may weaken judicial independence.</strong></p>`
},


{
  question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
  "The president shall have power to grant reprieves and pardons for offenses against the United States, except in cases of impeachment. This power is broad and discretionary. Historically, it has been used to correct injustices, reduce sentences, or issue blanket amnesty to groups."<br><br>
  "Some critics argue the pardon power is susceptible to abuse, especially if used to protect political allies or obstruct investigations. Nonetheless, the Constitution provides no external checks on this power once exercised."</p>
  <p><i>—National Constitution Center, 2020</i></p>
  <p>Which of the following best explains a constitutional characteristic of the presidential pardon power?</p>`,
  choices: [
    "It must be approved by both chambers of Congress before taking effect",
    "It cannot be used in federal criminal cases involving executive officials",
    "It is not subject to judicial or congressional reversal once granted",
    "It only applies to crimes committed within the last presidential term"
  ],
  correctAnswer: 2,
  hint: "Think about how unchecked the president's clemency power truly is once executed.",
  explanation: `<p><strong>Step 1:</strong> The Constitution gives the president broad power to pardon or reprieve individuals convicted of federal crimes.<br><br>
  <strong>Step 2:</strong> As the excerpt notes, **there are no formal checks** on this power once a pardon is issued — it’s final and cannot be reversed.<br><br>
  <strong>Step 3:</strong> Eliminate wrong answers:<br>
  - A is false — Congress has no role.<br>
  - B is incorrect — it can be used for any federal offense except impeachment.<br>
  - D is false — there’s no timing restriction.<br><br>
  <strong>Correct answer: C; It is not subject to reversal once granted.</strong></p>`
},


{
  question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
  "Independent regulatory commissions, like the Federal Reserve Board and the Federal Communications Commission, are tasked with overseeing critical sectors of the economy and society. Their members typically serve fixed terms and cannot be removed without cause."<br><br>
  "These agencies are intended to be insulated from day-to-day politics, allowing them to make long-term policy decisions based on technical expertise rather than electoral pressure. However, this independence has raised concerns about democratic accountability and transparency."</p>
  <p><i>—Brookings Institution Report, 2018</i></p>
  <p>Which of the following best describes a trade-off in the design of independent regulatory commissions?</p>`,
  choices: [
    "They gain expertise and stability at the cost of reduced political accountability",
    "They are more democratic than executive agencies because Congress directly oversees their meetings",
    "They operate without judicial oversight to preserve efficiency",
    "They are more likely to be shut down after every election cycle due to lack of support"
  ],
  correctAnswer: 0,
  hint: "The key issue is balancing independence and accountability in regulatory governance.",
  explanation: `<p><strong>Step 1:</strong> The excerpt explains how independent commissions are **shielded from political interference** but **less accountable**.<br><br>
  <strong>Step 2:</strong> The benefit is expertise and consistency; the downside is diminished oversight by elected officials.<br><br>
  <strong>Step 3:</strong> Eliminate wrong answers:<br>
  - B is incorrect — they are designed to avoid political oversight.<br>
  - C is false — they are still subject to judicial review.<br>
  - D is untrue — their fixed terms protect them from election cycles.<br><br>
  <strong>Correct answer: A; Expertise comes at the expense of political accountability.</strong></p>`
},


{
  question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
  "The House of Representatives ... shall have the sole Power of Impeachment. The Senate shall have the sole Power to try all Impeachments. ... When the President of the United States is tried, the Chief Justice shall preside."<br><br>
  "No person shall be convicted without the concurrence of two thirds of the Members present. Judgment shall not extend further than to removal from Office, and disqualification to hold and enjoy any Office of honor, Trust or Profit under the United States."</p>
  <p><i>—U.S. Constitution, Article I, Sections 2–3</i></p>
  <p>Which of the following is an accurate statement about impeachment based on the Constitution?</p>`,
  choices: [
    "The House convicts, and the Senate initiates charges",
    "The Senate both impeaches and removes federal officials",
    "The House impeaches, and the Senate tries and may convict by a two-thirds vote",
    "Only the Supreme Court may convict a president in an impeachment trial"
  ],
  correctAnswer: 2,
  hint: "Be careful to distinguish 'impeachment' from 'removal.'",
  explanation: `<p><strong>Step 1:</strong> The House has the **sole power to impeach** (i.e., bring charges). The Senate then **conducts the trial** and requires a two-thirds vote to convict.<br><br>
  <strong>Step 2:</strong> Impeachment is like an indictment; conviction = removal.<br><br>
  <strong>Step 3:</strong> Eliminate:<br>
  - A reverses the roles.<br>
  - B misstates the entire process.<br>
  - D is false — the Supreme Court has no such authority.<br><br>
  <strong>Correct answer: C; House impeaches, Senate convicts with 2/3 vote.</strong></p>`
},


{
  question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
  "Executive orders are binding directives issued by the president to manage operations of the federal government. While not legislation, they carry the force of law and can have sweeping effects on policy."<br><br>
  "Executive orders are limited in that they cannot create new statutory law or appropriate funds without Congress. However, they allow presidents to act swiftly, especially when congressional gridlock prevents action. Courts may review executive orders and strike them down if unconstitutional."</p>
  <p><i>—Congressional Research Service, 2022</i></p>
  <p>Which statement best reflects a check on executive orders mentioned in the passage?</p>`,
  choices: [
    "Congress must approve executive orders through majority vote",
    "Executive orders can be overturned by the vice president",
    "The Supreme Court may declare executive orders unconstitutional",
    "The president may only issue executive orders once per congressional session"
  ],
  correctAnswer: 2,
  hint: "Think about how the judicial branch may respond to executive action.",
  explanation: `<p><strong>Step 1:</strong> The passage describes how executive orders are subject to **judicial review**, just like laws.<br><br>
  <strong>Step 2:</strong> Courts can strike them down if they exceed constitutional or statutory limits.<br><br>
  <strong>Step 3:</strong> Eliminate:<br>
  - A is false — Congress plays no direct approval role.<br>
  - B is legally impossible.<br>
  - D is a made-up rule.<br><br>
  <strong>Correct answer: C; Executive orders are subject to judicial review.</strong></p>`
},
{
  question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
  “The accumulation of all powers, legislative, executive, and judiciary, in the same hands ... may justly be pronounced the very definition of tyranny.”<br>
  “The great security against a gradual concentration of the several powers in the same department consists in giving to those who administer each department the necessary constitutional means and personal motives to resist encroachments of the others.”<br><br>
  <i>—James Madison, Federalist No. 47 and 51, 1788</i></p>
  <p>Which constitutional principle is most strongly supported by the argument in the excerpt?</p>`,
  choices: [
    "Popular sovereignty",
    "Checks and balances",
    "Judicial supremacy",
    "Majority rule"
  ],
  correctAnswer: 1,
  hint: "Think about how branches keep each other from overpowering the others.",
  explanation: `<p><strong>Step 1:</strong> Madison argues that combining powers of government into one branch leads to tyranny — thus, separation is key.<br><br>
  <strong>Step 2:</strong> He emphasizes the necessity of **branches being able to resist each other’s encroachments**, which is the very definition of **checks and balances**.<br><br>
  <strong>Step 3:</strong> Eliminate wrong answers:<br>
  - A refers to people’s power — not branch relations.<br>
  - C is too narrow and not discussed.<br>
  - D is not relevant here.<br><br>
  <strong>Correct answer: B; Checks and balances.</strong></p>`
},


{
  question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
  “I do not think the founders anticipated a Congress which would sit by as its powers were steadily usurped by the Executive. The proliferation of executive agreements, undeclared wars, and the increasing use of executive orders with the force of law are evidence of this imbalance.”<br>
  “If the Congress does not reassert its constitutional powers, we risk the consolidation of authority in the hands of the president to an extent never intended by those who wrote the Constitution.”<br><br>
  <i>—Senator Robert Byrd, floor speech, 1995</i></p>
  <p>Which of the following best summarizes the concern expressed in the passage?</p>`,
  choices: [
    "Congress is too involved in shaping foreign policy",
    "The Supreme Court has failed to check presidential power",
    "The president has expanded executive authority beyond constitutional limits",
    "Federalism has eroded states’ rights due to judicial overreach"
  ],
  correctAnswer: 2,
  hint: "Focus on which branch the senator believes is accumulating too much power.",
  explanation: `<p><strong>Step 1:</strong> The speaker criticizes **Congress’s failure to resist executive power expansion**.<br><br>
  <strong>Step 2:</strong> He points to **executive agreements, undeclared wars, and executive orders**, all signs of growing **presidential power**.<br><br>
  <strong>Step 3:</strong> Eliminate wrong answers:<br>
  - A is opposite of the complaint.<br>
  - B is not mentioned.<br>
  - D is unrelated to the topic.<br><br>
  <strong>Correct answer: C; The president has expanded executive authority beyond limits.</strong></p>`
},


{
  question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
  “The President is the Chief Executive, and the bureaucracy is the instrument through which executive power is carried out. Yet, over time, many agencies have acquired quasi-legislative and quasi-judicial powers, issuing rules and resolving disputes without direct presidential involvement.”<br>
  “While this autonomy may promote technical expertise and efficiency, it also raises questions about accountability, especially when bureaucrats make decisions that affect millions of Americans without being elected.”<br><br>
  <i>—Congressional Testimony on Bureaucratic Accountability, 2009</i></p>
  <p>Which of the following best describes a tension in the modern federal bureaucracy illustrated in the passage?</p>`,
  choices: [
    "Bureaucracies must receive Supreme Court approval to issue rules",
    "The president personally supervises all bureaucratic rulemaking",
    "Bureaucracies balance independence and the need for democratic accountability",
    "Congress directly appoints bureaucrats to all agency positions"
  ],
  correctAnswer: 2,
  hint: "The key issue is balancing technical expertise with accountability to the public.",
  explanation: `<p><strong>Step 1:</strong> The passage explains how agencies carry out executive functions **but also act like lawmakers and judges** — independently.<br><br>
  <strong>Step 2:</strong> This autonomy promotes efficiency but reduces **democratic oversight**.<br><br>
  <strong>Step 3:</strong> Eliminate wrong answers:<br>
  - A is false — court approval isn’t needed.<br>
  - B is inaccurate — presidents do not oversee everything.<br>
  - D is wrong — appointments are generally made by the president.<br><br>
  <strong>Correct answer: C; Bureaucracies walk the line between autonomy and accountability.</strong></p>`
},


{
  question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
  “Although members of the House and Senate are elected to represent their constituents, the structure of Congress ensures that each chamber functions differently. The House, with its rules-based environment and two-year terms, is designed for responsiveness to the public, while the Senate’s six-year terms and smaller membership promote deliberation and stability.”<br>
  “This bicameral system reflects the Founders’ desire to balance popular opinion with measured governance, preventing rapid swings in national policy due to short-term pressures.”<br><br>
  <i>—Library of Congress, Legislative Structure Overview, 2020</i></p>
  <p>Which feature of Congress described in the passage reflects the concept of institutional design promoting stability?</p>`,
  choices: [
    "The House’s ability to initiate revenue bills",
    "The Senate’s longer terms and smaller size",
    "The president’s veto power over Congress",
    "The electoral college system for selecting representatives"
  ],
  correctAnswer: 1,
  hint: "Focus on which chamber is structured to deliberate more slowly and resist quick public shifts.",
  explanation: `<p><strong>Step 1:</strong> The Senate is designed to **slow down legislation** and provide **longer-term perspective**.<br><br>
  <strong>Step 2:</strong> Its six-year terms and smaller, staggered elections ensure **measured governance**.<br><br>
  <strong>Step 3:</strong> Eliminate:<br>
  - A is about fiscal policy, not structure.<br>
  - C is about the executive branch.<br>
  - D describes the presidency, not Congress.<br><br>
  <strong>Correct answer: B; The Senate's design promotes stability in policymaking.</strong></p>`
},


{
  question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
  “The Supreme Court’s decision in <i>Marbury v. Madison</i> established the principle of judicial review, asserting that it is the duty of the judiciary to say what the law is. This power enables the Court to invalidate laws or executive actions that conflict with the Constitution.”<br>
  “Although not explicitly stated in the Constitution, judicial review has become a cornerstone of the American legal system, allowing the judiciary to serve as a check on the other branches and uphold constitutional supremacy.”<br><br>
  <i>—Oyez Project Summary of Marbury v. Madison (1803)</i></p>
  <p>What is the most important implication of the Court’s assertion in this case?</p>`,
  choices: [
    "It gave the Court the power to enforce laws passed by Congress",
    "It allowed the Court to select new justices independently",
    "It granted Congress the power to overturn Supreme Court decisions",
  "It established judicial review, enhancing the judiciary’s role as a check"
  ],
  correctAnswer: 3,
  hint: "Think about what authority the Court claimed for itself in Marbury v. Madison.",
  explanation: `<p><strong>Step 1:</strong> <i>Marbury v. Madison</i> is famous for establishing **judicial review** — the power to declare laws unconstitutional.<br><br>
  <strong>Step 2:</strong> This shifted power toward the judiciary as a meaningful **check on the other branches**.<br><br>
  <strong>Step 3:</strong> Eliminate:<br>
  - A is false — enforcement is the executive’s job.<br>
  - B is completely false — the president nominates justices.<br>
  - C is wrong — Congress can’t overturn decisions directly.<br><br>
  <strong>Correct answer: D; Judicial review made the judiciary a true co-equal branch.</strong></p>`
},
{
  question: `<p>In the U.S. Congress, a discharge petition is most often used as a way to:</p>`,
  choices: [
 "Force a bill out of committee and onto the House floor for a vote",
    "Override a presidential veto on a controversial bill",
    "Suspend Senate filibuster rules and invoke cloture",
    "Remove a member of Congress from office following a scandal"
  ],
  correctAnswer: 0,
  hint: "Think about what happens when a bill is 'stuck' in committee.",
  explanation: `<p><strong>Step 1:</strong> A discharge petition is a procedural tactic used in the **House of Representatives**.<br><br>
  <strong>Step 2:</strong> Its purpose is to force a bill out of committee **when the majority of House members sign it**.<br><br>
  <strong>Step 3:</strong> Eliminate incorrect options:<br>
  - B refers to veto overrides.<br>
  - C is about the Senate, not the House.<br>
  - D is done via expulsion, not discharge petitions.<br><br>
  <strong>Correct answer: A — To force a bill out of committee for House debate.</strong></p>`
},

{
  question: `<p>Which of the following best describes an iron triangle?</p>`,
  choices: [
    "A structure where the courts, Congress, and the president resolve constitutional disputes",
    "An alliance of the president, Congress, and foreign nations to negotiate trade agreements",
    "A policy-making relationship among congressional committees, bureaucratic agencies, and interest groups",
    "A process by which all three branches of government interpret federal law simultaneously"
  ],
  correctAnswer: 2,
  hint: "Think about who really drives public policy behind the scenes.",
  explanation: `<p><strong>Step 1:</strong> Iron triangles describe stable relationships in policymaking.<br><br>
  <strong>Step 2:</strong> The three corners are:<br>
  - A **congressional committee** (which writes legislation),<br>
  - A **bureaucratic agency** (which enforces policy), and<br>
  - An **interest group** (which lobbies both).<br><br>
  <strong>Step 3:</strong> This informal alliance influences policy outcomes.<br><br>
  <strong>Correct answer: C; Policy-making relationships between committees, bureaucracies, and lobbyists.</strong></p>`
},

{
  question: `<p>In the U.S. Senate, the practice of a filibuster can most directly be ended by:</p>`,
  choices: [
    "Unanimous consent from both parties",
    "A ruling by the vice president as presiding officer",
    "The passage of a cloture motion with 60 votes",
    "A joint resolution from the House of Representatives"
  ],
  correctAnswer: 2,
  hint: "The Senate has a special vote threshold to break this type of delay.",
  explanation: `<p><strong>Step 1:</strong> A filibuster allows unlimited debate in the Senate.<br><br>
  <strong>Step 2:</strong> It can be ended with **cloture**, which currently requires **60 votes**.<br><br>
  <strong>Step 3:</strong> Eliminate wrong options:<br>
  - A is not required.<br>
  - B has no such authority.<br>
  - D comes from the wrong chamber.<br><br>
  <strong>Correct answer: C; Cloture vote with 60 senators.</strong></p>`
},

{
  question: `<p>Which of the following best illustrates the concept of "executive orders" as used by presidents?</p>`,
  choices: [
    "They are vetoes that cannot be overridden by Congress",
    "They are laws passed by executive agencies",
    "They are formal agreements made with foreign nations",
    "They are directives from the president that have the force of law without congressional approval"
  ],
  correctAnswer: 3,
  hint: "They're a key tool of unilateral presidential action.",
  explanation: `<p><strong>Step 1:</strong> Executive orders are presidential directives that carry the force of law.<br><br>
  <strong>Step 2:</strong> They do not require congressional approval, though they can be challenged in court or overturned by future presidents.<br><br>
  <strong>Step 3:</strong> Eliminate incorrect choices:<br>
  - A is incorrect — vetoes are separate powers.<br>
  - B misstates agencies’ roles.<br>
  - C refers to treaties or executive agreements.<br><br>
  <strong>Correct answer: D; Presidential directives with legal force.</strong></p>`
},

{
  question: `<p>The federal bureaucracy exercises quasi-legislative powers primarily by:</p>`,
  choices: [
    "Impeaching elected officials who violate ethics rules",
    "Issuing rules and regulations to enforce laws passed by Congress",
    "Passing budget resolutions to allocate federal funds",
    "Drafting constitutional amendments when Congress fails to act"
  ],
  correctAnswer: 1,
  hint: "Think about how agencies 'fill in the blanks' of congressional legislation.",
  explanation: `<p><strong>Step 1:</strong> Bureaucracies are empowered to issue **regulations**, which operate like laws.<br><br>
  <strong>Step 2:</strong> These rules help interpret and implement broad congressional statutes.<br><br>
  <strong>Step 3:</strong> This is known as **quasi-legislative authority**.<br><br>
  <strong>Correct answer: B; They issue legally binding rules under authority granted by Congress.</strong></p>`
},
 {
    question: `<p>Which of the following best illustrates the concept of judicial activism?</p>`,
    choices: [
      "A justice interpreting the Constitution strictly as written",
      "A justice deferring to precedent even when they disagree with the ruling",
      "A justice overturning precedent to achieve a perceived social good",
      "A justice recusing themselves due to potential conflict of interest"
    ],
    correctAnswer: 2,
    hint: "This approach often involves bold interpretations and policy consequences.",
    explanation: `<p><strong>Step 1:</strong> Judicial activism refers to judges making decisions that shape policy and depart from precedent.<br><br><strong>Step 2:</strong> It is often associated with using the bench to promote social reform or reinterpret the Constitution in modern terms.<br><br><strong>Step 3:</strong> Eliminate distractors:<br>- A describes originalism.<br>- B describes judicial restraint.<br>- D is about ethics, not ideology.<br><br><strong>Correct answer: C — A justice overturning precedent to achieve a perceived social good.</strong></p>`
  },
  {
    question: `<p>Congressional oversight is best illustrated by which of the following?</p>`,
    choices: [
      "The House impeaching a federal judge",
      "The Senate ratifying a treaty",
      "A committee holding a hearing on wasteful spending by a federal agency",
      "The Speaker of the House deciding the floor schedule"
    ],
    correctAnswer: 2,
    hint: "Think about how Congress keeps the bureaucracy in check.",
    explanation: `<p><strong>Step 1:</strong> Oversight involves monitoring how laws are implemented by the executive branch.<br><br><strong>Step 2:</strong> One major method is through <strong>hearings</strong> held by committees.<br><br><strong>Step 3:</strong> Eliminate incorrect choices:<br>- A is about impeachment.<br>- B is a formal power of advice/consent.<br>- D is about leadership duties.<br><br><strong>Correct answer: C; Hearings about bureaucratic actions demonstrate oversight.</strong></p>`
  },
  {
    question: `<p>Which of the following is an example of an independent regulatory agency?</p>`,
    choices: [
      "Department of State",
      "Environmental Protection Agency (EPA)",
      "Federal Reserve Board",
      "Office of Management and Budget (OMB)"
    ],
    correctAnswer: 2,
    hint: "Think about agencies that make rules and are insulated from executive control.",
    explanation: `<p><strong>Step 1:</strong> Independent regulatory agencies regulate parts of the economy and are not under full presidential control.<br><br><strong>Step 2:</strong> The Federal Reserve Board (the Fed) sets monetary policy independently.<br><br><strong>Step 3:</strong> EPA is an executive agency; State and OMB are cabinet or executive offices.<br><br><strong>Correct answer: C; The Federal Reserve Board is an independent regulatory agency.</strong></p>`
  },
{
    question: `<p>Which of the following best illustrates the concept of judicial activism?</p>`,
    choices: [
      "A justice interpreting the Constitution strictly as written",
      "A justice deferring to precedent even when they disagree with the ruling",
      "A justice overturning precedent to achieve a perceived social good",
      "A justice recusing themselves due to potential conflict of interest"
    ],
    correctAnswer: 2,
    hint: "This approach often involves bold interpretations and policy consequences.",
    explanation: `<p><strong>Step 1:</strong> Judicial activism refers to judges making decisions that shape policy and depart from precedent.<br><br>
    <strong>Step 2:</strong> It is often associated with using the bench to promote social reform or reinterpret the Constitution in modern terms.<br><br>
    <strong>Step 3:</strong> Eliminate distractors:<br>
    - A describes originalism.<br>
    - B describes judicial restraint.<br>
    - D is about ethics, not ideology.<br><br>
    <strong>Correct answer: C; A justice overturning precedent to achieve a perceived social good is a classic example of judicial activism.</strong></p>`
  },
  {
    question: `<p>Congressional oversight is best illustrated by which of the following?</p>`,
    choices: [
      "The House impeaching a federal judge",
      "The Senate ratifying a treaty",
      "A committee holding a hearing on wasteful spending by a federal agency",
      "The Speaker of the House deciding the floor schedule"
    ],
    correctAnswer: 2,
    hint: "Think about how Congress keeps the bureaucracy in check.",
    explanation: `<p><strong>Step 1:</strong> Oversight involves monitoring how laws are implemented by the executive branch.<br><br>
    <strong>Step 2:</strong> One major method is through <strong>hearings</strong> held by committees.<br><br>
    <strong>Step 3:</strong> Eliminate incorrect choices:<br>
    - A is about impeachment.<br>
    - B is a formal power of advice/consent.<br>
    - D is about leadership duties.<br><br>
    <strong>Correct answer: C; Hearings about bureaucratic actions demonstrate oversight.</strong></p>`
  },
  {
    question: `<p>Which of the following is an example of an independent regulatory agency?</p>`,
    choices: [
      "Department of State",
      "Environmental Protection Agency (EPA)",
      "Federal Reserve Board",
      "Office of Management and Budget (OMB)"
    ],
    correctAnswer: 2,
    hint: "Think about agencies that make rules and are insulated from executive control.",
    explanation: `<p><strong>Step 1:</strong> Independent regulatory agencies regulate parts of the economy and are not under full presidential control.<br><br>
    <strong>Step 2:</strong> The Federal Reserve Board (the Fed) sets monetary policy independently.<br><br>
    <strong>Step 3:</strong> EPA is an executive agency; State and OMB are cabinet or executive offices.<br><br>
    <strong>Correct answer: C; The Federal Reserve Board is an independent regulatory agency.</strong></p>`
  },
{
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    "In administering the laws passed by Congress, federal agencies must strike a balance between adhering strictly to statutory mandates and applying discretion to meet practical needs. Agencies are often criticized for 'overreach' when they issue regulations that expand the meaning of legislative texts. Yet, without some degree of flexibility, bureaucrats would be paralyzed by legislative gaps and ambiguity. The real tension lies not in whether the bureaucracy should wield power, but how transparent, accountable, and consistent that exercise of power is." <br><br>
    Based on the passage, which of the following best describes the role of bureaucratic discretion in implementing federal policy?</p>`,
    choices: [
      "Bureaucrats have no authority to interpret laws and must follow them strictly as written.",
      "Federal agencies apply their own political views when enforcing federal statutes.",
      "Agencies must often fill in gaps left by Congress, using discretion within legal limits.",
      "Bureaucrats should defer to Congress before taking action on vague laws."
    ],
    correctAnswer: 2,
    hint: "The passage acknowledges the need for flexibility due to legislative ambiguity.",
    explanation: `<p><strong>Step 1:</strong> The excerpt clearly highlights that agencies must apply discretion when laws are vague.<br><br>
    <strong>Step 2:</strong> This describes the concept of bureaucratic discretion—agency officials using judgment when applying policy.<br><br>
    <strong>Step 3:</strong> Eliminate:<br>
    - A is overly rigid and ignores ambiguity.<br>
    - B misrepresents the role of discretion.<br>
    - D is not legally required and would halt bureaucratic function.<br><br>
    <strong>Correct answer: C; Agencies often must interpret laws and fill in details when statutes are unclear.</strong></p>`
  },
  {
    question: `<p>Which of the following best explains why the president may struggle to control the federal bureaucracy?</p>`,
    choices: [
      "Federal agencies operate entirely independently and cannot be overseen by elected officials.",
      "Bureaucratic agencies are primarily loyal to the president, not to Congress.",
      "The president lacks authority to appoint agency heads or reorganize the executive branch.",
      "The bureaucracy has institutional power, expertise, and legal protections that insulate it from direct presidential control."
    ],
    correctAnswer: 3,
    hint: "Think about the size, permanence, and legal structure of the bureaucracy.",
    explanation: `<p><strong>Step 1:</strong> While the president appoints agency leaders, career bureaucrats often outlast any single administration.<br><br>
    <strong>Step 2:</strong> Many bureaucrats are protected by civil service laws, and agencies possess deep institutional knowledge.<br><br>
    <strong>Step 3:</strong> Eliminate:<br>
    - A is false; Congress and the president do have oversight powers.<br>
    - B is incorrect; many agencies act independently and may even resist executive direction.<br>
    - C is wrong; the president does appoint many leaders.<br><br>
    <strong>Correct answer: D; Bureaucratic insulation through legal and institutional design makes control difficult.</strong></p>`
  },
  {
    question: `<p>Which of the following actions would be an example of a president attempting to influence the judiciary?</p>`,
    choices: [
      "Proposing a constitutional amendment to limit judicial terms",
      "Vetoing a bill passed by Congress",
      "Appointing a federal judge who aligns with their ideological perspective",
      "Issuing an executive order about military policy"
    ],
    correctAnswer: 2,
    hint: "Presidents cannot directly control courts, but they do influence them in a key constitutional way.",
    explanation: `<p><strong>Step 1:</strong> The Constitution gives the president the power to nominate judges, with Senate confirmation.<br><br>
    <strong>Step 2:</strong> Presidents often select judges who reflect their ideology to shape legal interpretation.<br><br>
    <strong>Step 3:</strong> Eliminate:<br>
    - A is a congressional power.<br>
    - B is a legislative check, unrelated to the judiciary.<br>
    - D pertains to executive authority, not courts.<br><br>
    <strong>Correct answer: C; Presidents shape the judiciary through appointments.</strong></p>`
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