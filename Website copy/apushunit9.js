const questions= [
{
  question: `<p><img src="https://i.ibb.co/0LYjYRj/Screen-Shot-2025-07-18-at-3-27-27-PM.png" width="300"><br>One major change in American labor from 1983 to 2015 was that</p>`,
  choices: [
    "strikes orchestrated by labor unions increased.",
    "employment in all sectors declined.",
    "good-producing jobs decreased.",
    "labor union membership declined."
  ],
  correctAnswer: 3,
  hint: "Focus on what the graph shows about union members as a portion of the total workforce over time—not total strikes or sectors.",
  explanation: `<p>The correct answer is <strong>labor union membership declined</strong>.According to the graph, although the total number of wage and salary workers (light grey area) increased from 1983 to 2015, the number of union members (dark grey area) remained relatively flat or declined. As a result, the <strong>percentage of workers in unions dropped</strong> significantly—from 20.1% in 1983 to 11.1% in 2015. This decline reflects broader economic trends such as globalization, the decline of manufacturing, and legislation that weakened union influence.</p>`
},
{
  question: `<p><img src="https://i.ibb.co/TDsBwS2b/Screen-Shot-2025-07-18-at-3-32-15-PM.png" width="300"><br><br>Which of the following was a significant cause of the trend from 1960 to 1999 shown in the graph?</p>`,
  choices: [
    "the creation of short-term farm contracts for immigrants",
    "the start of communist revolutions in Latin America and Asia",
    "the elimination of immigration quotas set decades earlier",
"the rise in manufacturing jobs as the economy improved"
  ],
  correctAnswer: 2,
  hint: "Focus on federal legislation passed during the 1960s that reshaped U.S. immigration policy.",
  explanation: `<p>The correct answer is <strong>the elimination of immigration quotas set decades earlier</strong>.</p>

  <p>The graph shows a clear rise in immigration from Asia, Latin America, and Africa after 1965. This trend reflects the impact of the <strong>Immigration and Nationality Act of 1965</strong>, which ended the national origins quota system that had favored European immigrants and restricted others.</p>

  <p>Once these quotas were removed, immigration from previously excluded regions increased sharply, particularly from Asia and Latin America. The other options are incorrect: the <em>Bracero</em> program ended in 1964 and applied only to Mexican agricultural workers, and communist revolutions, while significant in global history, don’t explain the widespread, multi-regional immigration increases shown in the graph.</p>`
},
  {
    question: `<p><strong>Use the excerpt below to answer the question:</strong><br><br>
   “Seven years ago, we made the single biggest investment in clean energy in our history. Here are the results. In fields from Iowa to Texas, wind power is now cheaper than dirtier, conventional power. On rooftops from Arizona to New York, solar is saving Americans tens of millions of dollars a year on their energy bills, and employs more Americans than coal — in jobs that pay better than average. We’re taking steps to give homeowners the freedom to generate and store their own energy. . . . Meanwhile, we’ve cut our imports of foreign oil by nearly sixty percent, and cut carbon pollution more than any other country on Earth.”<br><br><i>President Barack Obama, State of the Union address, 2016</i><br><br>The developments described in the excerpt best reflect which of the following broad trends in U.S. history during the early 21st century?</p>`,
    choices: [
      "A rejection of environmental regulations in favor of deregulated fossil fuel markets",
      "An expansion of government-sponsored efforts to stimulate alternative energy sectors",
      "A return to coal and nuclear energy due to global instability in oil-producing regions",
      "A decline in global cooperation on climate change following international setbacks"
    ],
    correctAnswer: 1,
    hint: "Obama’s speech highlights a government-supported shift in energy policy—not deregulation or rollback.",
    explanation: `<p><strong>Choice B is correct.</strong> The excerpt reflects the Obama administration’s strong push for investment in clean energy technologies through legislation such as the 2009 American Recovery and Reinvestment Act. That stimulus included billions in subsidies for renewable energy industries like wind and solar, helping shift national energy priorities and cut carbon emissions.</p>
    
    <p><strong>Choice A</strong> is incorrect because it describes a rollback of environmental regulations, which is contrary to the investment Obama references.</p>
    
    <p><strong>Choice C</strong> is incorrect because the emphasis in the excerpt is on renewables, not a return to coal or nuclear energy.</p>
    
    <p><strong>Choice D</strong> is incorrect because it inaccurately suggests a collapse in international cooperation. In reality, global climate agreements like the 2015 Paris Accord were still being pursued during Obama’s term.</p>`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question:</strong><br><br>
   “Seven years ago, we made the single biggest investment in clean energy in our history. Here are the results. In fields from Iowa to Texas, wind power is now cheaper than dirtier, conventional power. On rooftops from Arizona to New York, solar is saving Americans tens of millions of dollars a year on their energy bills, and employs more Americans than coal — in jobs that pay better than average. We’re taking steps to give homeowners the freedom to generate and store their own energy. . . . Meanwhile, we’ve cut our imports of foreign oil by nearly sixty percent, and cut carbon pollution more than any other country on Earth.”<br><br><i>President Barack Obama, State of the Union address, 2016</i><br><br>The excerpt most directly reflects which of the following federal government goals in the post–Great Recession era?</p>`,
    choices: [
      "Reducing energy dependence while promoting job creation through technological innovation",
      "Expanding military spending in response to global oil shortages",
      "Reducing Social Security and Medicare funding in favor of private retirement plans",
      "Scaling back environmental protections to stimulate fossil fuel companies"
    ],
    correctAnswer: 0,
    hint: "Note how the speech links renewable energy growth with both job creation and reduced oil dependence.",
    explanation: `<p><strong>Choice A is correct.</strong> One of the Obama administration’s core post–Great Recession strategies was to link economic recovery with innovation in clean energy. The goal was to reduce reliance on foreign oil, support sustainable environmental practices, and boost employment in emerging energy industries. The excerpt makes clear reference to all these objectives.</p>
    
    <p><strong>Choice B</strong> is incorrect because while military spending remained substantial, this excerpt concerns domestic energy and economic goals.</p>
    
    <p><strong>Choice C</strong> is incorrect because neither Social Security nor Medicare are discussed, and the administration supported rather than privatized them.</p>
    
    <p><strong>Choice D</strong> is incorrect because the federal government under Obama enhanced environmental regulation rather than relaxing it for fossil fuel development.</p>`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question:</strong><br><br>
   “Seven years ago, we made the single biggest investment in clean energy in our history. Here are the results. In fields from Iowa to Texas, wind power is now cheaper than dirtier, conventional power. On rooftops from Arizona to New York, solar is saving Americans tens of millions of dollars a year on their energy bills, and employs more Americans than coal — in jobs that pay better than average. We’re taking steps to give homeowners the freedom to generate and store their own energy. . . . Meanwhile, we’ve cut our imports of foreign oil by nearly sixty percent, and cut carbon pollution more than any other country on Earth.”<br><br><i>President Barack Obama, State of the Union address, 2016</i><br><br>Which of the following groups would most likely have criticized the policies described in the excerpt?</p>`,
    choices: [
      "Supporters of federal subsidies for infrastructure and industrial growth",
      "Advocates of free-market environmentalism and fossil fuel development",
      "Proponents of expanded immigration and multiculturalism",
      "Civil rights leaders calling for federal action on systemic racism"
    ],
    correctAnswer: 1,
    hint: "Consider which ideological groups oppose government involvement in energy markets.",
    explanation: `<p><strong>Choice B is correct.</strong> Conservative critics and free-market advocates have long opposed subsidies for renewable energy, arguing that government interference distorts the market and disadvantages fossil fuel industries. These critics would argue that solar and wind should compete without federal aid and that fossil fuels are still essential to economic growth and energy reliability.</p>
    
    <p><strong>Choice A</strong> is incorrect because Obama’s clean energy investments could be seen as part of broader infrastructure and job-growth efforts.</p>
    
    <p><strong>Choice C</strong> is incorrect because immigration and multiculturalism are unrelated to this energy policy issue.</p>
    
    <p><strong>Choice D</strong> is incorrect because civil rights leaders were more focused on racial justice than energy sector debates in this context, and some supported clean energy jobs as part of broader economic justice.</p>`
  },
{
    question: `<p><strong>Use the excerpt below to answer the question:</strong><br><br>
   “It is no accident that this unmatched potential for progress and prosperity exists in three countries with such long-standing heritages of free government. A developing closeness among Canada, Mexico, and the United States–a North American accord–would permit achievement of that potential in each country beyond that which I believe any of them–strong as they are–could accomplish in the absence of such cooperation.”<br><br><i>Source: Ronald Reagan, at his announcement for Presidential Candidacy, 1979</i><br><br>
    The ideas expressed in the excerpt most clearly anticipate which of the following later developments in North American policy?</p>`,
    choices: [
      "The implementation of strict trade tariffs between the United States, Mexico, and Canada to protect American labor",
      "The establishment of a free trade agreement among North American nations to promote economic growth",
      "The adoption of a joint North American military alliance to deter Soviet aggression in the Western Hemisphere",
      "The creation of a regional currency shared among Canada, the United States, and Mexico to stabilize inflation"
    ],
    correctAnswer: 1,
    hint: "Consider what formal agreement was later created between these three countries to promote economic cooperation.",
    explanation: `<p><strong>Choice B is correct.</strong> Reagan’s comments foreshadow the 1994 ratification of the North American Free Trade Agreement (NAFTA), a landmark trade deal between the United States, Canada, and Mexico that eliminated most tariffs and aimed to encourage investment and economic integration. Reagan promoted free trade and continental cooperation as part of his broader economic platform, although NAFTA was finalized under Clinton.</p>
    
    <p><strong>Choice A</strong> is incorrect because NAFTA reduced trade barriers rather than increasing them.</p>
    
    <p><strong>Choice C</strong> is incorrect because while NATO existed, there was no trilateral military alliance involving only North American countries for the Cold War purpose cited.</p>
    
    <p><strong>Choice D</strong> is incorrect because no such regional currency ever existed between these three nations.</p>`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question:</strong><br><br>
   “It is no accident that this unmatched potential for progress and prosperity exists in three countries with such long-standing heritages of free government. A developing closeness among Canada, Mexico, and the United States–a North American accord–would permit achievement of that potential in each country beyond that which I believe any of them–strong as they are–could accomplish in the absence of such cooperation.”<br><br><i>Source: Ronald Reagan, at his announcement for Presidential Candidacy, 1979</i><br><br>Which of the following economic ideas best aligns with the philosophy expressed by Reagan in the excerpt?</p>`,
    choices: [
      "Mercantilist protection of domestic manufacturing through high tariffs",
      "Keynesian economic stimulus through government spending",
      "Neoliberalism centered on deregulation and free-market integration",
      "Collectivist government ownership of industry to ensure equality"
    ],
    correctAnswer: 2,
    hint: "This economic philosophy favors less government, more open markets, and deregulated trade.",
    explanation: `<p><strong>Choice C is correct.</strong> The economic views reflected in Reagan’s statement align with neoliberalism—a late 20th-century ideology that promoted free markets, deregulation, and globalization. Reagan advocated for lower trade barriers, tax cuts, and reduced government regulation, and he supported regional cooperation to unlock economic growth, all hallmarks of neoliberal economic thinking.</p>
    
    <p><strong>Choice A</strong> is incorrect because mercantilism prioritizes protective tariffs and trade restrictions, which contradicts Reagan’s vision of an “accord.”</p>
    
    <p><strong>Choice B</strong> is incorrect because Reagan generally opposed Keynesian policies involving government spending to stimulate demand.</p>
    
    <p><strong>Choice D</strong> is incorrect because Reagan was a staunch opponent of collectivist economics and centralized planning, viewing them as antithetical to freedom.</p>`
  },
  {
    question: `<p><strong>Use the excerpt below to answer the question:</strong><br><br>
   “It is no accident that this unmatched potential for progress and prosperity exists in three countries with such long-standing heritages of free government. A developing closeness among Canada, Mexico, and the United States–a North American accord–would permit achievement of that potential in each country beyond that which I believe any of them–strong as they are–could accomplish in the absence of such cooperation.”<br><br><i>Source: Ronald Reagan, at his announcement for Presidential Candidacy, 1979</i><br><br>Reagan’s vision of a North American accord, as expressed in the excerpt, most directly reflects which broader trend in U.S. foreign and economic policy during the late 20th and early 21st centuries?</p>`,
    choices: [
      "An increasing focus on regional cooperation and globalization to enhance economic competitiveness",
      "A retreat from international trade and alliances to protect domestic labor markets",
      "A push for American isolationism and neutrality in foreign affairs after the Cold War",
      "A shift away from global markets and toward increased reliance on federal government subsidies"
    ],
    correctAnswer: 0,
    hint: "Reagan was part of a larger movement that encouraged U.S. engagement with global and regional markets.",
    explanation: `<p><strong>Choice A is correct.</strong> Reagan’s emphasis on a North American economic partnership was part of a broader trend toward globalization and regional cooperation in the post–Cold War world. This trend culminated in agreements like NAFTA and later USMCA, reflecting a bipartisan embrace of trade liberalization and global economic integration.</p>
    
    <p><strong>Choice B</strong> is incorrect because it describes the opposite of Reagan’s economic goals.</p>
    
    <p><strong>Choice C</strong> is incorrect because Reagan rejected isolationism and promoted a strong international economic and military presence.</p>
    
    <p><strong>Choice D</strong> is incorrect because Reagan typically sought to limit federal spending and subsidies, preferring market-driven solutions.</p>`
  },
{
question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
“A great many of our current domestic problems are not the result of some failure in the marketplace, but are rather the result of government trying to play a role it was never intended to play. The answer to inflation, high taxes, and the malaise that has gripped our national spirit is not more bureaucracy. It is less. It is time to renew our faith in the American people and to unleash the energies of our free enterprise system.<br><br>
We must reduce the size of government, cut unnecessary spending, and get the federal government off the backs of the American people. It is not our goal to dismantle the safety net, but to reform and restrain the excesses of a system that punishes success and rewards dependence.”<br><br>
—Ronald Reagan, campaign speech, October 1980<br><br>
Which of the following best describes how the excerpt reflects the political philosophy of the 1980s?</p>`,
choices: [
"An embrace of supply-side economics and a push to reduce federal regulation",
"A rejection of Cold War military spending in favor of economic austerity",
"A call for expansion of welfare programs to support the working poor",
"A continuation of the New Deal liberal consensus on government spending"
],
correctAnswer: 0,
hint: "Focus on how Reagan positioned the private sector and federal government roles during his campaign.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "An embrace of supply-side economics and a push to reduce federal regulation."</p>

<p><strong>Step 1: Understand Reagan's economic ideology.</strong>  
Reagan’s platform championed supply-side economics, which argued that lowering taxes and reducing regulation would stimulate business investment and economic growth. His critique of “bureaucracy” and his emphasis on cutting government spending reflect this.</p>

<p><strong>Step 2: Eliminate distractors.</strong>  
- <strong>Choice B</strong> is incorrect because Reagan increased military spending.  
- <strong>Choice C</strong> contradicts Reagan’s stance on welfare reform.  
- <strong>Choice D</strong> reflects mid-20th century liberalism, not Reagan’s conservative turn.</p>`
},

{
question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
“Mr. Gorbachev, we welcome change and openness; for we believe that freedom and security go together, that the advance of human liberty—the advance of human freedom—can only strengthen the cause of world peace.<br><br>
There is one sign the Soviets can make that would be unmistakable, that would advance dramatically the cause of freedom and peace. General Secretary Gorbachev, if you seek liberalization, come here to this gate. Mr. Gorbachev, open this gate. Mr. Gorbachev—tear down this wall!”<br><br>
—President Ronald Reagan, speech at the Brandenburg Gate, West Berlin, June 12, 1987<br><br>
Which of the following best describes the significance of the event referenced in the excerpt?</p>`,
choices: [
"It symbolized growing American pressure for the collapse of communist regimes in Eastern Europe",
"It marked the Soviet Union’s successful expansion into West Berlin",
"It represented American withdrawal from European Cold War commitments",
"It called for military retaliation against Warsaw Pact nations"
],
correctAnswer: 0,
hint: "Think about the symbolic and geopolitical role of the Berlin Wall during the Cold War.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "It symbolized growing American pressure for the collapse of communist regimes in Eastern Europe."</p>

<p><strong>Step 1: Contextualize the Berlin Wall.</strong>  
Built in 1961, the Berlin Wall physically divided East and West Berlin and became a symbol of Cold War division. By 1987, Gorbachev had begun implementing reforms (glasnost and perestroika), and Reagan’s speech aimed to publicly pressure the Soviet Union to allow greater freedoms in Eastern Europe.</p>

<p><strong>Step 2: Interpret Reagan’s intent.</strong>  
His famous line “tear down this wall” captured the West’s call for democratic reform and an end to communist repression. It foreshadowed the actual fall of the Berlin Wall in 1989, a key step in the Cold War’s end.</p>`
},

{
question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
“There is no question that the shift to a postindustrial economy has brought with it growing inequality. In the high-tech, service-oriented economy, rewards are increasingly concentrated among the college-educated and information specialists. Meanwhile, wages for blue-collar workers have stagnated, and many manufacturing jobs have disappeared entirely.<br><br>
This is not just about economics—it’s about who gets to shape the future. We need to recognize that while globalization has expanded wealth, it has also undermined the economic security of millions of American families.”<br><br>
—Robert Reich, former Secretary of Labor, interview, 1999<br><br>
Which of the following developments most directly contributed to the trend described in the excerpt?</p>`,
choices: [
"The outsourcing of manufacturing jobs and rise of automation",
"The deregulation of New Deal–era banking protections",
"The increase in federal subsidies to industrial unions",
"The implementation of wartime wage and price controls"
],
correctAnswer: 0,
hint: "Focus on why factory jobs disappeared while tech and information work grew.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "The outsourcing of manufacturing jobs and rise of automation."</p>

<p><strong>Step 1: Define the postindustrial shift.</strong>  
A postindustrial economy focuses more on services and knowledge than on manufacturing. In the late 20th century, globalization and technological change led many U.S. companies to outsource production to lower-cost countries or automate it entirely.</p>

<p><strong>Step 2: Analyze inequality.</strong>  
As low-skill jobs vanished, income disparities widened between those with advanced education and those without. Reich is highlighting how these economic changes reshaped class and opportunity in the U.S. That makes <strong>choice A</strong> the best explanation of the underlying trend.</p>`
},

{
question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
“This nation—a nation of immigrants—must remain open to those who seek refuge from persecution, who yearn for opportunity, who are willing to work hard and contribute to our society. At the same time, we must ensure that our borders are secure and that the system is fair. We cannot tolerate illegal entry, but we must provide a path to legal status for those who have built lives here, raised families here, and lived up to the values that make us Americans.<br><br>
Let us fix a broken system—not with fear, but with fairness. We must enforce our laws, yes, but we must also live up to our legacy as a land of opportunity.”<br><br>
—President George W. Bush, remarks on immigration reform, May 15, 2006<br><br>
Which of the following most accurately describes the broader historical context of the excerpt?</p>`,
choices: [
"A national debate over how to reconcile border security with a growing undocumented population",
"A major wave of immigration from Eastern Europe following the Cold War",
"A reduction in immigration levels due to the 1965 Immigration Act",
"A federal decision to restrict migration from war-torn Iraq and Afghanistan"
],
correctAnswer: 0,
hint: "Focus on how bipartisan immigration reform became a central issue in the early 2000s.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "A national debate over how to reconcile border security with a growing undocumented population."</p>

<p><strong>Step 1: Contextualize the early 2000s.</strong>  
In the early 21st century, the U.S. faced rising numbers of undocumented immigrants—particularly from Latin America—while also experiencing labor shortages in key industries. The public was divided between calls for stricter enforcement and compassion for families already living and working in the U.S.</p>

<p><strong>Step 2: Interpret Bush’s stance.</strong>  
Bush, reflecting both business and human rights concerns, supported comprehensive immigration reform: stronger border enforcement, a guest worker program, and a path to legal status. The excerpt addresses this complex balancing act, which has remained unresolved in national politics.</p>`
},

{
question: `<p>Which of the following most accurately describes how President Reagan’s administration impacted domestic economic policy?</p>`,
choices: [
"It pursued widespread tax cuts and deregulation while increasing military spending",
"It raised income taxes to combat the national debt and reduced defense budgets",
"It expanded the social safety net through new entitlement programs",
"It prioritized environmental regulations and progressive energy policy"
],
correctAnswer: 0,
hint: "Focus on Reaganomics: tax cuts, deregulation, and a strong military.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "It pursued widespread tax cuts and deregulation while increasing military spending."</p>

<p><strong>Step 1: Understand Reaganomics.</strong>  
Reagan's economic policy rested on the belief that cutting taxes would stimulate investment and growth (supply-side economics). He reduced income and corporate tax rates and rolled back New Deal–era regulations on industries.</p>

<p><strong>Step 2: Note the contradiction.</strong>  
While promoting small government in domestic affairs, Reagan simultaneously increased defense spending significantly to outpace the Soviet Union. This led to a rise in national debt, despite his administration's stated goal of fiscal responsibility.</p>`
},

{
question: `<p>Which of the following best explains a major reason for the decline in union membership during the late 20th and early 21st centuries?</p>`,
choices: [
"Global economic competition and the shift from manufacturing to service industries",
"The federal government's nationalization of union health plans",
"The widespread public backlash to the GI Bill's veteran labor protections",
"The expansion of union-friendly legislation under the Reagan administration"
],
correctAnswer: 0,
hint: "Focus on structural changes in the economy rather than legislation or isolated backlash.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "Global economic competition and the shift from manufacturing to service industries."</p>

<p><strong>Step 1: Analyze the economic shift.</strong>  
Union strength had traditionally been concentrated in manufacturing, mining, and industrial jobs. As globalization led to offshoring and automation, and as the U.S. economy increasingly relied on service sector jobs (which were often non-unionized), union density declined.</p>

<p><strong>Step 2: Understand policy climate.</strong>  
Reagan's firing of striking air traffic controllers in 1981 also sent a symbolic signal that federal support for unions was weakening. Combined with economic restructuring, this contributed to long-term union decline.</p>`
},

{
question: `<p>Which of the following was a key effect of the end of the Cold War on U.S. foreign policy in the 1990s?</p>`,
choices: [
"The United States assumed the role of global peacekeeper and engaged in humanitarian interventions",
"The U.S. fully withdrew from NATO and ended most overseas military operations",
"U.S. defense spending sharply increased due to new threats from China",
"The federal government abandoned all military aid programs to foreign allies"
],
correctAnswer: 0,
hint: "Think about American interventions in the Balkans, Somalia, and the Middle East during the 1990s.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "The United States assumed the role of global peacekeeper and engaged in humanitarian interventions."</p>

<p><strong>Step 1: Understand the post-Cold War shift.</strong>  
With the Soviet Union dissolved, the U.S. was the world’s lone superpower. Its foreign policy pivoted toward regional conflicts and humanitarian crises, including interventions in Somalia (1992), Haiti (1994), Bosnia (1995), and Kosovo (1999).</p>

<p><strong>Step 2: Interpret the global role.</strong>  
While Cold War containment had shaped earlier foreign policy, the 1990s marked a shift toward moral justifications for intervention—like stopping genocide or aiding failed states. This represented a new kind of global leadership role for the U.S.</p>`
},
{
question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
“The era of big government is over. But we cannot go back to the time when our citizens were left to fend for themselves. We must continue the work of balancing the budget while investing in education, technology, and skills for the 21st century. We must empower individuals and communities, not just bureaucracies, to solve the problems of poverty and disconnection.<br><br>
Let us create a new social compact—not one of dependence, but of opportunity. One where government is a catalyst, not a crutch. We can build a bridge to the future, one that keeps faith with our past but adapts to the new realities of our time.”<br><br>
—President Bill Clinton, State of the Union Address, 1996<br><br>
Which of the following best describes how the excerpt reflects a broader political trend of the 1990s?</p>`,
choices: [
"A centrist move by Democrats toward embracing market-based reforms",
"A revival of New Deal-era liberalism and expansive welfare programs",
"A shift in Republican leadership toward full federalization of social programs",
"A return to isolationism in response to foreign threats"
],
correctAnswer: 0,
hint: "Consider how Clinton positioned the Democratic Party between traditional liberalism and Reagan-era conservatism.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "A centrist move by Democrats toward embracing market-based reforms."</p>

<p><strong>Step 1: Contextualize Clinton’s message.</strong>  
Clinton declared that “the era of big government is over,” signaling a shift in Democratic rhetoric. Rather than expanding the federal government like in the New Deal or Great Society, he promoted partnerships with the private sector and emphasized personal responsibility.</p>

<p><strong>Step 2: Understand the Third Way.</strong>  
Clinton's "Third Way" blended liberal social goals with conservative fiscal discipline. This strategy helped Democrats recapture moderate voters in the wake of Reagan’s popularity and the 1994 Republican Revolution.</p>`
},

{
question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
“Tonight, we are a country awakened to danger and called to defend freedom. Our grief has turned to anger, and anger to resolution. Whether we bring our enemies to justice, or bring justice to our enemies, justice will be done. . . .<br><br>
Every nation in every region now has a decision to make. Either you are with us, or you are with the terrorists. From this day forward, any nation that continues to harbor or support terrorism will be regarded by the United States as a hostile regime.”<br><br>
—President George W. Bush, address to Congress, September 20, 2001<br><br>
Which of the following best describes how the excerpt shaped U.S. foreign policy in the 21st century?</p>`,
choices: [
"It marked the beginning of the War on Terror and a more unilateral foreign policy",
"It announced the complete withdrawal of the U.S. from the Middle East",
"It expressed bipartisan support for reducing defense spending after 9/11",
"It signaled a shift away from preemptive war strategies"
],
correctAnswer: 0,
hint: "Think about the invasions of Afghanistan and Iraq that followed this speech.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "It marked the beginning of the War on Terror and a more unilateral foreign policy."</p>

<p><strong>Step 1: Understand the context of 9/11.</strong>  
Following the September 11 terrorist attacks, President Bush articulated a new national security doctrine. The U.S. would act preemptively against terrorist threats and hold governments accountable for harboring extremists.</p>

<p><strong>Step 2: Recognize the consequences.</strong>  
This speech laid the groundwork for the invasions of Afghanistan (2001) and Iraq (2003), often without broad international support. It marked a shift toward unilateralism and a global war on terrorism that defined American foreign policy for the next two decades.</p>`
},

{
question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
“We all know that Social Security is facing serious financial problems down the road. In the 1930s, there were 42 workers for every retiree. Today, it’s about three workers per retiree. If nothing is done, by the time today’s young workers retire, the system will be bankrupt.<br><br>
I believe younger workers should be able to take part of their payroll taxes and invest in a personal retirement account—a nest egg that they control, and that the government cannot take away. This is about ownership. It’s about choice. And it’s about keeping a promise to the next generation.”<br><br>
—President George W. Bush, State of the Union Address, 2005<br><br>
Which of the following best explains the policy debate highlighted in the excerpt?</p>`,
choices: [
"The push for partial privatization of Social Security in response to demographic change",
"A proposal to eliminate federal retirement programs entirely",
"A demand for more expansive entitlements through Medicare for All",
"A bipartisan agreement to raise payroll taxes across the board"
],
correctAnswer: 0,
hint: "Focus on how Bush’s proposal reflected market-based reform ideas applied to entitlement programs.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "The push for partial privatization of Social Security in response to demographic change."</p>

<p><strong>Step 1: Understand Bush’s reform plan.</strong>  
Facing concerns about the long-term solvency of Social Security, Bush proposed allowing younger workers to place a portion of their payroll taxes into privately managed investment accounts. This was meant to reflect conservative ideas about personal responsibility and free-market solutions.</p>

<p><strong>Step 2: Recognize opposition and failure.</strong>  
The proposal faced strong opposition from Democrats and many seniors’ groups, who feared it would undermine guaranteed benefits. It ultimately failed in Congress but illustrated the tension between traditional entitlements and privatization efforts.</p>`
},

{
question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
"The financial crisis of 2008 was not the result of a few isolated mistakes. It was the result of decades of deregulation, of risky bets made by the biggest banks, and of a belief that the market could police itself. As a result, we had a housing bubble, a credit freeze, and millions of Americans losing jobs, savings, and homes.<br><br>
This is why we acted—to prevent a second Great Depression. Through the Recovery Act, through reform of Wall Street, and through support for struggling industries like auto manufacturing, we stabilized the economy and set a course for growth.”<br><br>
—President Barack Obama, speech on economic reform, 2010<br><br>
Which of the following developments most directly caused the situation described in the excerpt?</p>`,
choices: [
"The collapse of the subprime mortgage market and financial derivatives",
"The explosion of Social Security and Medicare costs",
"The spike in military spending during the Iraq War",
"The expansion of labor unions in the private sector"
],
correctAnswer: 0,
hint: "Focus on the cause of the 2008 crisis rooted in housing and banking practices.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "The collapse of the subprime mortgage market and financial derivatives."</p>

<p><strong>Step 1: Identify the financial root causes.</strong>  
In the early 2000s, financial institutions made billions by issuing high-risk subprime mortgages and repackaging them into complex derivatives. When home prices fell, borrowers defaulted, and the entire system unraveled.</p>

<p><strong>Step 2: Connect to the crisis and response.</strong>  
The resulting crash led to the Great Recession. Obama’s Recovery Act, bailouts, and financial reforms (like the Dodd-Frank Act) aimed to stabilize markets and prevent another collapse. This marked a return to more active federal economic intervention.</p>`
},

{
question: `<p>Which of the following best explains how the Reagan administration approached the Cold War in the early 1980s?</p>`,
choices: [
"It pursued a dramatic military buildup and referred to the USSR as an “evil empire”",
"It dismantled NATO and promoted cooperation with the Warsaw Pact",
"It withdrew from Cold War engagements to focus on domestic reform",
"It formed a unified global government with other democratic nations"
],
correctAnswer: 0,
hint: "Think about Reagan’s rhetoric and the Strategic Defense Initiative.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "It pursued a dramatic military buildup and referred to the USSR as an “evil empire”."</p>

<p><strong>Step 1: Understand Reagan’s strategy.</strong>  
Reagan rejected détente and pushed for Cold War escalation. He significantly increased defense spending, developed new weapons programs, and launched the Strategic Defense Initiative (SDI), a missile defense system derided by critics as “Star Wars.”</p>

<p><strong>Step 2: Consider ideology and impact.</strong>  
Reagan framed the Cold War in moral terms—calling the Soviet Union an “evil empire.” His aggressive posture is credited by some with pressuring the USSR into negotiations later in the decade, though it also raised fears of nuclear conflict.</p>`
},

{
question: `<p>Which of the following best describes a central idea of the conservative movement during the Reagan era?</p>`,
choices: [
"A belief that free markets and limited government would restore American prosperity",
"A return to the economic models of the New Deal and Great Society",
"A reliance on centralized planning to solve energy shortages",
"A push for federal control over all levels of public education"
],
correctAnswer: 0,
hint: "Think about what 'Reaganomics' emphasized regarding government and the economy.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "A belief that free markets and limited government would restore American prosperity."</p>

<p><strong>Step 1: Understand conservative ideology.</strong>  
Reagan and the New Right believed that government intervention had stifled innovation and created dependency. They promoted tax cuts, deregulation, and reduction in the scope of social programs.</p>

<p><strong>Step 2: Connect to outcomes.</strong>  
This faith in market forces was the foundation of supply-side economics and guided Reagan’s major domestic policies, including the 1981 tax cuts and regulatory rollbacks. His administration aimed to reduce the role of the federal government in everyday life.</p>`
},

{
question: `<p>Which of the following was a major demographic trend in the United States in the late 20th and early 21st centuries?</p>`,
choices: [
"A sharp increase in immigration from Latin America and Asia",
"A decrease in suburban population and return to rural lifestyles",
"A decline in the African American population due to emigration",
"A rise in the percentage of U.S.-born residents living in Europe"
],
correctAnswer: 0,
hint: "Look at what groups accounted for most of the U.S. population growth after 1965.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "A sharp increase in immigration from Latin America and Asia."</p>

<p><strong>Step 1: Understand post-1965 immigration.</strong>  
The 1965 Immigration and Nationality Act ended national origins quotas and opened the door to immigrants from non-European regions. This led to a surge of newcomers from Mexico, Central America, the Philippines, India, China, and elsewhere.</p>

<p><strong>Step 2: Consider long-term impacts.</strong>  
By the 2000s, most new immigrants came from Latin America and Asia, reshaping U.S. demographics, politics, and culture—particularly in urban and Sun Belt areas. This trend continued into the 21st century.</p>`
},
{
question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
“We are the first generation to feel the impact of climate change, and the last generation that can do something about it. Our forests burn longer, our storms grow stronger, our coasts flood faster. This is not a distant threat; it’s happening here, it’s happening now. And if we do not act boldly, we will betray our children and future generations.<br><br>
That’s why we’ve joined with other nations in the Paris Agreement. We’re investing in clean energy, setting ambitious fuel standards, and holding ourselves accountable. Because there is no Planet B.”<br><br>
—President Barack Obama, remarks on climate policy, 2015<br><br>
Which of the following best describes how the excerpt reflects a broader challenge of the 21st century?</p>`,
choices: [
"The recognition of climate change as a global crisis requiring international cooperation",
"A return to 19th-century isolationist environmental policies",
"A federal mandate to eliminate all fossil fuel use within one decade",
"An effort to dismantle international scientific agreements"
],
correctAnswer: 0,
hint: "Focus on how Obama positioned the U.S. in relation to global environmental action.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "The recognition of climate change as a global crisis requiring international cooperation."</p>

<p><strong>Step 1: Contextualize the issue.</strong>  
In the 21st century, climate change emerged as a central political and scientific concern. Obama’s administration worked with over 190 countries to negotiate the 2015 Paris Climate Agreement, aimed at reducing global greenhouse gas emissions.</p>

<p><strong>Step 2: Connect the quote to internationalism.</strong>  
The excerpt shows a shift toward multilateral problem-solving. Unlike past environmental efforts, Obama’s climate agenda emphasized long-term global collaboration and accountability. That makes <strong>choice A</strong> correct.</p>`
},

{
question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
“We are not a nation that kicks people out who are here working hard, raising families, and trying to make a better life. But we are also a nation of laws. We must find a way to bring millions of undocumented immigrants out of the shadows while strengthening border security. This is not amnesty. It is accountability—earned citizenship, background checks, taxes, learning English. And it’s consistent with who we are as Americans.”<br><br>
—President Barack Obama, address on immigration, November 2014<br><br>
Which of the following best describes the historical context of this speech?</p>`,
choices: [
"Stalemates in Congress over comprehensive immigration reform",
"The enforcement of the Chinese Exclusion Act",
"A rollback of the 1965 Immigration Act’s diversity quotas",
"The end of the Bracero Program"
],
correctAnswer: 0,
hint: "Focus on why executive action was needed during the Obama presidency on immigration.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "Stalemates in Congress over comprehensive immigration reform."</p>

<p><strong>Step 1: Understand the gridlock.</strong>  
Despite bipartisan support in the Senate, comprehensive immigration reform stalled in the House of Representatives in 2013–2014. In response, President Obama issued executive actions (such as DAPA) to provide temporary protections for undocumented immigrants.</p>

<p><strong>Step 2: Analyze the broader tension.</strong>  
The speech addresses the nation’s struggle to balance legal order with humanitarian and economic realities. It reflects how deeply divided American politics had become over immigration in the 21st century.</p>`
},

{
question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
"In the wake of 9/11, we’ve taken extraordinary steps to prevent another terrorist attack on our soil. We created the Department of Homeland Security, restructured our intelligence services, and enacted the PATRIOT Act. These measures have made us safer, but they also raise important questions about how we balance security with liberty.<br><br>
Our Constitution is not a suicide pact. But neither is it a blank check for unchecked power. The rule of law must remain the foundation of our national security.”<br><br>
—Senator Patrick Leahy, Senate Judiciary Committee hearing, 2005<br><br>
Which of the following best describes a major consequence of the policy shifts described in the excerpt?</p>`,
choices: [
"Increased surveillance capabilities raised civil liberties concerns",
"Full elimination of foreign intelligence agencies",
"The closing of the Department of Homeland Security after 2006",
"Abolishment of the federal court system"
],
correctAnswer: 0,
hint: "Think about what the PATRIOT Act allowed and how Americans responded.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "Increased surveillance capabilities raised civil liberties concerns."</p>

<p><strong>Step 1: Understand the PATRIOT Act.</strong>  
Passed swiftly after 9/11, the PATRIOT Act expanded government powers to monitor phone records, emails, and financial transactions in order to identify potential terrorist threats.</p>

<p><strong>Step 2: Recognize the backlash.</strong>  
Many civil liberties groups, legal scholars, and members of Congress raised concerns about warrantless wiretaps and secretive national security letters. The excerpt reflects the broader challenge of balancing national security with individual rights in the 21st century.</p>`
},

{
question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
“We meet at a moment of great challenge for our healthcare system. For decades, costs have gone up while coverage has gone down. Insurance companies could deny coverage for pre-existing conditions or cancel policies when people got sick. And for too many Americans, one illness could mean financial ruin.<br><br>
That’s why we passed the Affordable Care Act—to expand coverage, improve quality, and lower costs. It’s not perfect. But it is a vital step forward in making health care a right, not a privilege.”<br><br>
—President Barack Obama, remarks on the ACA, June 2012<br><br>
Which of the following best describes the broader political context of this speech?</p>`,
choices: [
"A deeply polarized debate over the role of government in healthcare",
"The end of all federal health insurance programs",
"A unified national consensus on single-payer coverage",
"The complete privatization of the American medical system"
],
correctAnswer: 0,
hint: "Focus on how the ACA became a flashpoint for both parties.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "A deeply polarized debate over the role of government in healthcare."</p>

<p><strong>Step 1: Understand the ACA’s goals and controversy.</strong>  
The Affordable Care Act (2010) aimed to reduce the uninsured rate through Medicaid expansion, health insurance exchanges, and a mandate to purchase insurance. It also regulated insurers to prevent discrimination based on pre-existing conditions.</p>

<p><strong>Step 2: Recognize the backlash.</strong>  
Although it expanded access to healthcare, the law faced fierce opposition from conservatives who viewed it as government overreach. This polarization defined political battles in the early 2010s and led to repeated repeal attempts.</p>`
},

{
question: `<p>Which of the following best explains a major consequence of the digital revolution on American society in the early 21st century?</p>`,
choices: [
"Instant communication reshaped politics, media, and social activism",
"Manual labor industries became the fastest-growing employment sector",
"The federal government shut down internet access for national security",
"Cell phone ownership declined in favor of print communication"
],
correctAnswer: 0,
hint: "Think about how social media, smartphones, and digital platforms changed civic life.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "Instant communication reshaped politics, media, and social activism."</p>

<p><strong>Step 1: Understand technological impact.</strong>  
The rise of social media platforms, smartphones, and high-speed internet created new channels for political engagement, news distribution, and protest movements. Hashtag activism, viral videos, and online organizing became powerful tools.</p>

<p><strong>Step 2: Consider events like the Arab Spring or Black Lives Matter.</strong>  
Digital platforms allowed grassroots movements to reach national and global audiences. At the same time, misinformation, echo chambers, and cyber threats emerged as new challenges.</p>`
},

{
question: `<p>Which of the following best explains why the 2000 presidential election was a turning point in modern U.S. politics?</p>`,
choices: [
"The disputed results in Florida and the Supreme Court’s decision in Bush v. Gore highlighted weaknesses in the electoral system",
"The election marked the first peaceful transfer of power between opposing parties",
"The campaign resulted in a record landslide victory for a third-party candidate",
"The outcome led to the immediate adoption of a national popular vote system"
],
correctAnswer: 0,
hint: "Focus on what happened in Florida and how it was resolved.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "The disputed results in Florida and the Supreme Court’s decision in Bush v. Gore highlighted weaknesses in the electoral system."</p>

<p><strong>Step 1: Understand the election controversy.</strong>  
The 2000 presidential election came down to a razor-thin margin in Florida. Ballot design flaws, recount disputes, and legal challenges delayed the result for weeks.</p>

<p><strong>Step 2: Recognize Bush v. Gore’s impact.</strong>  
The U.S. Supreme Court’s ruling halted the Florida recount, effectively awarding the presidency to George W. Bush. The case raised concerns about partisanship in the judiciary, electoral procedures, and the Electoral College system.</p>`
},

{
question: `<p>Which of the following developments best reflects America’s shifting global role after the Cold War?</p>`,
choices: [
"The U.S. engaged in humanitarian interventions and nation-building efforts in the Middle East and Balkans",
"The U.S. abandoned all overseas alliances in favor of complete neutrality",
"The U.S. disarmed its nuclear arsenal and joined the Warsaw Pact",
"The U.S. adopted a formal policy of isolationism in international trade"
],
correctAnswer: 0,
hint: "Think about U.S. involvement in Bosnia, Kosovo, Iraq, and Afghanistan after 1990.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "The U.S. engaged in humanitarian interventions and nation-building efforts in the Middle East and Balkans."</p>

<p><strong>Step 1: Understand the post-Cold War context.</strong>  
With the Soviet Union gone, the U.S. took on a leadership role in international conflict resolution. It participated in peacekeeping, military interventions, and democratization efforts—often under the banner of humanitarian goals.</p>

<p><strong>Step 2: Identify specific examples.</strong>  
The U.S. intervened militarily in Bosnia (1995), Kosovo (1999), Afghanistan (2001), and Iraq (2003). These actions reflected a new global strategy shaped by unipolar power and idealistic foreign policy aims.</p>`
},
{
question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
“The forces of globalization have lifted billions out of poverty. Trade and innovation have raised living standards and brought distant peoples into closer contact than ever before. But globalization has also disrupted industries, dislocated workers, and fueled anxiety about cultural and economic change.<br><br>
We cannot roll back the clock, but we can shape globalization to serve our values. That means stronger protections for labor and the environment, investment in worker retraining, and a commitment to ensuring that the benefits of progress are shared—not hoarded.”<br><br>
—President Barack Obama, speech on globalization, 2016<br><br>
Which of the following best reflects a challenge that emerged from the trends discussed in the excerpt?</p>`,
choices: [
"Rising populist backlash in industrial nations against free trade agreements",
"The complete elimination of manufacturing across all developed countries",
"A return to isolationist tariff policies by all members of the WTO",
"The expansion of Soviet-style economic planning in Asia"
],
correctAnswer: 0,
hint: "Think about how political movements in the U.S. and Europe reacted to trade and job displacement.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "Rising populist backlash in industrial nations against free trade agreements."</p>

<p><strong>Step 1: Understand the economic divide.</strong>  
Globalization in the late 20th and early 21st centuries accelerated economic growth, but also led to offshoring, wage stagnation, and job losses in manufacturing sectors. While some prospered, others felt left behind.</p>

<p><strong>Step 2: Connect to political effects.</strong>  
This growing frustration fueled nationalist and populist movements in the U.S. (e.g., support for tariffs, opposition to NAFTA/TPP) and Europe (e.g., Brexit). Obama’s speech reflects the attempt to address these divides with inclusive economic policy.</p>`
},

{
question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
“Our nation’s story is rooted in the belief that all people are created equal. For far too long, members of the LGBTQ+ community were told they must hide who they are to serve their country. That injustice ends today. Effective immediately, transgender Americans may serve openly and proudly in the United States military.<br><br>
This decision reflects our values and our strength. It sends a clear message that all who are willing to fight for this nation deserve to be treated with dignity and respect—no matter who they are or whom they love.”<br><br>
—Department of Defense policy announcement, January 25, 2021<br><br>
Which of the following broader developments is most directly connected to the policy change described in the excerpt?</p>`,
choices: [
"The expanding recognition of LGBTQ+ rights in U.S. law and society",
"The end of the Equal Rights Amendment movement in the 1980s",
"The rise of Christian conservatism in military leadership",
"The constitutional ban on same-sex marriage"
],
correctAnswer: 0,
hint: "Think about the trajectory of rights for LGBTQ+ individuals from 2003 to 2021.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "The expanding recognition of LGBTQ+ rights in U.S. law and society."</p>

<p><strong>Step 1: Track legal milestones.</strong>  
From the 2003 <em>Lawrence v. Texas</em> ruling to the 2010 repeal of “Don’t Ask, Don’t Tell,” and the 2015 <em>Obergefell v. Hodges</em> decision legalizing same-sex marriage, LGBTQ+ rights advanced rapidly in the early 21st century.</p>

<p><strong>Step 2: Link to military inclusion.</strong>  
Allowing transgender individuals to serve openly reflected a broader shift in national policy toward inclusivity and civil rights protections—extending civil equality into military policy by 2021.</p>`
},

{
question: `<p><strong>Use the excerpt below to answer the question.</strong><br><br>
“The coronavirus pandemic revealed vulnerabilities in our public health infrastructure. It also exposed stark racial and economic disparities in access to care, employment protection, and technology.<br><br>
We must treat this not only as a public health crisis, but as an opportunity to build a more resilient and equitable society. That means universal testing, vaccine distribution, expanded paid leave, broadband access, and investment in communities most affected by this pandemic.”<br><br>
—White House Coronavirus Task Force briefing, December 2020<br><br>
Which of the following long-term challenges did the pandemic most clearly highlight according to the excerpt?</p>`,
choices: [
"Inequality in healthcare and the digital divide",
"The return of isolationism in Cold War diplomacy",
"Massive nationwide tax cuts for the upper class",
"The repeal of the Americans with Disabilities Act"
],
correctAnswer: 0,
hint: "Focus on which groups were disproportionately affected and why.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "Inequality in healthcare and the digital divide."</p>

<p><strong>Step 1: Recognize pandemic impacts.</strong>  
COVID-19 disproportionately affected low-income communities and people of color. Gaps in access to care, housing, sick leave, and internet access made these disparities worse.</p>

<p><strong>Step 2: Connect to long-term issues.</strong>  
The excerpt references systemic inequities laid bare by the pandemic—especially in public health and education—which reignited calls for comprehensive reform in both sectors.</p>`
},

{
question: `<p>Which of the following was a significant demographic trend in the U.S. in the early 21st century?</p>`,
choices: [
"The population aged rapidly as birth rates fell and life expectancy increased",
"The population became more rural as urban centers declined",
"Net immigration from Latin America stopped entirely",
"The baby boomer generation decreased the overall average age"
],
correctAnswer: 0,
hint: "Think about what happened to the median age and retirement-age population.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "The population aged rapidly as birth rates fell and life expectancy increased."</p>

<p><strong>Step 1: Understand demographic aging.</strong>  
As the large baby boomer cohort entered retirement and birth rates declined, the proportion of elderly Americans increased. This created challenges for programs like Social Security and Medicare.</p>

<p><strong>Step 2: Connect to policy concerns.</strong>  
Policymakers grew concerned about labor shortages, healthcare costs, and a shrinking tax base. This trend is reshaping the U.S. workforce, economy, and entitlement system.</p>`
},

{
question: `<p>Which of the following best describes a consequence of increased political polarization in the early 21st century?</p>`,
choices: [
"Greater gridlock in Congress and declining public trust in institutions",
"A rapid rise in bipartisan legislative compromises",
"The dissolution of the two-party system",
"Unified federal action on gun control and climate change"
],
correctAnswer: 0,
hint: "Focus on trends in legislative productivity and public confidence.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "Greater gridlock in Congress and declining public trust in institutions."</p>

<p><strong>Step 1: Identify symptoms of polarization.</strong>  
Increasing ideological distance between Democrats and Republicans has made compromise difficult. Key issues like immigration, healthcare, and climate change often stall in Congress.</p>

<p><strong>Step 2: Recognize institutional effects.</strong>  
Polarization has contributed to rising public cynicism, lower trust in media and government, and growing partisanship in judicial appointments, elections, and even pandemic response.</p>`
},

{
question: `<p>Which of the following best describes a shift in the U.S. economy in the early 21st century?</p>`,
choices: [
"The expansion of the technology and service sectors relative to manufacturing",
"The return to a fully industrial economy centered on coal and steel",
"The creation of a nationalized economy through federal ownership of all banks",
"The elimination of income inequality through redistributive taxation"
],
correctAnswer: 0,
hint: "Focus on what sectors created the most jobs in the 2000s and 2010s.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "The expansion of the technology and service sectors relative to manufacturing."</p>

<p><strong>Step 1: Track employment patterns.</strong>  
Job growth in the U.S. has been dominated by tech, healthcare, finance, and other service sectors, while traditional manufacturing employment has declined due to automation and offshoring.</p>

<p><strong>Step 2: Connect to broader themes.</strong>  
This shift has contributed to regional economic inequality, labor market restructuring, and the increasing value of education and specialized training.</p>`
},

{
question: `<p>Which of the following best characterizes a central foreign policy concern of the U.S. in the 21st century?</p>`,
choices: [
"Managing competition with rising global powers like China",
"Focusing solely on Cold War containment of the Soviet Union",
"Returning to the gold standard and closing global markets",
"Forming a North American military union with Canada and Mexico"
],
correctAnswer: 0,
hint: "Focus on trade, cyber conflict, and regional security in Asia-Pacific.",
explanation: `<p>The correct answer is <strong>choice A</strong>: "Managing competition with rising global powers like China."</p>

<p><strong>Step 1: Recognize China’s emergence.</strong>  
China’s rise in economic, military, and technological power has shifted the global balance. The U.S. has responded with tariff disputes, security alliances in the Pacific, and strategic competition.</p>

<p><strong>Step 2: Understand the challenge.</strong>  
Issues include intellectual property, supply chains, cyber security, Taiwan, and military presence in the South China Sea—making China a central focus of U.S. foreign policy.</p>`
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