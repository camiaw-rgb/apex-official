const questions = [
{
  question: `<p><strong>Use the text below to answer the following question</strong><br><br>[W]hile Internet politics may revitalize participation, it may not have the same effect on parties. Instead, the Internet promises to create more customized relationships between candidates and supporters that could strengthen their political bonds. The success of Obama’s Internet campaign rested in part on a web presence that users could tailor to suit their needs and wishes so that they could take the initiative, if so inclined, to organize events, write testimonials, give money, volunteer, or persuade friends and neighbors about the strengths of the candidate.
<br><br>
. . . Unlike television, Internet communication is individualized and personalized, and candidates who know how to use it can do so to create a loyal following. It is an open question whether the social networking tools made possible by technological advances and effectively employed by the Obama campaigns will continue to engage voters when other candidates try to use them, or whether 2008 and 2012 will stand alone as campaigns featuring a charismatic candidate who understood how to present himself online. Hillary Clinton’s struggle to reach Millennial voters speaks to the importance of the messenger over the medium.
<br><br><i>John Kenneth White and Matthew R. Kerbel, Party On! Political Parties from Hamilton and Jefferson to Trump, 2017</i><br><br>The new developments in campaigning described in the passage have the greatest impact on which of the following trends?</p>`,
  choices: [
    "The increase in open primaries",
    "The rise of candidate-centered campaigns",
    "The reduction of limits on campaign donations",
    "The increase in unity within political parties"
  ],
  correctAnswer: 1,
  hint: "What type of campaign style is built around direct candidate–voter interaction, often using media like the Internet?",
  explanation: `The passage emphasizes how Internet tools have allowed candidates to build direct, personalized relationships with voters, which reduces the traditional role of political parties. This describes the rise of candidate-centered campaigns, where candidates shape their own brands, fundraising, and outreach strategies independently. Therefore, choice B is correct. The other choices are unrelated to the passage’s focus on campaign style and voter interaction.`
},
{
  question: `<p><strong>Use the text below to answer the following question</strong><br><br>[W]hile Internet politics may revitalize participation, it may not have the same effect on parties. Instead, the Internet promises to create more customized relationships between candidates and supporters that could strengthen their political bonds. The success of Obama’s Internet campaign rested in part on a web presence that users could tailor to suit their needs and wishes so that they could take the initiative, if so inclined, to organize events, write testimonials, give money, volunteer, or persuade friends and neighbors about the strengths of the candidate.
<br><br>
. . . Unlike television, Internet communication is individualized and personalized, and candidates who know how to use it can do so to create a loyal following. It is an open question whether the social networking tools made possible by technological advances and effectively employed by the Obama campaigns will continue to engage voters when other candidates try to use them, or whether 2008 and 2012 will stand alone as campaigns featuring a charismatic candidate who understood how to present himself online. Hillary Clinton’s struggle to reach Millennial voters speaks to the importance of the messenger over the medium.
<br><br><i>John Kenneth White and Matthew R. Kerbel, Party On! Political Parties from Hamilton and Jefferson to Trump, 2017</i><br><br>Given the evolution of campaign communication described in the passage, which of the following is a way that political candidates most likely would use these tools to reach the broadest possible base of supporters?</p>`,
  choices: [
    "Creating a direct e-mail campaign targeting college students to increase campaign donations",
    "Holding large political rallies to appeal to base constituents and establish an ideologically unified party",
    "Using social media tools to target different demographic and political groups with messages designed to appeal to them",
    "Publishing op-ed columns about prominent campaign issues in national newspapers"
  ],
  correctAnswer: 2,
  hint: "The passage emphasizes personalization and tailoring messages. Which tool best allows that on a mass scale?",
  explanation: `The passage describes how modern campaigns use Internet tools to create individualized, targeted outreach strategies. Social media platforms allow candidates to tailor messages to specific demographics, such as young voters, veterans, or suburban women, which increases engagement across a broad base. Therefore, choice C is correct. Choice A is too narrow, B focuses on traditional strategies, and D lacks the personal tailoring described.`
},
{
  question: `<p><img src="https://i.ibb.co/JWVxpMvJ/Screen-Shot-2025-07-19-at-5-26-09-PM.png" width="300"><br><br>What do the data in the bar graph indicate about how Gary Johnson’s candidacy affected the 2016 election?</p>`,
  choices: [
    "The data in the bar graph illustrate that Gary Johnson's candidacy likely increased voter turnout because people were excited about his candidacy.",
    "The data in the bar graph show that since Gary Johnson’s supporters were split between Hillary Clinton and Donald Trump, his candidacy did not have an impact on the outcome of the election.",
    "The data in the bar graph illustrate that Gary Johnson’s focus on getting his name on the ballot in swing states helped Hillary Clinton’s election effort in those swing states.",
    "The data in the chart show that Gary Johnson attracted mostly voters who leaned toward Donald Trump, which could have helped him win the popular vote."
  ],
  correctAnswer: 1,
  hint: "Did Johnson pull disproportionately from one major candidate or was his support more evenly divided?",
  explanation: `The graph shows that Gary Johnson's supporters were nearly evenly split between those who preferred Hillary Clinton (about 38%) and those who preferred Donald Trump (about 35%). This suggests that his candidacy drew roughly equally from both major parties, meaning it did not significantly alter the overall balance. Therefore, choice B is correct. Choice A makes an assumption not supported by the data. Choice C refers to ballot access but isn’t reflected in the graph. Choice D incorrectly states that Johnson drew mostly from Trump supporters, which the graph contradicts.`
},
{
  question: `<p><img src="https://i.ibb.co/HTnPmF2c/Screen-Shot-2025-07-19-at-5-29-04-PM.png" width="300"><br>Which of the following describes a visual limitation of the bar graph?`,
  choices: [
    "Even though the bar graph contains data from 1998 to 2014, there is no illustration of how spending is broken down by specific years or elections.",
    "The bar graph lists only corporations among the organizations that gave the most money for federal lobbying.",
    "The bar graph depicts only special-interest fund-raising during the midterm election season as an indication of the influence of money in politics.",
    "The bar graph does not provide as good of a comparison as a pie chart would provide."
  ],
  correctAnswer: 0,
  hint: "Does the graph provide any way to distinguish *when* these amounts were spent?",
  explanation: `The main visual limitation of this bar graph is that it presents total lobbying expenditures from 1998 to 2014, but does not break down the data by year or election cycle. This makes it impossible to see trends over time or determine whether spikes occurred around specific policy battles or elections. Therefore, choice A is correct. Choice B is incorrect because several interest groups listed are not corporations (e.g., AARP, AMA). Choice C introduces an unsupported assumption. Choice D is a matter of preference, not a substantive limitation.`
},
{
  question: `<p><img src="https://i.ibb.co/HTnPmF2c/Screen-Shot-2025-07-19-at-5-29-04-PM.png" width="300"><br>If one were interested in showing how much certain industries spend on lobbying, the best way to change the visual would be to:</p>`,
  choices: [
    "exclude the Chamber of Commerce from the data and draw a pie chart",
    "categorize the data by industry group and combine the data so that a bar represents each group",
    "change to a line graph with the x-axis (horizontal) displaying industry group and the y-axis (vertical) showing total money spent on lobbying",
    "create a table showing the money spent by the Chamber of Commerce for each year from 1998 through 2014"
  ],
  correctAnswer: 1,
  hint: "Think about how to best compare total lobbying influence across sectors (like energy, healthcare, tech).",
  explanation: `The current bar graph lists individual organizations, but does not group them by industry (e.g., healthcare, energy, tech). To analyze industry-level influence, a clearer visual would group these organizations by sector and combine their totals. For example, healthcare-related groups like AMA, PhRMA, and AHA could be aggregated. Therefore, choice B is correct. A pie chart or line graph wouldn't clearly show industry totals. A Chamber-only table misses the broader industry question.`
},
{
  question: `<p>Which of the following best explains how political parties use party platforms?</p>`,
  choices: [
    "Parties use their platform as a binding document that dictates how candidates in office will vote on issues.",
    "Platforms are used to inform voters of how individual candidates within the party voted on recent public policy issues.",
    "Parties use platforms as a means to raise large amounts of money from federal matching grants.",
    "The platform is used to define the party's stance on political issues."
  ],
  correctAnswer: 3,
  hint: "Platforms are primarily a communication tool to express what the party stands for — not a legal requirement or funding tool.",
  explanation: `Party platforms are statements of principles and policy goals released during national conventions, typically every four years. They are used to outline the party’s ideological positions on key issues and to present a unified message to voters. They are **not binding** on elected officials, nor are they tied to individual candidate voting records or funding mechanisms. Therefore, choice D is correct.`
},
{
  question: `<p>Which of the following best explains the role of parties in Congress?</p>`,
  choices: [
    "Parties organize government by selecting chamber leadership and determining committee membership.",
    "Parties form to facilitate elections and have little influence on the structure and function of legislatures.",
    "Parties raise money to fund spending on important bills in Congress.",
    "Parties determine the presidential primary schedule."
  ],
  correctAnswer: 0,
  hint: "Think about how Congress is structured: who assigns leadership roles and controls committee appointments?",
  explanation: `In Congress, political parties play a critical role in structuring legislative activity. The majority party in each chamber determines leadership positions such as Speaker of the House or Senate Majority Leader and controls committee assignments, which in turn influences the legislative agenda. This makes choice A correct. Choice B is false — parties are deeply embedded in congressional structure. Choice C misrepresents party functions. Choice D applies to state parties and presidential primaries, not congressional organization.`
},
{
  question: `<p>Increases in the amount of money spent on national defense and security contracts, such as those that occurred after the 9/11 terrorist attacks and during the subsequent wars in Iraq and Afghanistan, would most likely have which of the following consequences?</p>`,
  choices: [
    "There would be an increase in the number of ideological social movements that seek to influence the federal budget.",
    "Defense contractors would increase their lobbying efforts in order to improve their chances of winning a contract.",
    "A single-issue group would form to take out political ads opposing increased federal spending.",
    "A political party realignment would occur, shifting more voters into the Democratic Party."
  ],
  correctAnswer: 1,
  hint: "What would businesses competing for federal contracts logically do to gain an advantage?",
  explanation: `When federal spending increases in a particular sector — such as defense — interest groups and corporations that stand to benefit often increase their lobbying efforts to secure contracts and influence appropriations. This behavior aligns with rational-choice theory and the role of interest groups in the policymaking process. Therefore, choice B is correct. The other options are speculative or unrelated to the predictable lobbying behavior of defense contractors.`
},
{
  question: `<p>In <em>Citizens United v. Federal Election Commission</em> (2010), the Supreme Court ruled that corporations and labor unions could spend unlimited amounts of money on political advertising. Which of the following was the basis for the Court’s ruling?</p>`,
  choices: [
    "The freedom of assembly in the First Amendment",
    "The due process clause in the Fourteenth Amendment",
    "The equal protection clause in the Fourteenth Amendment",
   "The freedom of speech in the First Amendment"
  ],
  correctAnswer: 3,
  hint: "Which part of the Constitution protects political expression, even for organizations like corporations?",
  explanation: `The Supreme Court ruled in <em>Citizens United v. FEC</em> (2010) that political spending by corporations, associations, and labor unions is a form of protected speech under the First Amendment. The Court held that restricting independent expenditures violated freedom of speech. Therefore, choice D is correct. The other clauses listed in the Fourteenth Amendment relate to state action and equality, not political speech.`
},
{
  question: `<p>Which of the following quotes from the <em>Federalist Papers</em> best supports the decision in <em>Citizens United v. Federal Election Commission</em> (2010)?</p>`,
  choices: [
    "“But the most common and durable source of factions has been the various and unequal distribution of property. Those who hold and those who are without property have ever formed distinct interests in society.”",
    "“If men were angels, no government would be necessary. If angels were to govern men, neither external nor internal controls on government would be necessary. In framing a government which is to be administered by men over men, the great difficulty lies in this: you must first enable the government to control the governed; and in the next place oblige it to control itself.”",
    "“Liberty is to faction what air is to fire. . . . But it could not be less folly to abolish liberty, which is essential to political life, because it nourishes faction, than it would be to wish the annihilation of air, which is essential to animal life, because it imparts to fire its destructive agency.”",
    "“If, then, the courts of justice are to be considered as the bulwarks [defensive walls] of a limited Constitution against legislative encroachments, this consideration will afford a strong argument for the permanent tenure of judicial offices, since nothing will contribute so much as this to that independent spirit in the judges, which must be essential to the faithful performance of so arduous a duty.”"
  ],
  correctAnswer: 2,
  hint: "Which quote defends the idea that freedom of expression, even if it causes division, must be protected?",
  explanation: `The quote in choice C, from <em>Federalist No. 10</em> by James Madison, defends liberty even though it gives rise to faction — the same principle used in the Supreme Court’s decision in <em>Citizens United</em>. The Court ruled that limiting political speech, even from corporations and unions, would violate the essential liberty of free expression. This mirrors Madison’s warning that trying to suppress faction by limiting liberty is more dangerous than faction itself. The other quotes focus on judicial independence, human nature, and class conflict, which are less directly tied to the First Amendment rationale behind the case.`
},
  {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “Congress — if it is to divide the States — must identify those jurisdictions to be singled out on a basis that makes sense in light of current conditions. It cannot rely simply on the past. Our country has changed. While any racial discrimination in voting is too much, Congress must ensure that the legislation it passes to remedy that problem speaks to current conditions... The formula [from Section 4(b) of the Voting Rights Act] can no longer be used as a basis for subjecting jurisdictions to preclearance.”<br><br>
    — Chief Justice John Roberts, majority opinion in <em>Shelby County v. Holder</em> (2013)</p>
    <p>Which of the following most accurately reflects the impact of the decision referenced in the excerpt?</p>`,
    choices: [
      "It expanded federal oversight of voter ID laws across all states regardless of historical discrimination",
      "It immediately struck down all portions of the Voting Rights Act of 1965 as unconstitutional",
      "It invalidated the formula used to determine which jurisdictions required preclearance, weakening federal enforcement of voting rights",
      "It led to a national voter registration requirement for federal elections"
    ],
    correctAnswer: 2,
    hint: "Think about what happened to Section 5 of the VRA once Section 4(b) was struck down.",
    explanation: `The Supreme Court in <em>Shelby County v. Holder</em> (2013) invalidated the coverage formula in Section 4(b) of the Voting Rights Act, which determined which jurisdictions required federal preclearance before changing voting laws. Without an updated formula, Section 5 became unenforceable, weakening federal protections. Other answer choices describe incorrect effects not caused by this decision.`
  },
  {
    question: `<p>Which of the following best explains why third-party candidates struggle to gain significant traction in U.S. national elections despite sometimes garnering public support on key issues?</p>`,
    choices: [
      "Constitutional amendments prohibit candidates outside the two major parties from appearing on presidential ballots",
      "The winner-take-all electoral system and lack of proportional representation discourage support for third parties",
      "Media coverage and debates are constitutionally required to exclude third-party voices",
      "State election laws prevent third-party candidates from receiving any electoral votes even if they win a state"
    ],
    correctAnswer: 1,
    hint: "Think about how votes for a third-party candidate translate under a winner-take-all system.",
    explanation: `The U.S. uses a single-member district and winner-take-all model, which discourages third-party support because votes for them rarely translate into seats or electoral votes. Voters often avoid "wasting" their vote. None of the other options reflect institutional or constitutional realities.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “The Court today sustains the Act's limitations on individual contributions, because they serve the basic governmental interest in safeguarding the integrity of elections. However, the Court also holds that limits on a candidate’s own spending of personal funds violate the First Amendment’s protection of free speech. The Act’s contribution limits focus on the danger of quid pro quo corruption, while independent expenditures and personal spending do not pose the same direct threat.”<br><br>
    — Excerpt from <em>Buckley v. Valeo</em>, 424 U.S. 1 (1976)</p>
    <p>Based on the Court’s reasoning, which of the following actions would most likely be upheld as constitutional?</p>`,
    choices: [
      "Congress passes a law prohibiting all PACs from spending more than $500,000 per election",
      "A state limits a candidate from donating more than $50,000 to their own campaign",
      "A federal law limits the amount individuals can donate directly to candidates to reduce corruption",
      "Congress restricts candidates from airing more than five political ads per week"
    ],
    correctAnswer: 2,
    hint: "Look at how the Court distinguishes between contributions and expenditures.",
    explanation: `<em>Buckley v. Valeo</em> upheld limits on individual contributions because they help prevent corruption, but struck down limits on personal spending and independent expenditures as unconstitutional restrictions on speech. The correct answer reflects this nuanced distinction.`
  },
  {
    question: `<p>Which of the following best describes a function of interest groups in American politics that is distinct from political parties?</p>`,
    choices: [
      "Mobilizing voters for partisan elections through voter registration drives",
      "Nominating candidates to run for public office under their label",
      "Raising money to support candidates aligned with their views through PACs and Super PACs",
      "Creating electoral coalitions of voters who share broad political ideologies"
    ],
    correctAnswer: 2,
    hint: "Think about how interest groups act as policy advocates but do not run candidates directly.",
    explanation: `Interest groups influence policy by supporting candidates and lobbying, not by running candidates under their own name. Only political parties nominate and field candidates. PACs and Super PACs are a key tool for interest groups to exert political influence.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “Our democracy is threatened when corporations, unions, and wealthy individuals can fund endless streams of unregulated ‘issue ads’ under the guise of free speech. The American people deserve a system where elections are about ideas—not about who can buy the most airtime. This bill restores integrity by eliminating soft money contributions and increasing transparency.”<br><br>
    — Senators John McCain and Russ Feingold, Congressional Record, 2002</p>
    <p>What was the primary goal of the legislation described in the excerpt?</p>`,
    choices: [
      "To abolish the electoral college and implement a direct national vote",
      "To ban all donations from interest groups to political candidates",
      "To limit soft money contributions and reduce influence of unregulated campaign ads",
      "To eliminate all individual contributions to candidates in federal elections"
    ],
    correctAnswer: 2,
    hint: "Focus on the term 'soft money' and what the legislation sought to control.",
    explanation: `The Bipartisan Campaign Reform Act (BCRA), or McCain-Feingold Act, sought to end the use of soft money in federal elections and curb the influence of unregulated issue ads. It did not eliminate individual donations or the electoral college.`
  },
  {
    question: `<p>Which of the following is the best example of the media performing its "watchdog" role during an election cycle?</p>`,
    choices: [
      "Broadcasting live coverage of a presidential debate between major party candidates",
      "Publishing investigative reports on a candidate’s undisclosed financial ties",
      "Reporting state-by-state poll results and projecting likely outcomes",
      "Airing a candidate’s campaign advertisement before election day"
    ],
    correctAnswer: 1,
    hint: "The watchdog role involves exposing wrongdoing or holding power to account.",
    explanation: `The "watchdog" role refers to the media acting as a check on power by exposing misconduct, corruption, or controversial behavior. Investigative reporting exemplifies this, whereas the other examples fall under gatekeeping or scorekeeping functions.`
  },
{
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “The right of citizens of the United States to vote shall not be denied or abridged... on account of race, color, or previous condition of servitude.”<br><br>
    — Fifteenth Amendment to the United States Constitution, 1870</p>
    <p>Which of the following actions most directly violated the intention of the constitutional amendment described in the excerpt?</p>`,
    choices: [
      "The Supreme Court ruling in <em>Brown v. Board of Education</em> declaring segregated schools unconstitutional",
      "Southern states implementing literacy tests and poll taxes as voting requirements",
      "The passage of the Voting Rights Act of 1965 by Congress",
      "The use of affirmative action programs in public university admissions"
    ],
    correctAnswer: 1,
    hint: "Think about how state policies were used to suppress African American voters despite constitutional protections.",
    explanation: `The Fifteenth Amendment aimed to guarantee voting rights regardless of race. Southern states circumvented this by imposing poll taxes, literacy tests, and other discriminatory practices. These methods directly violated the amendment's intent. The other options do not involve voting discrimination or are efforts to expand rights.`
  },
  {
    question: `<p>Which of the following is a primary reason that interest groups often exert more influence on policy outcomes than individual citizens?</p>`,
    choices: [
      "Interest groups vote in larger numbers than individuals during federal elections",
      "Interest groups are mentioned in the Constitution as a necessary part of representative government",
      "Interest groups can pool resources, lobby officials, and mobilize members to pressure policymakers more effectively",
      "Interest groups are required by law to sponsor congressional bills and constitutional amendments"
    ],
    correctAnswer: 2,
    hint: "Think about the organizational advantages that groups have over individuals.",
    explanation: `Interest groups often have significant financial resources, professional lobbyists, and broad networks of members who can apply pressure through campaigns, emails, and votes. These tools amplify their influence. The Constitution does not mention them, and they do not sponsor legislation directly.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “Television has made a president. It has magnified a man’s image beyond recognition, or even comprehension... The camera lens has created a president who must be concerned with appearance over substance, and who is elected not just by words or policies, but by presence.”<br><br>
    — Theodore H. White, <em>The Making of the President 1960</em></p>
    <p>Which of the following best describes how the trend described in the excerpt has affected political campaigns?</p>`,
    choices: [
      "Candidates now avoid all television coverage to control their public image",
      "Candidates focus less on televised debates because they are no longer viewed by most voters",
      "Media consultants and image management have become central to campaign strategy",
      "Federal law now prohibits the use of visual advertising in presidential campaigns"
    ],
    correctAnswer: 2,
    hint: "Think about how campaigns adapted after the Kennedy-Nixon televised debates.",
    explanation: `Television transformed how campaigns are conducted, with a strong emphasis on visuals, image crafting, and media training. Candidates hire consultants to manage their appearance and messaging. The other options are false or misleading.`
  },
{
    question: `<p>Which of the following best illustrates the impact of the Supreme Court’s ruling in <em>Citizens United v. FEC</em> (2010)?</p>`,
    choices: [
      "Candidates may now donate unlimited amounts to other candidates' campaigns",
      "Corporations and unions can make unlimited independent expenditures in support of or against candidates",
      "All limits on campaign contributions by individuals were eliminated",
      "Political parties are now publicly funded to reduce reliance on donations"
    ],
    correctAnswer: 1,
    hint: "Focus on the difference between contributions to candidates and independent expenditures.",
    explanation: `<em>Citizens United</em> struck down limits on independent expenditures by corporations and unions, equating them with protected political speech. It did not remove limits on direct contributions to candidates, and public financing for parties was unaffected.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “Voting is the foundation stone for political action. Not only does it give citizens the right to choose their leaders, but it gives them the ability to hold those leaders accountable... But too often in our nation’s history, that right has been obstructed by unjust laws and discriminatory practices. The struggle for voting rights is not over. It continues in new forms.”<br><br>
    — Congressman John Lewis, 2012 speech commemorating the Voting Rights Act</p>
    <p>Which of the following policy actions would best align with the concerns expressed in the excerpt?</p>`,
    choices: [
      "Expanding the number of early voting days and same-day voter registration",
      "Increasing the number of polling places in rural majority-white counties",
      "Limiting mail-in ballots to reduce alleged voter fraud",
      "Requiring all voters to re-register every two years"
    ],
    correctAnswer: 0,
    hint: "Focus on how barriers to voting have historically affected marginalized communities.",
    explanation: `John Lewis was a key figure in the civil rights movement and a staunch defender of voting rights. Expanding early voting and allowing same-day registration reduces structural barriers and aligns with the push for broader access. The other choices could impose restrictions rather than eliminate them.`
  },
  {
    question: `<p>Which of the following best explains how the “free rider” problem affects the effectiveness of interest groups?</p>`,
    choices: [
      "It discourages members from paying dues because they can benefit without contributing",
      "It forces interest groups to be nonpartisan in their political endorsements",
      "It encourages members to file lawsuits instead of engaging in lobbying",
      "It leads interest groups to spend all their funds on media advertisements"
    ],
    correctAnswer: 0,
    hint: "Think about what happens when people benefit from a group's success without helping the group.",
    explanation: `The free rider problem occurs when people enjoy the benefits of a group’s actions (like clean air or civil rights legislation) without joining or contributing. This makes it difficult for public interest groups to recruit members and raise funds. None of the other choices accurately define this economic phenomenon.`
  },
{
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “The Voting Rights Act of 1965 is a monumental piece of legislation... It is designed to ban all forms of voter discrimination and will enable millions of Americans to fully participate in the democratic process. This legislation addresses barriers such as literacy tests and other devices long used to suppress the votes of African Americans in the South.”<br><br>
    — President Lyndon B. Johnson, speech to Congress, 1965</p>
    <p>Which of the following best describes how the federal government ensured enforcement of the law referenced in the excerpt?</p>`,
    choices: [
      "By creating a national ballot and abolishing state-level elections",
      "By requiring that certain states obtain federal approval before changing voting laws",
      "By banning all forms of political campaigning in southern states",
      "By amending the Constitution to create a new civil rights court"
    ],
    correctAnswer: 1,
    hint: "Think about what 'preclearance' meant under the Voting Rights Act.",
    explanation: `The Voting Rights Act of 1965 included a preclearance provision that required jurisdictions with histories of racial discrimination in voting to get federal approval before making any changes to voting procedures. This was a key enforcement mechanism until it was effectively invalidated by <em>Shelby County v. Holder</em> in 2013.`
  },
  {
    question: `<p>Which of the following is the most significant way that Super PACs differ from traditional PACs?</p>`,
    choices: [
      "Super PACs may coordinate directly with candidates and parties to create advertisements",
      "Super PACs can accept unlimited donations and make unlimited independent expenditures, but cannot coordinate with campaigns",
      "Super PACs are required to donate all of their funds directly to candidates",
      "Super PACs are banned from supporting or opposing any specific candidate"
    ],
    correctAnswer: 1,
    hint: "Focus on coordination rules and donation limits.",
    explanation: `Super PACs, formed after <em>Citizens United v. FEC</em> and related rulings, can raise and spend unlimited amounts of money on political advertising, as long as they do not coordinate directly with candidates. Traditional PACs have contribution limits and may donate directly to campaigns.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “The growth of television news has led to a shrinking sound bite, now often under 10 seconds. The decline of long-form political journalism means candidates are increasingly judged by their gaffes, images, or personalities, rather than their substantive policy positions.”<br><br>
    — Shanto Iyengar, political communication scholar, 2004</p>
    <p>Which of the following trends is most directly supported by the argument in the excerpt?</p>`,
    choices: [
      "Voters are now better informed about the legislative record of candidates than ever before",
      "Modern campaigns rely heavily on deeply researched print media editorials",
      "News coverage focuses more on horse-race reporting than on detailed policy debates",
      "Campaigns are now exclusively run through official party press conferences"
    ],
    correctAnswer: 2,
    hint: "What does the term 'horse-race journalism' refer to?",
    explanation: `Iyengar's criticism relates to "horse-race" journalism, where media focuses on polling, image, and superficial coverage rather than substantive policy analysis. This style contributes to less-informed voters and a greater emphasis on personality.`
  },
  {
    question: `<p>Which of the following best explains why laws like the National Voter Registration Act of 1993 (Motor Voter Law) were passed?</p>`,
    choices: [
      "To prevent states from charging poll taxes or requiring voter ID",
      "To allow same-day voting in national elections",
      "To simplify and encourage voter registration by integrating it with government services",
      "To require all voting to occur through absentee mail-in ballots"
    ],
    correctAnswer: 2,
    hint: "Think about how linking voting to the DMV removes barriers.",
    explanation: `The NVRA was designed to increase voter registration by allowing individuals to register to vote when applying for or renewing a driver’s license. This integration with state agencies was intended to remove a barrier to participation.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “The growth of political action committees has created a system in which money speaks louder than ideas. Those with wealth can amplify their voices through campaign donations, while the average citizen’s influence dwindles. This is not democracy—it’s oligarchy.”<br><br>
    — Senator Bernie Sanders, floor speech, 2015</p>
    <p>Which of the following proposals would most directly address the concern raised in the excerpt?</p>`,
    choices: [
      "Raising the limits on individual contributions to campaigns",
      "Establishing a public financing system that gives matching funds to small donors",
      "Allowing candidates to accept unlimited foreign donations",
      "Increasing the number of PACs allowed to operate in federal elections"
    ],
    correctAnswer: 1,
    hint: "How might small donors be empowered to compete with large ones?",
    explanation: `Public financing systems that match small-dollar donations amplify the voices of average citizens and reduce reliance on wealthy donors. This addresses concerns about unequal influence. The other options increase or fail to mitigate that inequality.`
  },
  {
    question: `<p>Which of the following most accurately explains why media consolidation raises concerns about democratic accountability?</p>`,
    choices: [
      "It results in more perspectives being presented to voters",
      "It increases the diversity of ownership and local content",
      "It may reduce the diversity of viewpoints available to the public and centralize control of political information",
      "It ensures that the government has full control over what the media publishes"
    ],
    correctAnswer: 2,
    hint: "Think about how fewer owners can mean fewer points of view.",
    explanation: `Media consolidation places control of major outlets in the hands of a few large corporations. This can reduce journalistic independence, diversity of opinion, and local reporting—key components of an informed electorate.`
  },
{
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “These restrictions on campaign expenditures are direct restraints on freedom of speech and association. The government cannot limit the ability of a person or group to express political views just because it has money to do so. If the First Amendment means anything, it means that you can’t silence speech just because you don’t like the volume.”<br><br>
    — Majority opinion, <em>Citizens United v. Federal Election Commission</em> (2010)</p>
    <p>Based on the Court’s reasoning in the excerpt, which of the following would be ruled unconstitutional under the First Amendment?</p>`,
    choices: [
      "A law requiring all political action committees to disclose donors",
      "A state-imposed limit on how much a candidate may spend from their personal fortune",
      "A ban on contributions from foreign nationals to federal candidates",
      "A requirement that all television ads disclose their sponsors"
    ],
    correctAnswer: 1,
    hint: "What types of spending did Citizens United protect as speech?",
    explanation: `The ruling in <em>Citizens United</em> emphasized that spending money to express political opinions is a form of protected speech. Restrictions on a candidate’s personal spending, like in <em>Buckley v. Valeo</em>, were previously ruled unconstitutional. Disclosure laws and bans on foreign contributions were not affected.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “The suffragists of today face not only legal obstacles but institutionalized social barriers that discourage full participation. Voting laws may not explicitly discriminate, but the effects of complex registration procedures, limited polling hours, and inadequate outreach persistently depress participation from marginalized groups.”<br><br>
    — League of Women Voters testimony before Congress, 1995</p>
    <p>Which policy response would most directly address the concerns raised in the testimony?</p>`,
    choices: [
      "Shortening early voting windows and limiting polling hours",
      "Eliminating mail-in ballots in all federal elections",
      "Implementing automatic voter registration through government agencies",
      "Encouraging voter ID laws with no alternatives for verification"
    ],
    correctAnswer: 2,
    hint: "Which option reduces friction in the registration process?",
    explanation: `Automatic voter registration streamlines the process by enrolling eligible voters through interactions with government agencies, directly addressing concerns about procedural barriers. The other options would likely exacerbate the disparities mentioned.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “The people who cast the votes decide nothing. The people who count the votes decide everything.”<br><br>
    — Attributed to Joseph Stalin, as quoted in debates over election security and transparency</p>
    <p>Which constitutional principle is most threatened by the concern raised in this quote, and how has the U.S. addressed it?</p>`,
    choices: [
      "Checks and balances; by allowing Congress to overturn presidential elections",
      "Popular sovereignty; by creating procedures for independent election audits and certification",
      "Judicial review; by letting courts pick winners when votes are disputed",
      "Federalism; by giving only the national government control over voting procedures"
    ],
    correctAnswer: 1,
    hint: "Which principle ensures power comes from the people?",
    explanation: `The quote raises concern about the integrity of elections. The U.S. protects popular sovereignty through transparent processes like audits, certification by bipartisan boards, and recounts. The other answers misstate powers or responsibilities.`
  },
  {
    question: `<p>Which of the following best explains the media’s “gatekeeper” role in the context of national elections?</p>`,
    choices: [
      "The media determines the official outcome of elections through projections",
      "The media decides which issues are prioritized by the public by choosing what to report on",
      "The media directly funds political candidates through campaign contributions",
      "The media performs judicial oversight of campaign laws during election season"
    ],
    correctAnswer: 1,
    hint: "How does the media shape the public agenda?",
    explanation: `As a gatekeeper, the media decides which topics receive attention and how much coverage they get. This influences what voters perceive as important, thereby affecting public discourse. The media does not fund candidates or perform official electoral duties.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “The voter turnout in the United States is lower than in most developed democracies, despite the fact that the right to vote is a cornerstone of representative government. In many countries, registration is automatic or even mandatory, and voting is treated as a civic duty rather than a personal choice.”<br><br>
    — Pew Research Center report, 2016</p>
    <p>Which of the following reforms would most directly attempt to raise voter turnout in line with the concerns in the excerpt?</p>`,
    choices: [
      "Establishing national holidays for Election Day to encourage turnout",
      "Eliminating voter registration altogether to reduce fraud",
      "Reducing the number of polling locations to encourage online voting",
      "Allowing only in-person voting to prevent duplicate ballots"
    ],
    correctAnswer: 0,
    hint: "Which policy lowers the cost of participation without restricting access?",
    explanation: `Making Election Day a national holiday removes a key barrier for working individuals and signals the importance of civic participation. This aligns with the report’s concern about the voluntary nature of U.S. voting compared to other democracies.`
  },
  {
    question: `<p>Which of the following best explains why single-issue interest groups can be especially effective in influencing elections and public policy?</p>`,
    choices: [
      "They are more likely to compromise with opposing viewpoints",
      "They have consistent access to public funding from Congress",
      "They tend to have highly motivated and focused members who participate actively",
      "They are required to remain nonpartisan by law"
    ],
    correctAnswer: 2,
    hint: "What kind of people join single-issue groups?",
    explanation: `Single-issue groups often mobilize members who are passionate and intensely committed, leading to high levels of activism, voting, and contributions. This focused energy can create outsized influence, especially in low-turnout elections.`
  },
{
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “It is the right of every American to participate in the political process. Yet the burden of dark money—money from undisclosed donors funding campaign ads—threatens that right. Voters deserve to know who is trying to influence their vote and why.”<br><br>
    — Senator Sheldon Whitehouse, Senate floor speech, 2014</p>
    <p>Which of the following legislative actions would best address the concern raised in the excerpt?</p>`,
    choices: [
      "Abolishing all PACs and Super PACs to eliminate political spending",
      "Mandating full disclosure of donors for organizations engaging in electioneering communications",
      "Allowing unlimited anonymous donations to candidates to protect donor privacy",
      "Outlawing all broadcast media advertising during the 60 days before an election"
    ],
    correctAnswer: 1,
    hint: "Which approach targets transparency without banning participation?",
    explanation: `The concern about “dark money” refers to anonymous political spending. Requiring disclosure of donors to groups engaging in election-related messaging improves transparency without infringing on the right to participate in politics. The other options are unconstitutional or impractical.`
  },
  {
    question: `<p>Which of the following best explains how interest groups use the "amicus curiae" brief as a strategy to influence policy?</p>`,
    choices: [
      "They donate money to the parties involved in the case",
      "They present oral arguments in place of attorneys during Supreme Court hearings",
      "They file written arguments to the court in support of one side, hoping to shape the legal interpretation",
      "They meet privately with justices to lobby them before the decision is made"
    ],
    correctAnswer: 2,
    hint: "Think about how interest groups participate in cases even if they are not a party.",
    explanation: `An amicus curiae brief (or “friend of the court” brief) is a way for interest groups to provide legal reasoning or policy arguments to courts in cases where they are not direct participants. It is a common tool in landmark litigation affecting public policy.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “To protect the integrity of elections, every voter must present valid government-issued photo identification. This requirement prevents fraud and ensures public confidence in the electoral system.”<br><br>
    — Excerpt from Indiana’s defense in <em>Crawford v. Marion County Election Board</em> (2008)</p>
    <p>Which of the following arguments was most commonly made against the law referenced in the excerpt?</p>`,
    choices: [
      "It encourages double-voting by giving everyone a government ID",
      "It discriminates against political parties and candidates who rely on media ads",
      "It places an undue burden on certain groups of voters who are less likely to have valid ID",
      "It requires the federal government to control state elections"
    ],
    correctAnswer: 2,
    hint: "Think about the disproportionate impact of voter ID laws.",
    explanation: `Critics of strict voter ID laws argue that they disproportionately affect low-income, elderly, student, and minority voters who may face obstacles in obtaining acceptable identification. This raises constitutional concerns under the Equal Protection Clause.`
  },
  {
    question: `<p>Which of the following best illustrates the scorekeeper role of the media in American elections?</p>`,
    choices: [
      "A journalist reporting on which candidate has the best healthcare plan",
      "A newspaper article analyzing how a Supreme Court case may change campaign finance law",
      "A daily news segment tracking poll numbers and declaring which candidate is 'winning'",
      "A magazine exposé on a candidate’s foreign business connections"
    ],
    correctAnswer: 2,
    hint: "Which role focuses on who is ahead or behind?",
    explanation: `The scorekeeper role of the media focuses on political “winners” and “losers” by emphasizing polling data, campaign momentum, and public perception. This differs from gatekeeping or watchdog roles.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “I don’t want to have to be a millionaire to run for office. I don’t think that the amount of money you raise should determine whether your ideas get heard. But that’s what the current system is doing. Fundraising is now a full-time job, not public service.”<br><br>
    — Testimony by a congressional candidate before the House Committee on Election Reform, 2018</p>
    <p>Which reform proposal would most directly address the concern raised in the testimony?</p>`,
    choices: [
      "Creating a national media blackout for all candidates during election season",
      "Shifting to an electoral college–style vote for all congressional elections",
      "Implementing a matching public finance system for small-dollar donations",
      "Banning all fundraising from political parties and party leaders"
    ],
    correctAnswer: 2,
    hint: "Which strategy reduces the advantage of big money while amplifying small donations?",
    explanation: `A public matching system allows small donations to be multiplied with government funds, giving grassroots candidates a more level playing field. This addresses the concern about fundraising monopolizing political campaigns.`
  },
  {
    question: `<p>Which of the following best explains why third-party presidential candidates often fail to win Electoral College votes despite significant support?</p>`,
    choices: [
      "Electors are not legally allowed to vote for third-party candidates under the Constitution",
      "Most states use a winner-take-all system, which prevents third parties from gaining representation without a plurality of votes in a state",
      "Congress must pre-approve any third-party campaign platforms before a candidate is certified",
      "Federal law prohibits the use of public campaign funding for third-party candidates"
    ],
    correctAnswer: 1,
    hint: "Think about how electoral votes are awarded in each state.",
    explanation: `Most states award all electoral votes to the candidate who receives the most votes statewide. Even if a third-party candidate gets 20% or more of the vote, they receive no electoral votes unless they win the state. This creates a structural disadvantage.`
  },
{
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “We cannot close our eyes to the effects of unrestricted campaign contributions. The political process is not free when elected officials must cater to those with the deepest pockets. Campaign finance reform is not about limiting speech; it’s about ensuring equal access to the political arena.”<br><br>
    — Statement from a hearing before the Senate Committee on Rules and Administration, 2012</p>
    <p>Which of the following constitutional principles is most closely tied to the concern expressed in the excerpt?</p>`,
    choices: [
      "Judicial independence",
      "Checks and balances",
      "Equal protection under the law",
      "Popular sovereignty"
    ],
    correctAnswer: 3,
    hint: "Which principle is about the people having a meaningful say in government?",
    explanation: `The concern about wealthy donors distorting the political process ties directly to the principle of popular sovereignty, which holds that the government derives its power from the people. When financial barriers distort influence, the people's voice may be drowned out.`
  },
  {
    question: `<p>Which of the following is the most likely reason that political action committees (PACs) would contribute to incumbents in Congress over challengers?</p>`,
    choices: [
      "Incumbents are legally required to accept more money than challengers",
      "PACs prefer to support underdog candidates to diversify Congress",
      "Incumbents have a higher chance of winning, offering more policy return on investment",
      "Challengers typically refuse PAC donations on principle"
    ],
    correctAnswer: 2,
    hint: "Think strategically—what do PACs want in return for their support?",
    explanation: `PACs are pragmatic. Since incumbents win re-election at high rates and already hold influential positions, they are seen as safer investments to advance the group’s interests. It’s not about fairness—it’s about policy outcomes.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “Every election is determined by the people who show up.”<br><br>
    — Larry J. Sabato, American political scientist</p>
    <p>Which of the following best reflects the implications of the quote in relation to interest group activity?</p>`,
    choices: [
      "Interest groups aim to suppress voter turnout to avoid opposition mobilization",
      "Interest groups use voter education and mobilization campaigns to turn out their base and sway election outcomes",
      "Interest groups rarely engage in electoral politics due to constitutional limitations",
      "Interest groups are only active during presidential election years"
    ],
    correctAnswer: 1,
    hint: "What strategies do groups use to get favorable policy outcomes?",
    explanation: `Interest groups invest in voter turnout efforts, especially among members who support their policy positions. This includes canvassing, phone banks, and mailers. The quote underscores the significance of participation—especially by mobilized groups.`
  },
  {
    question: `<p>Which of the following best describes how the 24th Amendment and the Voting Rights Act of 1965 together expanded voting access?</p>`,
    choices: [
      "They restricted mail-in ballots and required in-person registration",
      "They limited the number of political parties eligible for ballot access",
      "They prohibited poll taxes and removed discriminatory barriers such as literacy tests",
      "They mandated that all states adopt ranked-choice voting systems"
    ],
    correctAnswer: 2,
    hint: "What was the combined impact of both changes in the 1960s?",
    explanation: `The 24th Amendment banned poll taxes in federal elections, and the Voting Rights Act outlawed literacy tests and allowed federal oversight. Together, these laws expanded access to the ballot box, especially for African Americans and poor voters.`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
    “In the modern era, the political power of television is absolute. The camera decides who gets noticed. A candidate may be brilliant, experienced, and principled, but without media exposure, he or she is invisible.”<br><br>
    — Excerpt from a campaign strategy memo, 1992</p>
    <p>Which of the following most likely results from the situation described in the excerpt?</p>`,
    choices: [
      "Voters base decisions solely on academic qualifications",
      "Candidates with media appeal often receive disproportionate attention and public support",
      "All candidates are given equal airtime by networks under federal law",
      "Media outlets are prohibited from endorsing any candidate"
    ],
    correctAnswer: 1,
    hint: "Think about the connection between visibility and voter perception.",
    explanation: `Candidates who perform well on television—through charisma or media-savviness—often receive more coverage, which can translate into greater support. This dynamic privileges image over substance in many cases.`
  },
  {
    question: `<p>Which of the following best explains why laws like the Help America Vote Act (HAVA) of 2002 were passed?</p>`,
    choices: [
      "To expand early voting to all federal elections",
      "To address flaws in voting systems revealed by the 2000 presidential election",
      "To eliminate campaign contributions from foreign governments",
      "To create a national popular vote compact"
    ],
    correctAnswer: 1,
    hint: "What controversy prompted federal reform in voting infrastructure?",
    explanation: `HAVA was passed in response to the issues revealed in the 2000 election, especially the Florida recount and outdated voting equipment. The law provided funding and guidelines for modernization and voter access protections.`
  },
  {
    question: `<p>Which of the following would most likely lead to increased voter turnout among young voters in midterm elections?</p>`,
    choices: [
      "Requiring voters to complete a civics exam before registering",
      "Mandating that all voters over age 18 be enrolled in the Selective Service",
      "Implementing same-day voter registration and expanding voting by mail",
      "Raising the minimum voting age to 21 to match older turnout patterns"
    ],
    correctAnswer: 2,
    hint: "Think about barriers young voters face and how to lower them.",
    explanation: `Young voters often fail to register ahead of deadlines or face logistical hurdles. Same-day registration and vote-by-mail options remove some of these barriers, which research shows improves youth participation rates.`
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