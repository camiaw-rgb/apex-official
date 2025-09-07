const questions = [
{
  question: `<p>Which of the following describes a scenario in which a chi-square goodness-of-fit test would be an appropriate procedure to justify the claim?</p>`,
  choices: [
    "A wildlife researcher would like to show that one lake has a higher proportion of fish that spawn earlier than another lake. The researcher has two independent random samples of fish from two lakes and recorded the spawning times.",
    "A principal would like to investigate whether more than 50% of the students in a school wear uniforms. The principal has a random sample of students and records the proportion wearing uniforms.",
    "A marketing manager would like to show that the distribution of customer preferences across product categories is different from what the company predicted. The manager samples customers and records how many prefer each category.",
    "A manager of a hospital would like to investigate whether there is a relationship between number of hours worked per week and reported stress levels among nurses."
  ],
  correctAnswer: 2,
  hint: "A goodness-of-fit test compares one categorical variable’s observed distribution to an expected distribution.",
  explanation: "Choice C is correct. A chi-square goodness-of-fit test would be an appropriate procedure when comparing the observed distribution of one categorical variable (such as customer preferences) to an expected distribution."
},
    {
  question: `<p>An amusement park tracks the percentage of visitors by favorite ride category. A survey company wants to show that the distribution of favorite rides differs from what the amusement park claims. A random sample of 200 visitors was taken, and the numbers are recorded by ride category.</p>
<p><img src="https://i.ibb.co/9kZ4Wzbb/Screen-Shot-2025-04-26-at-7-56-16-PM.png" alt="Amusement Park Survey Table" class="question-image"></p>
<p>What inference procedure will the survey company use to investigate if the distribution differs from the amusement park claims?</p>`,
  choices: [
    "A one-sample z-test for a population proportion",
    "A two-sample z-test for a difference between population proportions",
    "A matched-pairs t-test for a mean difference",
    "A chi-square goodness-of-fit test"
  ],
  correctAnswer: 3,
  hint: "Goodness-of-fit is used for checking if one categorical distribution matches expected values.",
  explanation: "Choice D is correct. A chi-square goodness-of-fit test investigates whether or not the sample distribution differs from the hypothesized distribution."
},
    {
  question: `<p>A recent article published in <em>Berry Weekly</em> reported probabilities for different jelly types that individuals prefer. Editors from <em>Jammin</em> conducted their own study to test the distribution. They used a chi-square goodness-of-fit test based on observed vs expected jelly counts.</p>
<p><img src="https://i.ibb.co/XkWNx3WV/Screen-Shot-2025-04-26-at-7-57-00-PM.png" alt="Berry Weekly Jelly Data" class="question-image"></p>
<p>Which of the following is the correct null hypothesis for the test?</p>`,
  choices: [
    "H₀: pₛ = 0.165, p₉ = 0.11, p𝓌𝒷 = 0.095, pₚ = 0.075, pₒ = 0.055",
    "H₀: pₛ = 0.33, p₉ = 0.22, p𝓌𝒷 = 0.19, pₚ = 0.15, pₒ = 0.11",
    "H₀: At least one of the proportions is different.",
    "H₀: pₛ = 0.36, p₉ = 0.24, p𝓌𝒷 = 0.16, pₚ = 0.12, pₒ = 0.12"
  ],
  correctAnswer: 1,
  hint: "The null hypothesis states the expected proportions match the distribution given.",
  explanation: "Choice B is correct. The sample size is 50, so proportions were calculated from expected counts divided by 50."
},
    {
  question: `<p>The table shows the percentage distribution of different heating sources used by homes in a mountain city, according to a newspaper report. A chi-square goodness-of-fit test is used to investigate whether the proportion of homes heated by each source matches the report.</p>
<p><img src="https://i.ibb.co/1Gpffz17/Screen-Shot-2025-04-26-at-7-57-46-PM.png" alt="Home Heating Data" class="question-image"></p>
<p>Which of the following represents the alternative hypothesis?</p>`,
  choices: [
    "The proportions for the different heating systems match those reported by the newspaper.",
    "At least one of the heating source proportions is the same as the corresponding proportion reported by the newspaper.",
    "The heating sources are not evenly distributed between homes.",
    "At least one of the heating source proportions is different from the proportion reported by the newspaper."
  ],
  correctAnswer: 3,
  hint: "The alternative hypothesis always suggests there is a difference.",
  explanation: "Choice D is correct. If it can be shown that at least one proportion is different, then the distribution differs from the newspaper's report."
},
    {
  question: `<p>Marissa, a school principal, hosted a field day event at her school. Marissa’s assistant kept track of the number of students in each grade who attended the event. The distribution shown in the table represents the number of students in each grade that were present.</p>
<p><img src="https://i.ibb.co/BHN2y5dj/Screen-Shot-2025-04-26-at-7-58-31-PM.png" alt="Grade Level Distribution" class="question-image"></p>
<p>Marissa knows that grade levels are equally distributed across the school of 1,200 students. She would like to use a chi-square test to see if the proportion of students in each class attending the field day is also equally distributed. How many seniors would be expected at the event?</p>`,
  choices: [
    "800",
    "300",
    "70",
    "59.5"
  ],
  correctAnswer: 3,
  hint: "Use total number observed, assume equal proportions, and calculate expected seniors.",
  explanation: "Choice D is correct. If grade levels have equal proportions, then seniors would account for 25%. The total number of students observed is the sum in the table. 25% of the total gives the expected count of seniors."
},
    {
  question: `<p>A bag of candy contains 5 different colors: red, green, blue, yellow, and orange. According to the manufacturer, bags should contain equal numbers of each color. Students used a chi-square procedure to test the manufacturer's claim and recorded the number of candies of each color.</p>
<p><img src="https://i.ibb.co/JWpzQhqS/Screen-Shot-2025-04-26-at-8-01-18-PM.png" alt="Candy Color Data" class="question-image"></p>
<p>Which color contributes most to the chi-square test statistic?</p>`,
  choices: [
    "Red",
    "Green",
    "Blue",
    "Orange"
  ],
  correctAnswer: 3,
  hint: "Which color's observed count deviates the most from the expected?",
  explanation: "Choice D is correct. Orange's count differs most from its expected value, contributing the most to the chi-square test statistic."
},
    {
  question: `<p>Which of the following best describes the shape of the chi-square distribution when the degrees of freedom are less than 10?</p>`,
  choices: [
    "Unimodal and symmetric",
    "Skewed to the right",
    "Skewed to the left",
    "Uniform"
  ],
  correctAnswer: 1,
  hint: "Think about the skewness of chi-square distributions with low degrees of freedom.",
  explanation: "Choice B is correct. When the degrees of freedom are low, the chi-square distribution is skewed to the right."
},
    {
  question: `<p>A national publication showed the following distribution of favorite class subjects for high school students.</p>
<p><img src="https://i.ibb.co/SXbf1CWq/Screen-Shot-2025-04-26-at-8-02-12-PM.png" alt="Favorite Subjects Survey 1" class="question-image"></p>
<p>Pasquale, a student from a high school of 1,200 students, wants to see whether the distribution at his school matches that of the publication. He stands at the school entrance in the morning and asks the first 40 students he sees what their favorite class is. Pasquale reocrds the following table of observed values. 
<p><img src="https://i.ibb.co/RTgTVJfV/Screen-Shot-2025-04-26-at-8-02-59-PM.png" alt="Favorite Subjects Survey 2" class="question-image"></p>
<p>He decides to conduct a chi-square goodness-of-fit test to see whether his high school's distribution differs significantly from that of the publication. Pasquale's statistics teacher tells him that his information does not meet the conditions necessary for a goodness-of-fit test. Which condition has not been met?</p>
<ul>
<li>I. Data are collected using a random sample or randomized experiment.</li>
<li>II. n ≤ 0.10N.</li>
<li>III. All expected counts are greater than 5.</li>
</ul>`,
  choices: [
    "I only",
    "II only",
    "III only",
    "I and III only"
  ],
  correctAnswer: 3,
  hint: "Think about random sampling and minimum expected counts.",
  explanation: "Choice D is correct. Students were not randomly selected, and the expected count for some subjects was less than 5."
},
{
  question: `<p>A spinner at a charity event is divided into five sections with different sizes. The probabilities for landing on each section are given:</p>
<p><img src="https://i.ibb.co/Gv21pLD1/Screen-Shot-2025-04-26-at-8-03-41-PM.png" alt="Spinner Sections Probabilities" class="question-image"></p>
<p>A statistics student wants to use a chi-square goodness-of-fit test to check the spinner’s fairness. What is the minimum number of spins required?</p>`,
  choices: [
    "5",
    "25",
    "50",
    "100"
  ],
  correctAnswer: 3,
  hint: "Use the section with the smallest probability to decide.",
  explanation: "Choice D is correct. To satisfy chi-square conditions, expected counts must be greater than 5. The smallest probability (0.05) requires at least 100 spins."
},
    {
  question: `<p>A data analyst conducted a chi-square test to investigate whether customer purchases at an online store are equally divided among five product categories. The resulting chi-square test statistic was 10.65. Which of the following represents the p-value?</p>`,
  choices: [
    "P(χ² ≥ 10.65) = 0.00",
    "P(χ² ≥ 10.65) = 0.03",
    "P(χ² ≥ 10.65) = 0.06",
    "P(χ² ≥ 10.65) = 0.94"
  ],
  correctAnswer: 1,
  hint: "Use degrees of freedom and technology to find the p-value.",
  explanation: "Choice B is correct. With 4 degrees of freedom, the probability of getting a chi-square test statistic greater than 10.65 is approximately 0.03."
},
    {
  question: `<p>A job candidate at a large job fair can be classified as unacceptable, provisional, or acceptable. Based on past experience, a high-quality candidate is expected to get 80 percent acceptable ratings, 15 percent provisional ratings, and 5 percent unacceptable ratings. A high-quality candidate was evaluated by 100 companies and received 60 acceptable, 25 provisional, and 15 unacceptable ratings. A chi-square goodness-of-fit test was conducted to investigate whether the evaluation of the candidate is consistent with past experience. What is the value of the chi-square test statistic and number of degrees of freedom for the test?</p>`,
  choices: [
    "χ² = (15−5)²/5 + (25−15)²/15 + (60−80)²/80 with 2df",
    "χ² = (15−5)²/5 + (25−15)²/15 + (60−80)²/80 with 3df",
    "χ² = (15−5)²/5 + (25−15)²/15 + (60−80)²/80 with 99df",
    "χ² = (15−15)²/15 + (15−25)²/25 + (80−60)²/60 with 2df"
  ],
  correctAnswer: 0,
  hint: "Use the chi-square test formula and degrees of freedom = number of categories - 1.",
  explanation: "Choice A is correct. The formula sums (Observed - Expected)² / Expected for each category, and the degrees of freedom are 3 - 1 = 2."
},
    {
  question: `<p>A restaurant chain is investigating whether the distribution of the number of meals ordered by customers has changed from last year to this year. Customers are classified as ordering 1 meal, 2 meals, or more than 2 meals. The restaurant conducts a chi-square goodness-of-fit test to check if there is a change in the distribution of the number of meals ordered compared to last year. The value of the chi-square test statistic was χ² = 9.15 with a corresponding p-value of 0.01. Assuming the conditions for inference were met, which of the following is the correct interpretation of this p-value?</p>`,
  choices: [
    "There is a 1 percent chance that the restaurant's claim is correct.",
    "There is a 1 percent chance of obtaining a chi-square value of at least 9.15.",
    "If the null hypothesis were true, there is a 1 percent chance of obtaining a chi-square value of at least 9.15.",
    "If the null hypothesis were true, there is a 1 percent chance that the restaurant's claim is correct."
  ],
  correctAnswer: 2,
  hint: "Interpret the p-value assuming the null hypothesis is true.",
  explanation: "Choice C is correct. The p-value is the probability, given that the null hypothesis is true, of obtaining a test statistic as extreme, or more extreme, than the observed value."
},
    {
  question: `<p>A χ² goodness-of-fit test where all assumptions were met yielded the chi-square test statistic χ² = 1.92 and a corresponding p-value of 0.75. The researcher interpreted the p-value as a 0.75 probability of observing a test statistic of χ² = 1.92 or larger. What is wrong with the researcher's interpretation?</p>`,
  choices: [
    "The researcher did not state that the p-value is conditional on the null hypothesis being true.",
    "The researcher interpreted the p-value as the probability of observing 1.92 exactly.",
    "The alternative hypothesis is not stated.",
    "The significance level is not stated."
  ],
  correctAnswer: 0,
  hint: "p-values are always conditional on assuming the null hypothesis is true.",
  explanation: "Choice A is correct. The p-value of 0.75 is the probability of observing a test statistic of 1.92 or larger only under the assumption that the null hypothesis is true."
},
    {
  question: `<p>A zoologist is investigating whether the proportion of visitors who identify one of four animal exhibits (lions, penguins, elephants, or reptiles) as their favorite is the same for all four exhibits. A χ² goodness-of-fit test at a significance level of α = 0.05 produced a test statistic χ² = 8.95 with a corresponding p-value of 0.03. Which of the following is correct?</p>`,
  choices: [
    "There is sufficient evidence to reject the null hypothesis at the 0.05 level since the test statistic is greater than the p-value.",
    "There is not sufficient evidence to reject the null hypothesis at the 0.05 level since the test statistic is greater than the p-value.",
    "There is sufficient evidence to reject the null hypothesis at the 0.05 level since the p-value is less than the significance level.",
    "There is not sufficient evidence to reject the null hypothesis at the 0.05 level since the p-value is less than the significance level."
  ],
  correctAnswer: 2,
  hint: "Compare the p-value to the significance level to determine whether to reject H₀.",
  explanation: "Choice C is correct. The p-value is correctly compared to the significance level, and the decision to reject the null hypothesis is correct."
},
    {
  question: `<p>A chi-square goodness-of-fit test using a significance level of α = 0.05 was conducted to investigate whether the number of babies born in a town is uniformly distributed across the months of the year. The test produced a test statistic of χ² = 5.6 with a corresponding p-value of 0.90. Which of the following is correct?</p>`,
  choices: [
    "Births are uniformly distributed across months.",
    "There is sufficient evidence to suggest that the distribution of births is not uniformly distributed across months.",
    "There is sufficient evidence to suggest that the distribution of births is uniformly distributed across months.",
    "There is insufficient evidence to suggest that the distribution of births is not uniformly distributed across months."
  ],
  correctAnswer: 3,
  hint: "High p-value — fail to reject the null hypothesis.",
  explanation: "Choice D is correct. The p-value is greater than the significance level, so the null hypothesis should not be rejected."
},
 {
    question: `<p>\u201cSnoqualmie\u201d is a name shared by a waterfall and a tribe of Native Americans. In a study of the cultural importance of the waterfall, two groups of the Snoqualmie tribe were randomly surveyed. One group consisted of Snoqualmie members living less than 25 miles from the waterfall. Another group consisted of Snoqualmie members living more than 25 miles from the waterfall. The researchers asked each member to rate the cultural importance of the waterfall as low, medium, or high. Data from the study are presented in the following table.</p><p><img src='https://i.ibb.co/jvQgCfbv/Screen-Shot-2025-04-26-at-8-05-50-PM.png' class='question-image' /></p><p>If the distributions of ratings are the same for those Snoqualmie members living less than 25 miles from the waterfall and those living more than 25 miles from the waterfall, which of the following is equal to the expected count of members living less than 25 miles from the waterfall who rated the cultural importance as high?</p>`,
    choices: ["12/88", "12", "(17)(38)/88", "(17)(50)/88"],
    correctAnswer: 3,
    hint: "Use (row total)(column total)/(table total) to find the expected count.",
    explanation: "Choice D is correct. The formula for expected count is (row total)(column total)/(table total). The row total is 17, the column total is 50, and the table total is 88."
  },
  {
    question: `<p>Horseshoe crabs on a beach can be overturned by approaching waves. These \u201cstranded\u201d crabs may right themselves by turning over. During a period of many days on an Atlantic Ocean beach, investigators categorized a random sample of crabs as either stranded or not stranded and additionally noted their age category. The researchers wanted to investigate whether there is convincing evidence of an association between becoming stranded and age. Data from their study are shown in the following table.</p><p><img src='https://i.ibb.co/PvZYh8Q2/Screen-Shot-2025-04-26-at-8-06-42-PM.png' class='question-image' /></p><p>If becoming stranded and age are independent in these creatures, which of the following is closest to the expected number of young stranded horseshoe crabs?</p>`,
    choices: ["41", "52.54", "141.46", "194"],
    correctAnswer: 1,
    hint: "Use (row total)(column total)/(table total) to find the expected count.",
    explanation: "Choice B is correct. The expected count is given by (row total)(column total)/(table total). The row total is 218, the column total is 194, and the table total is 805."
  },
  {
    question: `<p>Juvenile ground squirrels respond to predators by making \u201calarm calls\u201d that can alert others to danger. A biologist conducted a study to investigate how squirrels respond to these alarm calls: run to burrow or freeze. The biologist played recordings of alarm calls for three samples of ground squirrels, grouped by age, and observed the squirrels\u2019 responses. The data for the three age levels are shown in the table.</p><p><img src='https://i.ibb.co/zK7jMnv/Screen-Shot-2025-04-26-at-8-07-31-PM.png' class='question-image' /></p><p>If ground squirrels at different ages respond to the alarm signals in the same proportions, what would be the expected count for 6- to 15-day-old squirrels that freeze?</p>`,
    choices: ["24/40", "24/49", "(40)(49)/98", "(19)(49)/98"],
    correctAnswer: 2,
    hint: "Use (row total)(column total)/(table total) to find the expected count.",
    explanation: "Choice C is correct. The formula for expected count is (row total)(column total)/(table total). The row total is 40, the column total is 49, and the table total is 98."
  },
  {
    question: `<p>A study was conducted to investigate whether there are regional differences in favorite ice cream flavors in the United States. The country was divided into 7 geographic regions, and in each region a random sample of people was asked whether they preferred chocolate or vanilla ice cream. The responses were summarized in a 7-by-2 table of counts for each combination of geographic region and ice cream preference.</p><p>Which of the following tests is the most appropriate for the investigation?</p>`,
    choices: [
      "A two-sample z-test for a difference between proportions",
      "A chi-square test of homogeneity",
      "A chi-square test of independence",
      "A chi-square goodness-of-fit test"
    ],
    correctAnswer: 2,
    hint: "When comparing distributions to determine whether proportions in each category are the same across populations, use the chi-square test for homogeneity.",
    explanation: "Choice C is correct. When comparing distributions to determine whether proportions in each category (for categorical data collected from different populations) are the same, the appropriate test is the chi-square test for homogeneity."
  },
  {
    question: `<p>The campus movie club at a local university is interested in finding out whether favorite movie genre preference and the class level (freshman, sophomore, junior, senior) of the student are associated. A random sample of 100 students is obtained, and each student in the sample is asked which movie genre he or she prefers: action, comedy, or drama. The students are also asked whether their class level is freshman, sophomore, junior, or senior.</p><p>Which of the following is the appropriate test for the investigation?</p>`,
    choices: [
      "A one-sample t-test for a population mean",
      "A chi-square goodness-of-fit test",
      "A chi-square test of homogeneity",
      "A chi-square test of independence"
    ],
    correctAnswer: 3,
    hint: "Testing association between two categorical variables suggests using a chi-square test of independence.",
    explanation: "Choice D is correct. The data are from a single simple random sample, and the researcher is investigating whether there is an association between the two categorical variables; therefore, a chi-square test of independence is appropriate."
  },
  {
    question: `<p>As a first step in developing a new drug to treat cancer in humans, an initial study of the drug is undertaken in rats. Three hundred rats with cancer are studied, and each is assigned to one of three treatments. After six months, each rat is examined and classified as having developed no tumors, one tumor, or two or more tumors.</p><p>Which of the following would be an appropriate alternative hypothesis in this study for a chi-square test for homogeneity of tumor response across treatments?</p>`,
    choices: [
      "There is no difference in distribution of tumor status",
      "There is a difference in distribution of tumor status",
      "There is no association between tumor status and treatment",
      "There is an association between tumor status and treatment"
    ],
    correctAnswer: 1,
    hint: "Homogeneity focuses on differences in distribution across groups.",
    explanation: "Choice B is correct. This is an appropriate alternative hypothesis for a chi-square test for homogeneity in this study as it hypothesizes possible differences in the distribution of tumor status across treatments."
  },
  {
    question: `<p>Data was collected from a simple random sample of 200 cell phone users age 18 or older in the United States. Each user was categorized by age-group and by whether he or she uses a certain cell phone app. The table shown summarizes the data, with expected cell counts in parentheses.</p><p><img src='https://i.ibb.co/mrPY561f/Screen-Shot-2025-04-26-at-8-09-30-PM.png' class='question-image' /></p><p>Which statement is true about whether the conditions for a chi-square test for independence have been met?</p>`,
    choices: [
    "All necessary conditions are satisfied to apply a chi-square test for independence between age-group and texting use by cell phone users.",
    "The data from the different age-groups are not the result of independent random samples; therefore, the conditions for the test are not met.",
    "The total sample size in one or more of the age-groups is too small to meet the conditions of the chi-square test for independence.",
    "Not all of the expected cell counts are large enough to satisfy the conditions for the chi-square test for independence."
    ],
    correctAnswer: 3,
    hint: "Check if expected counts are all > 5.",
    explanation: "Choice D is correct. A condition for the chi-square test for independence is that all of the expected cell counts are greater than 5."
  },
  {
    question: `<p>A school cafeteria is changing the meal plans offered to students. Administrators want to know if students have a preference between Meal Plan A and Meal Plan B, and whether or not preference differs between students who live on campus and those who commute. Data were collected from a simple random sample, and the table summarizes the responses received, with expected cell counts in parentheses.</p><p><img src='https://i.ibb.co/8n0qN73X/Screen-Shot-2025-04-26-at-8-10-17-PM.png' class='question-image' /></p><p>Which statement is true about whether the conditions for the chi-square test for homogeneity have been met?</p>`,
    choices: [
    "The expected cell counts are not large enough to apply the chi-square test for homogeneity.",
    "The total sample size is not large enough to apply the chi-square test for homogenity.",
    "The total sample size is too large to apply the chi-square test for homogeneity.",
    "All conditions neccessary to apply the chi-square test for homogeneity are satisfied here."
    ],
    correctAnswer: 2,
    hint: "Check the sample size relative to the population.",
    explanation: "Choice C is correct. When sampling without replacement, the sample size should not exceed 10 percent of the population size."
  },
    {
    question: `<p>The national society of acupuncturists asked a random sample of 450 adults their opinion about acupuncture being a reasonable form of medicine or not a reasonable form of medicine. The table below shows the responses, along with the highest level of education achieved for each person selected.</p><p><img src='https://i.ibb.co/5Wbkqfpp/Screen-Shot-2025-04-26-at-8-11-00-PM.png' class='question-image' /></p><p>Assuming that all conditions for inference have been met, which of the following represents the correct chi-square test statistic and number of degrees of freedom to test whether there is an association between level of education and opinion about acupuncture?</p>`,
    choices: [
    "χ² = (100−85.33)² / 100 + (80−80)² / 80 + (60−74.67)² / 60 + (70−70)² / 70 + (60−65.33)² / 80 with 2 degrees of freedom",
    "χ² = (100−85.33)² / 85.33 + (80−80)² / 80 + (60−74.67)² / 74.67 + (70−70)² / 70 + (60−65.33)² / 65.33 with 2 degrees of freedom",
    "χ² = (100−75)² / 75 + (80−75)² / 75 + (60−75)² / 75 + (70−75)² / 75 + (60−75)² / 75 + (80−75)² / 75 with 6 degrees of freedom",
    "χ² = (100−85.33)² / 450 + (80−80)² / 450 + (60−74.67)² / 450 + (70−70)² / 450 + (60−65.33)² / 450 with 6 degrees of freedom"
    ],
    correctAnswer: 1,
    hint: "Formulas: (row total)(column total)/(table total)...degrees of freedom: (number of rows - 1)(number of columns - 1)",
    explanation: "Choice B is correct. The correct formula for the test statistic of the chi-square test for independence is χ² = Σ ( (observed count − expected count)² / expected count ) with the degrees of freedom equal to (number of rows − 1)(number of columns − 1). Here, degrees of freedom = (2 − 1)(3 − 1) = 2."
  },
     {
    question: `<p>A state political analyst wanted to see whether there is an association between the region where a person lives and whether the person is in favor of increasing the state gas tax. A random sample of 270 state residents was selected, and the table below shows the results of the survey.</p>
    <p><img src='https://i.ibb.co/F4hrt15F/Screen-Shot-2025-04-26-at-8-11-46-PM.png' class='question-image' /></p>
    <p>Which of the following is closest to the <em>p</em>-value of the appropriate test to investigate whether there is an association between the region where a person lives and whether the person is in favor of increasing the state gas tax?</p>`,
    choices: [
      "0.0644",
      "0.3596",
      "0.4832",
      "0.9356"
    ],
    correctAnswer: 0,
    hint: "Use the chi-square test for association and find the p-value based on the chi-square statistic.",
    explanation: "The chi-square test statistic is approximately 5.485 with 2 degrees of freedom, resulting in a p-value of about 0.0644."
  },
  {
    question: `<p>A chi-square test of independence was conducted to investigate whether there is an association between the location where a person lives in a city (north, south, east, or west) and who the person planned to vote for in the upcoming mayoral election (the incumbent or the challenger). A random sample of 100 potential voters was selected, and the hypothesis test had a chi-square test statistic of χ² = 9.84 with a p-value of 0.02.</p>
    <p>Which of the following statements is the correct interpretation of the <em>p</em>-value in context?</p>`,
    choices: [
      "There is a 2 percent chance that where a person lives and who that person plans to vote for are independent.",
      "There is a 2 percent chance that where a person lives and who that person plans to vote for are dependent.",
      "There is a 2 percent chance of making a Type II error.",
      "Assuming that the location of where a person lives and who that person plans to vote for are independent, there is a 2 percent chance of finding a test statistic that is 9.84 or greater."
    ],
    correctAnswer: 3,
    hint: "Interpret the p-value assuming the null hypothesis is true.",
    explanation: "Assuming that the location of where a person lives and who the person plans to vote for are independent, there is a 2 percent chance of obtaining a test statistic as extreme as, or more extreme than, 9.84."
  },
  {
    question: `<p>A hypothesis test was conducted to see whether there is an association between a student's choice of major (science, business, or arts) and their participation in extracurricular activities. A random sample of 225 college students was selected, and the appropriate hypothesis test was conducted. The chi-square test statistic and corresponding <em>p</em>-value were approximately 13.36 and 0.01, respectively.</p>
    <p>Which of the following is the correct interpretation of the <em>p</em>-value in the context of the test?</p>`,
    choices: [
      "Assuming that a student's major and participation in extracurricular activities are independent, there is a 1 percent chance of finding a test statistic of 13.36 or greater.",
      "Assuming that a student's major and participation in extracurricular activities are dependent, there is a 1 percent chance of finding a test statistic of 13.36 or greater.",
      "Assuming that a student's major and participation in extracurricular activities are independent, there is a 1 percent chance of finding a test statistic of 13.36 or smaller.",
      "Assuming that a student's major and participation in extracurricular activities are dependent, there is a 1 percent chance of finding a test statistic of 13.36 or smaller."
    ],
    correctAnswer: 0,
    hint: "Interpret the p-value based on the assumption of independence.",
    explanation: "The null hypothesis is that a student's major and participation in extracurricular activities are independent. A p-value of 0.01 means there is a 1 percent probability of obtaining a test statistic value as extreme as, or more extreme than, 13.36."
  },
  {
    question: `<p>A researcher wanted to see whether there is an association between a person’s favorite type of movie (action, comedy, or drama) and their preferred movie snack (popcorn, candy, or soda). The researcher surveyed 1,250 people and recorded their preferences. The following hypotheses were tested:</p>
    <p><em>H</em><sub>0</sub>: There is no association between movie type preference and preferred snack.<br><em>H</em><sub>a</sub>: There is an association between movie type preference and preferred snack.</p>
    <p>The chi-square test statistic and <em>p</em>-value were approximately 19.78 and 0.003, respectively. Which of the following conclusions should be made about movie type and snack preference?</p>`,
    choices: [
      "There is convincing statistical evidence to suggest that movie type preference and snack preference are independent.",
      "There is convincing statistical evidence to suggest that movie type preference and snack preference are dependent.",
      "There is convincing statistical evidence to prove that movie type preference and snack preference are dependent.",
      "There is not convincing statistical evidence to suggest that movie type preference and snack preference are independent."
    ],
    correctAnswer: 1,
    hint: "A small p-value provides evidence against independence.",
    explanation: "The p-value is very small, providing sufficient statistical evidence to reject the null hypothesis and conclude that movie type preference and snack preference are dependent."
  },
  {
    question: `<p>A university administrator wanted to know if the proportion of students who prefer morning classes, afternoon classes, or evening classes differs across three different campuses. At each campus, a random sample of 250 students was surveyed about their class time preference. The chi-square test statistic was 4.01, and the associated <em>p</em>-value was 0.1347. If the significance level was α = 0.05, what conclusion should the university administrator make about the proportion of students who prefer different class times across campuses?</p>`,
    choices: [
      "There is convincing statistical evidence to suggest that the proportion of students who prefer different class times is the same at each campus.",
      "There is convincing statistical evidence to suggest that the proportion of students who prefer different class times is different at each campus.",
      "There is not convincing statistical evidence to suggest that the proportion of students who prefer different class times is the same at each campus.",
      "There is not convincing statistical evidence to suggest that the proportion of students who prefer different class times is different at each campus."
    ],
    correctAnswer: 3,
    hint: "Compare the p-value to α to determine whether to reject the null hypothesis.",
    explanation: "Since the p-value is greater than α, there is insufficient evidence to reject the null hypothesis. Therefore, the proportion of students who prefer different class times is not significantly different across the campuses."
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