const questions = [
{
  question: `<p><img src="https://i.ibb.co/N2sSk6KR/Screen-Shot-2025-07-19-at-4-40-20-PM.png" width="500"><br><br>According to the bar graph, what percentage of children remain Independent/Non-partisan if their parents do not have a consistent orientation toward either party?</p>`,
  choices: [
    "50%",
    "30%",
    "20%",
    "100%"
  ],
  correctAnswer: 0,
  hint: "Look at the bar labeled 'No consistent partisanship among parents' and estimate the size of the middle (light gray) segment.",
  explanation: `The bar labeled "No consistent partisanship among parents" is divided into three parts: a dark gray section on the left (Democrat), a light gray section in the middle (Independent/Non-partisan), and a medium gray section on the right (Republican). The light gray segment appears to cover about half of the bar, indicating that approximately 50% of the children of politically mixed or inconsistent parents identify as Independent or Non-partisan.`
},
{
  question: `<p><img src="https://i.ibb.co/N2sSk6KR/Screen-Shot-2025-07-19-at-4-40-20-PM.png" width="500"><br><br>According to the bar graph, which of the following statements is true about the influence of parents on the political orientation of their children?</p>`,
  choices: [
    "About 50% of children whose parents are both Democrats will become Independent/Non-partisan.",
    "When both parents are Democrat, their child is likely to become Independent/Non-partisan.",
    "About 25% of children whose parents are both Republican will become Independent/Non-partisan.",
    "When both parents are Republican, their child will not become a Democrat."
  ],
  correctAnswer: 2,
  hint: "Look at the second bar (Both Parents Republican) and estimate how much of it is the light gray segment representing Independents.",
  explanation: `The second bar, representing children of parents who are both Republican, shows that about 25% of the children fall into the light gray category—Independent/Non-partisan. This means choice C is correct. Choice A overestimates the percentage of Democrat parents' children who are Independent. Choice B makes a misleading generalization, and Choice D is false because a small percentage do become Democrats.`
},
{
  question: `<p><img src="https://i.ibb.co/N2sSk6KR/Screen-Shot-2025-07-19-at-4-40-20-PM.png" width="500"><br><br>Based on the data in the bar graph and your knowledge of the course, which of the following is an accurate statement that can be made about political socialization?</p>`,
  choices: [
    "Young people are closer to and tend to rely more on their peers than their parents for political information.",
    "The political orientation of parents has a great influence on how their child will view politics.",
    "Family, schools, peers, and social environments, including civic and religious organizations, all have an equal role in the political socialization of young people.",
    "The impact of globalization on political culture and an expansive social media network has the greatest influence on children’s political socialization."
  ],
  correctAnswer: 1,
  hint: "Which group has the strongest correlation to children's political orientation in the graph?",
  explanation: `The bar graph clearly shows that children whose parents share the same political orientation (both Democrat or both Republican) are much more likely to adopt that same orientation. This indicates that parental influence plays a strong role in political socialization. Choice B accurately reflects this observation. Choice A incorrectly elevates peers above parents. Choice C falsely claims equal influence across all groups. Choice D exaggerates the influence of globalization and social media over parental impact.`
},
{
  question: `<p><strong>Use the passage below to answer the following question.</strong><br><br>A large national survey of young Americans recently released by CIRCLE shows young Obama and Romney voters had strikingly similar levels of political knowledge. The survey also shows a clear relationship between respondents’ high school civics education experiences and their knowledge of campaign issues and political participation in the 2012 presidential election. However, taking high school civics had little or no relationship with young adults’ choice between Barack Obama and Mitt Romney.
<br><br>
“Young people who recalled experiencing more high-quality civic education practices in schools were more likely to vote, to form political opinions, to know campaign issues, and to know general facts about the US political system,” said Peter Levine, director of CIRCLE. “Civics education was not related to partisanship or choice of candidate. These results should allay political concerns about civic education being taught in schools.”<br><br><i>Source: CIRCLE, 2013</i><br><br>Which of the following concepts is most closely related to the passage?</p>`,
  choices: [
    "Public opinion polling",
    "Partisanship",
    "Political socialization",
    "Ideology"
  ],
  correctAnswer: 2,
  hint: "Think about how young people develop knowledge, behaviors, and attitudes about politics.",
  explanation: `The passage focuses on how civic education influences young people’s political knowledge, participation, and opinion formation. This is directly related to political socialization, which is the process by which individuals acquire political attitudes, values, and behaviors—often through institutions like schools. While the passage mentions partisanship, it specifically says civic education did not affect party choice, making partisanship an incorrect answer. Public opinion polling and ideology are not the main focus here. Thus, the correct answer is choice C: Political socialization.`
},
{
  question: `<p><strong>Use the passage below to answer the following question.</strong><br><br>A large national survey of young Americans recently released by CIRCLE shows young Obama and Romney voters had strikingly similar levels of political knowledge. The survey also shows a clear relationship between respondents’ high school civics education experiences and their knowledge of campaign issues and political participation in the 2012 presidential election. However, taking high school civics had little or no relationship with young adults’ choice between Barack Obama and Mitt Romney.
<br><br>
“Young people who recalled experiencing more high-quality civic education practices in schools were more likely to vote, to form political opinions, to know campaign issues, and to know general facts about the US political system,” said Peter Levine, director of CIRCLE. “Civics education was not related to partisanship or choice of candidate. These results should allay political concerns about civic education being taught in schools.”<br><br><i>Source: CIRCLE, 2013</i><br><br>Which of the following explains how the scenario described in the passage relates to political behavior?</p>`,
  choices: [
    "Globalization has influenced how individuals participate in politics.",
    "Taking part in civic education affects whether or not an individual participates politically.",
    "Generational differences account for major differences in political participation rates.",
    "Individuals are likely to form opinions about politics that correspond to their parents’ views."
  ],
  correctAnswer: 1,
  hint: "What kind of political behavior did civic education influence according to the passage?",
  explanation: `The passage states that students who received more high-quality civic education were more likely to vote, form political opinions, and understand campaign issues. These are all aspects of political behavior. Therefore, choice B is correct. Choice A is incorrect because globalization is not mentioned. Choice C is wrong because the survey focuses on one age group, not a comparison between generations. Choice D references family influence, which is not the focus of this passage.`
},
{
  question: `<p><strong>Use the passage below to answer the following question.</strong><br><br>A large national survey of young Americans recently released by CIRCLE shows young Obama and Romney voters had strikingly similar levels of political knowledge. The survey also shows a clear relationship between respondents’ high school civics education experiences and their knowledge of campaign issues and political participation in the 2012 presidential election. However, taking high school civics had little or no relationship with young adults’ choice between Barack Obama and Mitt Romney.
<br><br>
“Young people who recalled experiencing more high-quality civic education practices in schools were more likely to vote, to form political opinions, to know campaign issues, and to know general facts about the US political system,” said Peter Levine, director of CIRCLE. “Civics education was not related to partisanship or choice of candidate. These results should allay political concerns about civic education being taught in schools.”<br><br><i>Source: CIRCLE, 2013</i><br><br>The students mentioned in the passage did not have a strong preference in candidates or increased levels of partisanship, despite their exposure to civics education. Which of the following explains this type of political socialization?</p>`,
  choices: [
    "Political socialization does not include the formation of political beliefs but rather refers only to the likelihood of participation.",
    "Younger people are less likely to understand politics; therefore, the civics courses were unlikely to lead to strong preferences regarding partisanship or candidates.",
    "Public schools are prohibited by law from discussing political issues and current events, which limits the effect of political socialization.",
    "Some life experiences that socialize individuals into politics affect specific behaviors but not partisanship or ideology."
  ],
  correctAnswer: 3,
  hint: "Focus on the fact that civics education increased participation and knowledge but not partisanship or ideology.",
  explanation: `The correct answer is D. The passage indicates that while civics education led to increased political participation and knowledge, it did not significantly influence students' partisan alignment or candidate choice. This supports the idea that certain political socialization experiences—like civic education—can shape behaviors (e.g., voting, learning about issues) without altering core ideological or partisan identity. Choice A is incorrect because political socialization does include the formation of beliefs. Choice B makes an incorrect assumption about youth political capacity. Choice C inaccurately states that public schools cannot discuss political issues.`
},
{
  question: `<p><img src="https://i.ibb.co/LdTC4pr4/Screen-Shot-2025-07-19-at-4-51-35-PM.png" width="400"><br>In the 2016 election, Donald Trump won the election despite losing the popular vote by about two percent. The line graph illustrates which of the following about presidential election polling?</p>`,
  choices: [
    "The trend appears to indicate that Clinton is more likely to win, but factors such as margin of error and the electoral system also need to be taken into account.",
    "Most polling used by the media is biased and lacks scientific rigor, leading to incorrect assumptions about who will win elections.",
    "Even though polls reach many people, it is not useful to make inferences about the general population because most people are not being polled.",
    "Polling groups of people over a long period of time leads to incorrect polling results."
  ],
  correctAnswer: 0,
  hint: "Consider both the polling trend and the actual election result, especially how the Electoral College works.",
  explanation: `The graph shows that Clinton consistently polled ahead of Trump in the months leading up to the 2016 election. However, despite leading in national polls (which reflect the popular vote), Trump won the presidency through the Electoral College. This demonstrates that polling trends may not always predict the outcome if the results are within the margin of error or if the polling does not account for how votes translate to electoral votes. Therefore, choice A is correct. The other choices either overstate polling flaws or misunderstand polling methodology.`
},
{
  question: `<p><img src="https://i.ibb.co/LdTC4pr4/Screen-Shot-2025-07-19-at-4-51-35-PM.png" width="400"><br>The trend in late October and early November showing Clinton ahead but an increase in support for Trump most likely would be:</p>`,
  choices: [
    "used by Clinton to assure her supporters of a likely victory",
    "described as momentum by the trailing Trump campaign to encourage supporters to vote",
    "the result of the margin of error, which might lead one to believe Trump was possibly ahead",
    "a result of unscientific polling practices by polling organizations"
  ],
  correctAnswer: 1,
  hint: "Think about how campaigns use polling trends strategically in the final days before an election.",
  explanation: `In the final weeks before the 2016 election, the graph shows Clinton maintaining a lead while Trump experienced a noticeable rise in support. Although Clinton was still ahead, the Trump campaign could have pointed to this upward trend as evidence of 'momentum' to energize voters, boost turnout, and encourage donations. This is a common campaign tactic. Choice A is incorrect because complacency can reduce turnout. Choice C refers to statistical uncertainty but doesn’t reflect campaign strategy. Choice D wrongly implies the polling was invalid rather than a reflection of changing public sentiment.`
},
{
  question: `<p><img src="https://i.ibb.co/NndMnJPx/Screen-Shot-2025-07-19-at-4-55-44-PM.png" width="400"><br>Which of the following is a possible limitation depicted by the data presented in the chart?</p>`,
  choices: [
    "The chart does not show many differences between the parties on public policy issues.",
    "The chart does not account for the segments of the population that identify as Independents.",
    "The chart does not take into account those who are not registered to vote.",
    "The chart surveyed respondents during January 5–9, 2018."
  ],
  correctAnswer: 1,
  hint: "Look at who the chart includes—does it include all political identities or just Democrats and Republicans?",
  explanation: `The chart compares policy priorities between Democrats/Lean Democrats and Republicans/Lean Republicans, but it excludes respondents who identify as Independents. This omission limits the generalizability of the results to the entire population. Choice A is incorrect because the chart clearly shows significant differences on issues like climate change, environment, and military. Choice C is not supported by the chart’s content, which focuses on party identification rather than registration status. Choice D, while potentially relevant if included in a source note, is not depicted on the chart itself.`
},
{
  question: `<p><img src="https://i.ibb.co/NndMnJPx/Screen-Shot-2025-07-19-at-4-55-44-PM.png" width="400"><br>Which of the following statements is <strong>least supported</strong> by information on the chart?</p>`,
  choices: [
    "Most Democrats and Republicans surveyed believe that an increase in social security taxes is needed to address social security deficits.",
    "Most Democrats and Republicans surveyed think that terrorism is a priority for Trump and Congress.",
    "Both Democrats and Republicans surveyed believe the military is a less important priority than the economy.",
    "A majority of respondents surveyed do not believe that reducing crime is a more important priority than reducing the budget deficit."
  ],
  correctAnswer: 0,
  hint: "Focus on what the chart actually measures: perceived priorities, not specific policy solutions.",
  explanation: `Choice A is least supported because the chart shows only the percentage of Democrats and Republicans who say Social Security is a top priority—it does not say anything about how they believe it should be addressed, such as raising taxes. That statement makes an assumption not backed by the data. Choice B is supported, as 63% of Democrats and 86% of Republicans list terrorism as a priority. Choice C is supported because both parties rank the economy higher than the military. Choice D is supported, as fewer than half of total respondents list crime or the budget deficit as top priorities, suggesting neither is dominant.`
},
{
  question: `<p>Which of the following individuals would most likely oppose both government surveillance programs and the expansion of entitlement programs such as Medicare or Medicaid?</p>`,
  choices: [
    "A progressive Democrat concerned about climate change and income inequality",
    "A traditional conservative who supports strong national defense and entitlement reform",
    "A libertarian who values personal freedom and minimal government intervention",
    "A populist focused on promoting tariffs and restricting immigration"
  ],
  correctAnswer: 2,
  hint: "Which ideology strongly opposes both state surveillance and large-scale social spending?",
  explanation: `Libertarians prioritize individual liberty and minimal government across both personal and economic domains. They tend to oppose surveillance as a violation of privacy and view entitlement programs as coercive redistributive policies. Therefore, choice C is correct. Progressives favor entitlements. Conservatives often support surveillance. Populists may back government expansion selectively.`
},
{
  question: `<p>Which of the following best explains why polling organizations report a “margin of error” when publishing survey results?</p>`,
  choices: [
    "Because they must show that public opinion changes daily and cannot be measured reliably",
    "Because random sampling introduces uncertainty, and the margin of error accounts for this variability",
    "Because most polling organizations want to include undecided voters in their results",
    "Because polling results are legally required to include a disclaimer under federal law"
  ],
  correctAnswer: 1,
  hint: "Think about what happens when a small group is surveyed to represent a larger one.",
  explanation: `Polling uses random samples to infer broader public opinion. The margin of error quantifies the degree of uncertainty in these estimates due to the fact that only a subset of the population is surveyed. A 3% margin of error means the true value could reasonably be 3 points higher or lower. Thus, choice B is correct. The other choices are either incorrect or fabricated.`
},
{
  question: `<p><strong>Use the excerpt below to answer the following question.</strong><br><br>“Finally, there are the legal and moral arguments. Health care is considered a human right in every other developed nation. By not providing Medicare to all Americans, the government is not providing equal protection under the law: those with Medicare have more protection against the devastating effects of illness and injury, get more help overcoming or living with disabilities, and are protected against financial ruin.
<br>People say that single-payer would cost too much. Not true.
<br>We could provide health care for all our citizens for no more than we are currently spending on our very dysfunctional, fragmented and unfair system.
<br>How is this possible? Currently almost half of every health care dollar is spent on something other than health care: profit for insurance companies; multi-million-dollar salaries of their CEOs; money spent on advertising, processing (and rejecting) claims; and creating mountains of paperwork and endless hassles for doctors and patients.”
<br><br><i>Dr. Ann Toy, Marin Voice, August 27, 2018</i><br><br>Which of the following projections about the influence of the passage on health care policy would most align with the author’s views?</p>`,
  choices: [
    "The passage could influence Congress to pass legislation that increases the regulation of health insurance companies.",
    "The passage could convince more members of Congress to support Medicare for all.",
    "The passage could influence state legislators to limit the types of health care plans offered in their states.",
    "The passage could influence citizens in deciding whether or not they should purchase health care plans."
  ],
  correctAnswer: 1,
  hint: "What is the author's core argument about the solution to the health care system's flaws?",
  explanation: `The author strongly advocates for a single-payer health care system, specifically "Medicare for all," arguing it is both morally necessary and financially feasible. Therefore, the most aligned projection is that the passage could convince members of Congress to support Medicare for all. Choice A focuses on regulating insurance companies, which the author criticizes, but that is a secondary point. Choice C focuses on state legislators, not Congress. Choice D shifts focus to individual decisions, which is not the author’s intent.`
},
{
  question: `<p><strong>Use the excerpt below to answer the following question.</strong></p>
  <p>“Finally, there are the legal and moral arguments. Health care is considered a human right in every other developed nation. By not providing Medicare to all Americans, the government is not providing equal protection under the law: those with Medicare have more protection against the devastating effects of illness and injury, get more help overcoming or living with disabilities, and are protected against financial ruin.</p>
  <p>People say that single-payer would cost too much. Not true.</p>
  <p>We could provide health care for all our citizens for no more than we are currently spending on our very dysfunctional, fragmented and unfair system.</p>
  <p>How is this possible? Currently almost half of every health care dollar is spent on something other than health care: profit for insurance companies; multi-million-dollar salaries of their CEOs; money spent on advertising, processing (and rejecting) claims; and creating mountains of paperwork and endless hassles for doctors and patients.”</p>
  <p><em>Dr. Ann Toy, Marin Voice, August 27, 2018</em></p>
  <p>Which of the following explains how the role of government in health care policy would be influenced if the policy proposal in the passage were to be implemented?</p>`,
  choices: [
    "Because it is a single-payer system, the federal government would be able to cut taxes and still fund health care for everyone in the country.",
    "Due to the nature of the single-payer system, the federal government would provide health care plans only to people who were unable to afford their own plans.",
    "Because it is a single-payer system, the federal government would let private insurance companies take over administering health care plans.",
    "Due to the nature of single-payer health care systems, the federal government would be responsible for funding and administering a Medicare for all system."
  ],
  correctAnswer: 3,
  hint: "What does 'single-payer' mean in terms of who controls and pays for health care services?",
  explanation: `The passage advocates for a single-payer system modeled on Medicare for all. In such systems, the federal government assumes full responsibility for both funding and administering health care services, replacing private insurers with a centralized public program. This is reflected in choice D, which is correct. Choice A is inaccurate because the proposal doesn't suggest tax cuts—funding would likely still rely on tax revenue. Choice B incorrectly limits coverage to low-income individuals, while the proposal calls for universal coverage. Choice C contradicts the very premise of eliminating private insurer waste.`
},
{
  question: `<p><strong>Use the excerpt below to answer the following question.</strong></p>
  <p>“Finally, there are the legal and moral arguments. Health care is considered a human right in every other developed nation. By not providing Medicare to all Americans, the government is not providing equal protection under the law: those with Medicare have more protection against the devastating effects of illness and injury, get more help overcoming or living with disabilities, and are protected against financial ruin.</p>
  <p>People say that single-payer would cost too much. Not true.</p>
  <p>We could provide health care for all our citizens for no more than we are currently spending on our very dysfunctional, fragmented and unfair system.</p>
  <p>How is this possible? Currently almost half of every health care dollar is spent on something other than health care: profit for insurance companies; multi-million-dollar salaries of their CEOs; money spent on advertising, processing (and rejecting) claims; and creating mountains of paperwork and endless hassles for doctors and patients.”</p>
  <p><em>Dr. Ann Toy, Marin Voice, August 27, 2018</em></p>
  <p>Which of the following most likely explains how the views of moderates would be affected by this passage?</p>`,
  choices: [
    "The passage might convince a moderate to support a single-payer system and passage of a constitutional amendment that allows Congress to create a single-payer health-care system.",
    "The passage might convince a moderate to oppose a single-payer system of health care and contact their representatives in Congress to indicate their opposition.",
    "The passage might convince a moderate to oppose a single-payer system of health care and vote for a member of Congress who supports defunding Medicare entirely.",
    "The passage might convince a moderate to support a single-payer system of health care and a proposal that would double income taxes to pay for it."
  ],
  correctAnswer: 1,
  hint: "Consider how a moderate might react if they are skeptical of both government expansion and high cost claims.",
  explanation: `While the passage advocates for single-payer health care, some moderates—who tend to be cautious about major government expansions or skeptical of cost-related promises—might view the proposal as unrealistic or too radical. As a result, choice B is correct: the passage might prompt moderate voters to oppose single-payer and express that opposition to their representatives. Choice A implies support for a constitutional amendment, which is likely too extreme for most moderates. Choice C misrepresents moderates by suggesting a total rejection of Medicare. Choice D involves an extreme tax increase, which would alienate moderates rather than persuade them.`
},
{
  question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
  “Public opinion sets bounds to every government, and is the real sovereign in every free one. [...] The force of public opinion cannot be resisted when permitted freely to be expressed. The government may sometimes delay its effects, but cannot ultimately defeat it.”<br><br>
  <em>— Martin Van Buren, 8th President of the United States, 1824 letter to Thomas Ritchie</em></p>
  <p>Which of the following most accurately explains how Van Buren’s view reflects a democratic norm related to political culture and polling?</p>`,
  choices: [
    "It demonstrates that political elites can suppress public opinion if it runs counter to their goals.",
    "It suggests that public opinion should be monitored closely through scientific polling to predict elections.",
    "It reflects the idea that public opinion is a central feature of representative government and political legitimacy.",
    "It highlights the belief that media and party elites manipulate opinion to their advantage."
  ],
  correctAnswer: 2,
  hint: "Think about the democratic principle Van Buren is endorsing regarding the influence of public opinion.",
  explanation: `Van Buren is emphasizing that public opinion, especially in a free society, is the ultimate authority — a foundational belief in democratic political culture. This aligns with the idea that public opinion should guide elected officials and form the basis of representative legitimacy. While he doesn't reference polling directly, the modern use of scientific polling reflects this principle. Choice C is correct. Choice A contradicts his statement. Choice B anachronistically imposes a modern method on an early 19th-century idea. Choice D misrepresents his tone and intention.`
},
{
  question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
  “We must stop thinking of the individual and start thinking about what is best for society.”<br><br>
  <em>— Hillary Clinton, speech to the First Annual Teen Tribute Dinner, 1993</em></p>
  <p>This quote best reflects which ideological approach to public policy?</p>`,
  choices: [
    "Libertarianism, which emphasizes limited government and individual liberty",
    "Conservatism, which prioritizes individual rights over collective needs",
    "Liberalism, which supports government intervention to promote social welfare",
    "Populism, which opposes elite influence and focuses on the will of the majority"
  ],
  correctAnswer: 2,
  hint: "What ideology supports using government power to promote equity and social programs?",
  explanation: `Clinton’s statement reflects the liberal philosophy that the government should play an active role in ensuring societal welfare, even if that means constraining certain individual liberties. Liberalism is more supportive of policies such as health care, education access, and social equity. Libertarianism and conservatism focus on individual autonomy and limited government, which contradict her collectivist phrasing. Populism is focused on class power dynamics, not collectivism per se.`
},
{
  question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
  “We are not afraid to entrust the American people with unpleasant facts, foreign ideas, alien philosophies, and competitive values. For a nation that is afraid to let its people judge the truth and falsehood in an open market is a nation that is afraid of its people.”<br><br>
  <em>— John F. Kennedy, Speech at Yale University, 1962</em></p>
  <p>Which concept from political culture is most supported by President Kennedy’s argument in this passage?</p>`,
  choices: [
    "Political socialization",
    "Libertarian economic theory",
    "Freedom of expression in a liberal democracy",
    "Government regulation of political misinformation"
  ],
  correctAnswer: 2,
  hint: "Kennedy is defending an open exchange of ideas — what value does that most directly support?",
  explanation: `Kennedy’s statement reflects the liberal democratic value of freedom of speech and expression, central to American political culture. His argument supports the idea that citizens should be trusted to evaluate competing views, which underpins democratic deliberation. Choice C is correct. Political socialization refers to how these values are transmitted, not the value itself. Libertarian economic theory and government regulation of misinformation are unrelated to this speech.`
},
{
  question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
  “The government has no business telling Americans what they can and cannot put in their bodies. If a man wants to smoke a plant that grows naturally, he should be allowed to do so. [...] It’s not the role of the government to parent adults.”<br><br>
  <em>— Ron Paul, former U.S. Representative, Campaign speech, 2011</em></p>
  <p>Ron Paul’s view in this passage best aligns with which political ideology?</p>`,
  choices: [
    "Modern liberalism, which supports expanded social freedom and government safety nets",
    "Conservatism, which emphasizes traditional values and law and order",
    "Socialism, which supports government control over production and behavior",
    "Libertarianism, which emphasizes minimal government involvement in personal behavior"
  ],
  correctAnswer: 3,
  hint: "Which ideology consistently supports both economic and personal liberty, including drug decriminalization?",
  explanation: `Ron Paul's view that the government should not interfere in personal drug use is a classic libertarian position. Libertarians advocate minimal government interference in both economic and personal spheres. Modern liberals might support decriminalization, but also support broader government social programs. Conservatives often support criminalization on moral grounds. Socialism involves greater economic and behavioral regulation.`
},
{
  question: `<p><strong>Use the passage below to answer the question that follows.</strong><br><br>
  “Americans see government as wasteful and inefficient. But paradoxically, they love their Social Security checks, student loans, and subsidized health insurance. This gap between stated attitudes and actual behaviors reveals something important: Americans often reject 'big government' in the abstract but support it in practice.”<br><br>
  <em>— Suzanne Mettler, <i>The Submerged State</i>, 2011</em></p>
  <p>What concept does the author’s analysis in this passage best illustrate?</p>`,
  choices: [
    "Ideological consistency",
    "Political efficacy",
    "Ideological incongruence",
    "Demographic realignment"
  ],
  correctAnswer: 2,
  hint: "What term describes the mismatch between what people say they believe ideologically and what they support in practice?",
  explanation: `The passage highlights how Americans often express support for limited government while simultaneously benefiting from and approving of expansive government programs. This gap is called ideological incongruence — when citizens' expressed ideological preferences do not align with their policy support. Ideological consistency would mean beliefs and behaviors match. Political efficacy relates to belief in one’s influence on politics. Demographic realignment is about voting coalitions, not belief-behavior gaps.`
},
{
  question: `<p><strong>Use the chart and knowledge of party ideology to answer the question that follows.</strong><br><br>
  <img src="https://i.ibb.co/MVj0ZtL/Screen-Shot-2025-07-19-at-4-55-44-PM.png" width="300"><br><br>
  Based on the data in the chart, which of the following policy areas is most likely to reflect a major ideological divide between Democrats and Republicans?</p>`,
  choices: [
    "Addressing drug addiction",
    "Improving education",
    "Dealing with climate change",
    "Strengthening the economy"
  ],
  correctAnswer: 2,
  hint: "Look at where the largest percentage gap exists between Democrats and Republicans.",
  explanation: `The chart shows that 72% of Democrats consider climate change a top priority compared to just 11% of Republicans — a massive 61-point gap. This reflects deep ideological divisions: Democrats prioritize environmental regulation while Republicans often view such regulations as economically harmful. Therefore, climate change policy is a major point of ideological contrast. The other issues show smaller gaps and more bipartisan agreement.`
},
{
  question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
  “The real division is not between conservatives and revolutionaries but between authoritarians and libertarians. [...] I don’t want the government running the economy or running your life.”<br><br>
  <em>— Milton Friedman, Nobel Prize–winning economist, interview with Reason Magazine, 1975</em></p>
  <p>Milton Friedman’s view best reflects the foundations of which ideological movement in American politics?</p>`,
  choices: [
    "Progressivism, focused on government reform and social equity",
    "Conservatism, emphasizing traditional institutions and moral values",
    "Populism, emphasizing economic fairness and popular sovereignty",
    "Libertarianism, emphasizing individual freedom in both economic and social spheres"
  ],
  correctAnswer: 3,
  hint: "This ideology often overlaps with fiscal conservatism and social liberalism.",
  explanation: `Friedman draws a distinction not between right and left, but between authoritarian and libertarian outlooks. His rejection of government involvement in both the economy and personal life is central to libertarianism. While Friedman influenced conservative economic policy, his broader view transcends traditional party boundaries. Hence, choice D is correct.`
},
{
  question: `<p><strong>Use the passage below to answer the question that follows.</strong><br><br>
  “To compel a man to furnish contributions of money for the propagation of opinions which he disbelieves and abhors, is sinful and tyrannical.”<br><br>
  <em>— Thomas Jefferson, Virginia Statute for Religious Freedom, 1786</em></p>
  <p>Jefferson’s argument in this passage would most directly align with which contemporary ideological stance regarding government and civil liberties?</p>`,
  choices: [
    "A conservative view opposing the expansion of free speech protections in campaign finance",
    "A libertarian view opposing compelled speech or financial support for ideological causes",
    "A liberal view supporting government promotion of religious pluralism",
    "A socialist view supporting redistribution of wealth to address ideological inequality"
  ],
  correctAnswer: 1,
  hint: "Think about how modern debates over compelled support — like union dues or campaign donations — relate to Jefferson's idea.",
  explanation: `Jefferson’s statement condemns forced support for ideas one opposes — a core libertarian concern about compelled speech and financial coercion by the state. Today, libertarians oppose compulsory union dues or public funding of ideological media. This makes choice B correct. Conservatives may agree but are not centrally focused on this issue. Liberals and socialists support pluralism and redistribution, which is not Jefferson’s focus here.`
},
{
  question: `<p><strong>Use the passage below to answer the question that follows.</strong><br><br>
  “Public opinion polls are a powerful tool. But when not conducted properly, they can mislead rather than inform. The timing, wording, and methodology all influence how accurately a poll reflects the attitudes of the public.”<br><br>
  <em>— Pew Research Center, “Understanding Polling,” 2019</em></p>
  <p>Which of the following is most likely a methodological weakness that the author is warning against?</p>`,
  choices: [
    "The failure to include open-ended questions that capture opinion nuance",
    "The use of non-random samples that create biased results",
    "The reporting of poll results without partisan interpretation",
    "The over-reliance on digital platforms to release poll data"
  ],
  correctAnswer: 1,
  hint: "Think about what makes a poll scientifically valid in the first place.",
  explanation: `Pew Research emphasizes that valid public opinion polling depends on rigorous methodology. A non-random sample creates selection bias, leading to unrepresentative data. This is one of the most critical flaws in polling design. Choice B is correct. Open-ended questions are less about validity than interpretability. Choice C is incorrect — neutral reporting is actually desirable. Choice D is irrelevant to polling accuracy.`
},
{
  question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
  “The best way to get a bad law repealed is to enforce it strictly.”<br><br>
  <em>— Abraham Lincoln, address to the Young Men’s Lyceum of Springfield, 1838</em></p>
  <p>Which modern ideological perspective might align with Lincoln’s approach to unpopular or overreaching policies?</p>`,
  choices: [
    "Progressive support for public interest lawsuits and regulatory enforcement",
    "Libertarian advocacy for highlighting government overreach to provoke reform",
    "Socialist desire to fully implement capitalist policies to demonstrate inequality",
    "Conservative trust in hierarchical enforcement to preserve social order"
  ],
  correctAnswer: 1,
  hint: "Think about which ideology emphasizes demonstrating government overreach to reduce its power.",
  explanation: `Lincoln’s quote suggests that enforcing overreaching laws can reveal their flaws and lead to reform. Libertarians often use this approach to expose government inefficiency or infringement on liberty. For example, enforcing harsh regulations or taxes can create backlash that leads to deregulation. Therefore, choice B is the most aligned. The other options reflect different ideological tactics.`
},
{
  question: `<p><strong>Use the following excerpt to answer the question that follows.</strong><br><br>
  “A majority of Americans consistently say they distrust the government in Washington to do what is right. Yet when asked about specific programs like Medicare, Social Security, or public education, they overwhelmingly support them.”<br><br>
  <em>— Gallup News, “Americans’ Trust in Government Remains Low,” 2022</em></p>
  <p>Which of the following best describes the phenomenon shown in the passage?</p>`,
  choices: [
    "Political socialization based on media framing of institutions",
    "Issue salience influencing voter turnout",
    "Ideological inconsistency between abstract beliefs and concrete policy support",
    "Demographic polarization over cultural values"
  ],
  correctAnswer: 2,
  hint: "What concept describes the mismatch between stated ideology and policy preferences?",
  explanation: `Gallup is describing a form of ideological inconsistency, where people claim to distrust “government” but still support specific government programs. This contradiction is common in political culture and public opinion. Voters often reject government in the abstract while embracing the benefits it provides. Choice C is correct. The other choices describe different processes but do not explain the disconnect in attitudes described.`
},
{
  question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
  “The means of defense against foreign danger have been always the instruments of tyranny at home.”<br><br>
  <em>— James Madison, speech at the Constitutional Convention, 1787</em></p>
  <p>Which modern debate over policy best reflects the concern Madison describes?</p>`,
  choices: [
    "Debates over raising the minimum wage",
    "Disputes over mass surveillance in the name of national security",
    "Conflicts over affirmative action in college admissions",
    "Arguments over tax increases on high-income earners"
  ],
  correctAnswer: 1,
  hint: "Which modern policy area often involves the trade-off between liberty and government power for safety?",
  explanation: `Madison warns that government measures taken in the name of national defense often threaten civil liberties at home, a theme echoed in debates over programs like the Patriot Act and NSA surveillance. These policies expand government power in the name of safety, often sparking concern from civil libertarians and privacy advocates. Thus, choice B is the best match. The other topics do not relate to foreign defense being used to justify domestic power.`
},
{
  question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
  “I see in the near future a crisis approaching that unnerves me and causes me to tremble for the safety of my country. [...] Corporations have been enthroned and an era of corruption in high places will follow, and the money power of the country will endeavor to prolong its reign by working upon the prejudices of the people.”<br><br>
  <em>— Abraham Lincoln, letter to William Elkins, 1864 (disputed authenticity but widely cited in populist discourse)</em></p>
  <p>Which of the following modern ideological critiques is most closely related to the warning in Lincoln’s passage?</p>`,
  choices: [
    "Conservative concerns about government overregulation of business",
    "Liberal calls to reduce the influence of money in politics through campaign finance reform",
    "Libertarian opposition to government programs that distort market competition",
    "Populist arguments for reducing corporate power through tax cuts and deregulation"
  ],
  correctAnswer: 1,
  hint: "Which group today is most focused on reducing corporate influence in the political system through reform?",
  explanation: `Lincoln’s quote, though of uncertain authorship, warns about corporations using wealth to corrupt democracy, a concern strongly echoed in modern liberal arguments for campaign finance reform, such as overturning Citizens United or restricting dark money. Liberals argue this undermines equal political voice. Therefore, choice B is correct. Conservatives and libertarians typically defend free market autonomy. Populist calls for tax cuts contradict Lincoln’s warning.`
},
{
  question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
  “The problem with socialism is that you eventually run out of other people's money.”<br><br>
  <em>— Margaret Thatcher, speech to the Conservative Party Conference, 1976</em></p>
  <p>Thatcher’s quote most directly reflects which ideological critique of liberal economic policy?</p>`,
  choices: [
    "That social welfare programs are cost-effective when targeted to specific populations",
    "That redistribution of wealth leads to dependence on government and unsustainable deficits",
    "That the free market cannot address inequality without government intervention",
    "That economic policy should focus on labor protections rather than tax cuts"
  ],
  correctAnswer: 1,
  hint: "Think about conservative arguments against government redistribution of wealth.",
  explanation: `Thatcher’s quote is a classic conservative critique: redistributive economic policies, such as welfare or universal healthcare, are viewed as unsustainable and disincentivizing to productivity. This reflects the conservative belief in limited government and fiscal responsibility. Choice B is correct. Choices A and C support liberal viewpoints. D is a progressive idea, not a critique.`
},
{
  question: `<p><strong>Use the excerpt below to answer the question that follows.</strong><br><br>
  “...the only thing we have to fear is fear itself—nameless, unreasoning, unjustified terror which paralyzes needed efforts to convert retreat into advance.”<br><br>
  <em>— Franklin D. Roosevelt, First Inaugural Address, 1933</em></p>
  <p>FDR’s message in this speech most closely aligns with which ideological approach to government’s role in times of economic crisis?</p>`,
  choices: [
    "Libertarianism, advocating for minimal interference in free markets",
    "Progressivism, emphasizing direct government intervention to promote recovery",
    "Conservatism, focusing on local initiative and private charity to aid recovery",
    "Populism, opposing elite control and blaming immigration for economic struggles"
  ],
  correctAnswer: 1,
  hint: "What ideology supports large-scale public works and economic stimulus?",
  explanation: `FDR's New Deal era philosophy emphasized bold government action to address the Great Depression, a hallmark of progressive economic ideology. Programs like the CCC and WPA reflect belief in government-led solutions to structural crises. Therefore, choice B is correct. Libertarianism and conservatism would oppose such expansion. Populism doesn’t fit the tone or policy outcomes of this speech.`
},
{
  question: `<p>Which of the following ideological positions would most likely support higher corporate tax rates to fund expanded healthcare access?</p>`,
  choices: [
    "Conservatism, which supports free market competition and private-sector solutions",
    "Libertarianism, which opposes taxation and government redistribution of wealth",
    "Liberalism, which supports using government to ensure broader economic equality",
    "Traditionalism, which focuses on maintaining cultural values and religious institutions"
  ],
  correctAnswer: 2,
  hint: "Which ideology prioritizes equity and collective access to services through public programs?",
  explanation: `Liberal ideology supports policies like progressive taxation and universal healthcare, based on the principle that government should help promote economic justice and social welfare. Liberals are more likely to advocate for taxing corporations to fund such programs. Therefore, choice C is correct. The other ideologies would oppose this role for government.`
},
{
  question: `<p>Which of the following is the best example of how public opinion polling can affect policymaking?</p>`,
  choices: [
    "Elected officials make policy decisions solely based on their party’s platform, not polling data.",
    "Presidents ignore public opinion because their term limit protects them from electoral consequences.",
    "Congressional representatives may shift their policy priorities when their constituents’ views change in polls.",
    "Supreme Court justices regularly consult polling data before issuing rulings on constitutional cases."
  ],
  correctAnswer: 2,
  hint: "Which branch is most directly responsive to public opinion for re-election purposes?",
  explanation: `Congressional representatives are most directly influenced by polling because they are frequently up for re-election. If polling reveals a shift in public opinion on issues like healthcare or immigration, representatives may adjust their policy stances to align with constituents. Therefore, choice C is correct. Presidents do monitor public opinion but are less directly influenced. Justices are not supposed to use polls in constitutional rulings.`
},
{
  question: `<p>Which of the following best illustrates how conservative and liberal ideologies differ in their views on government’s role in the economy?</p>`,
  choices: [
    "Liberals support free trade agreements, while conservatives oppose them in favor of protectionist tariffs.",
    "Liberals tend to support increased government spending on social programs, while conservatives emphasize reducing government intervention and promoting free markets.",
    "Conservatives favor higher taxes to fund public goods, while liberals seek to reduce government size through deregulation.",
    "Conservatives generally support universal health care, while liberals want to privatize the system to improve efficiency."
  ],
  correctAnswer: 1,
  hint: "Which ideology prefers market-based solutions, and which supports economic regulation and welfare expansion?",
  explanation: `Liberals support a more active government role in promoting economic equality and social welfare, such as higher spending on health care or education. Conservatives advocate for limited government involvement in the economy and prefer private sector solutions. Choice B is correct. Choices A and D reverse or misrepresent party positions, and choice C contradicts the core views of both.`
},
{
  question: `<p>A survey finds that 92% of Americans support Social Security, but 65% also say they want to reduce federal government spending. What is the best explanation for this discrepancy?</p>`,
  choices: [
    "It reflects ideological consistency, where Americans want both fiscal discipline and strong social programs.",
    "It reflects political socialization that discourages public support for spending on entitlements.",
    "It reflects ideological inconsistency, where general attitudes about government do not align with specific policy support.",
    "It reflects the tendency of elites to manipulate mass opinion on budgetary policy through media ownership."
  ],
  correctAnswer: 2,
  hint: "What do we call it when abstract views and concrete policy opinions don’t match?",
  explanation: `Americans often express support for cutting government spending while also strongly supporting specific programs that make up a large portion of that spending, such as Social Security or Medicare. This illustrates ideological inconsistency—where general attitudes toward government size do not align with support for specific programs. Choice C is correct. The other answers either misdiagnose the issue or invoke conspiratorial thinking.`
},
{
  question: `<p>Which of the following policy positions is most closely aligned with liberal ideology on social issues?</p>`,
  choices: [
    "Restricting public school curricula that discuss gender identity and sexuality",
    "Expanding funding for charter schools and private school vouchers",
    "Protecting affirmative action policies in college admissions and employment",
    "Expanding gun ownership rights through constitutional carry legislation"
  ],
  correctAnswer: 2,
  hint: "Which policy promotes equity for historically marginalized groups?",
  explanation: `Liberal ideology supports using government policy to promote social justice and remedy systemic inequalities. Affirmative action is a key example of this belief. Choice C is correct. Choices A and B reflect conservative or libertarian ideas. Choice D aligns with conservative or gun rights advocacy.`
},
{
  question: `<p>Which of the following best explains how party ideology influences economic policymaking?</p>`,
  choices: [
    "Democratic lawmakers generally favor lower taxes and less regulation to encourage entrepreneurship.",
    "Republican lawmakers usually support raising taxes on the wealthy to fund social programs.",
    "Democrats tend to support stimulus spending during economic downturns, while Republicans often prefer tax cuts and spending reductions.",
    "Republicans and Democrats equally support labor union protections and collective bargaining laws across all sectors."
  ],
  correctAnswer: 2,
  hint: "Think about each party’s approach to managing recessions.",
  explanation: `Democrats typically support Keynesian stimulus—government spending to boost demand in downturns—while Republicans tend to emphasize supply-side tax cuts and smaller government. This reflects their ideological divides: Democrats believe in active government; Republicans favor free-market efficiency. Thus, choice C is correct. The other choices misstate core party platforms.`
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