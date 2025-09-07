const questions = [
  {
    question: `<p>A researcher is studying the music streaming habits of teenagers in a city. The researcher wants to estimate the average number of minutes spent listening to music per day. A random sample of 50 teens was selected and asked, “How many minutes per day, on average, do you spend listening to music?”</p><p>Which of the following is the most appropriate inference procedure for the researcher to use?</p>`,
    choices: [
      "A one-sample z-interval for a population proportion",
      "A one-sample t-interval for a population mean",
      "A matched-pairs t-interval for a mean difference",
      "A two-sample z-interval for a difference between proportions"
    ],
    correctAnswer: 1,
    hint: "Are we estimating a mean or a proportion? What type of sample do we have?",
    explanation: "The researcher is collecting quantitative data (number of minutes) from one sample to estimate the mean number of minutes. The one-sample t-interval is the most appropriate method for the inference."
  },
  {
    question: `<p>To test the effectiveness of a new diet program, researchers select a random sample of adults eligible for the program. Each person is weighed before starting the program and again after completing it. The difference in weight for each person is recorded.</p><p>Which of the following is the most appropriate inference procedure for the researchers to use?</p>`,
    choices: [
      "A one-sample z-interval for a population proportion",
      "A one-sample t-interval for a sample mean difference",
      "A matched-pairs t-interval for a population mean difference",
      "A two-sample t-interval for a difference between means"
    ],
    correctAnswer: 2,
    hint: "Are we comparing two measurements for the same individual?",
    explanation: "Two measurements — before and after weights — are recorded for each person. The most appropriate procedure is the matched-pairs t-interval."
  },
  {
    question: `<p>A sleep researcher selects a random sample of n teenagers to study their nightly screen time before bed. The researcher will construct a t-interval to estimate the mean number of hours of screen time per night. What is true about the t-distribution as n decreases from 40 to 20?</p>`,
    choices: [
      "The center decreases, and the area in the tails of the distribution increases.",
      "The center increases, and the area in the tails of the distribution decreases.",
      "The center remains constant, and the area in the tails of the distribution remains constant.",
      "The center remains constant, and the area in the tails of the distribution increases."
    ],
    correctAnswer: 3,
    hint: "What changes in the t-distribution when sample size decreases?",
    explanation: "As sample size decreases, the center remains constant (0), and the area in the tails increases because the t-distribution becomes more spread out compared to the normal distribution."
  },
  {
    question: `<p>What happens to a t-distribution as the degrees of freedom increase?</p>`,
    choices: [
      "The center increases, and the area in the tails increases.",
      "The center increases, and the area in the tails decreases.",
      "The center increases, and the area in the tails remains constant.",
      "The center remains constant, and the area in the tails decreases."
    ],
    correctAnswer: 3,
    hint: "Does the distribution get closer to the standard normal distribution?",
    explanation: "There are many different t-distributions, all of which are centered at 0. As the degrees of freedom increase, the area in the tails decreases."
  },
  {
    question: `<p>A recent survey of 1,215 randomly selected middle school students revealed that the average number of minutes they spent texting during the school week was 180 minutes with a standard deviation of 45 minutes. What is the standard error, in minutes, of the sampling distribution of the mean number of minutes spent texting per week for all middle school students?</p>`,
    choices: [
      "√((45)(65)/1,215)",
      "45/1,215",
      "√(45/1,215)",
      "45/√1,215"
    ],
    correctAnswer: 3,
    hint: "The standard error is the standard deviation divided by the square root of the sample size.",
    explanation: "The standard error is the sample standard deviation divided by the square root of the sample size, given by the formula s/√n."
  },
  {
    question: `<p>The mean and standard deviation of a random sample of 7 newborn giraffes were calculated as 460 pounds and 24.2 pounds, respectively. Assuming all conditions for inference are met, which of the following is a 90 percent confidence interval for the mean weight of all newborn giraffes?</p>`,
    choices: [
      "26.9 ± 1.895 (430/√7)",
      "26.9 ± 1.943 (430/√7)",
      "460 ± 1.440 (24.2/√7)",
      "460 ± 1.943 (24.2/√7)"
    ],
    correctAnswer: 3,
    hint: "Use the formula: x̄ ± t*·(s/√n)",
    explanation: "The appropriate confidence interval formula is x̄ ± t*·(s/√n). The point estimate is x̄ = 460. With n = 7, degrees of freedom = 6, and the t* value for 90% confidence is 1.943."
  },
  {
    question: `<p>To estimate the average cost of flowers for summer weddings in a certain region, a journalist selected a random sample of 15 summer weddings that were held in the state. A graph of the sample data showed an approximately symmetric distribution with no outliers. The sample mean and standard deviation were $734 and $102, respectively. The journalist will create a 95 percent confidence interval to estimate the population mean. Have all conditions for inference been met?</p>`,
    choices: [
      "Yes, all conditions have been met.",
      "No, the 15 weddings in the sample were not selected at random.",
      "No, the sample size is not large enough to assume the sampling distribution of sample means is approximately normal.",
      "No, because the graphical display is approximately symmetric it cannot be assumed that the sampling distribution of sample means is approximately normal."
    ],
    correctAnswer: 0,
    hint: "Were the samples random? Is the graph symmetric? Are there any outliers?",
    explanation: "The condition for normality has been met because, although the sample size is small (15 < 30), the graph is approximately symmetric with no outliers. Random selection and independence are also satisfied."
  },
  {
    question: `<p>At a high school with over 500 students, a counselor wants to estimate the mean number of hours per week that students at the school spend volunteering in clubs. The counselor will survey 20 students from the Robotics Club. The mean number of hours for the 20 students will be used to estimate the population mean.</p><p>Which of the following conditions for inference have <strong>not</strong> been met?</p><p>I. The data are collected using a random sampling method.<br>II. The sample size is large enough to assume normality of the distribution of sample means.<br>III. The sample size is less than 10 percent of the population size.</p>`,
    choices: [
      "I only",
      "II only",
      "III only",
      "I and II only"
    ],
    correctAnswer: 3,
    hint: "Is the sample random? How large is it? Is the population large compared to the sample?",
    explanation: "Using only students in the Robotics Club does not qualify as a random sample. Also, with n = 20 < 30 and no info on population shape, the distribution of sample means may not be approximately normal."
  },
  {
    question: `<p>Researchers studying the sticky droplets found on spider webs will measure the widths of a random sample of droplets. From the sample, the researchers will construct a 95 percent confidence interval to estimate the mean width of all such droplets. Which of the following statements about a 95 percent confidence interval for the mean width is correct?</p>`,
    choices: [
      "The interval will be narrower if the researchers increase the level of confidence to 99 percent.",
      "The interval will be narrower if the researchers increase the sample size of droplets.",
      "The interval will be wider if the researchers decrease the level of confidence to 90 percent.",
      "The interval will be wider if the researchers increase the sample size of droplets."
    ],
    correctAnswer: 1,
    hint: "What happens to the width of a confidence interval as sample size increases?",
    explanation: "With all else remaining the same, the width of a confidence interval decreases as the sample size increases."
  },
  {
    question: `<p>In certain regions of the country, elk can cause damage to agricultural crops by walking through the fields. One strategy designed to limit elk from crossing a field is to surround the field with a fence. Some elk, however, will still be able to bypass the fence. For a period of one month, the number of elk found crossing a sample of fields with a fence was recorded and used to construct the 95 percent confidence interval (2.9, 4.4) for the mean number of elk. Assume that the conditions for inference were checked and verified.  
    The interval (2.9, 4.4) provides convincing statistical evidence for which of the following claims?</p>`,
    choices: [
      "The mean number of elk to cross a field protected by a fence is 4 per month.",
      "The mean number of elk to cross a field protected by a fence is 2 per month.",
      "The mean number of elk to cross all fields protected by a fence is greater than 2 per month.",
      "The mean number of elk to cross all fields protected by a fence is less than 2 per month."
    ],
    correctAnswer: 2,
    hint: "Does 2 fall inside the confidence interval (2.9, 4.4)?",
    explanation: "The interval (2.9, 4.4) gives a range of plausible values, all greater than 2, so the interval provides convincing evidence that the mean is greater than 2."
  },
    {
    question: `<p>A report on a certain fast food restaurant states that μ, the mean order total, is $9. The manager of the restaurant believes the mean is higher. A random sample of orders will be selected. The sample mean x̄ will be calculated and used in a hypothesis test to investigate the belief.</p><p>Which of the following is the correct set of hypotheses?</p>`,
    choices: [
      "H₀: x̄ = 9; Hₐ: x̄ ≠ 9",
      "H₀: x̄ = 9; Hₐ: x̄ > 9",
      "H₀: μ = 9; Hₐ: μ ≠ 9",
      "H₀: μ = 9; Hₐ: μ > 9"
    ],
    correctAnswer: 3,
    hint: "Which symbol represents a population mean?",
    explanation: "The null hypothesis is a statement of the current population mean. The alternative hypothesis is a statement of the manager’s belief."
  },
  {
    question: `<p>A school principal is investigating whether students spend at least $10 more per month if the cafeteria extends its lunch hours by 30 minutes. The principal surveyed the 41 members of the school’s volunteer club to estimate how much more students might spend under the change. The average reported increase was $11.50. The principal plans to conduct a one-sample t-test for a population mean.</p><p>Have the conditions for inference been met?</p>`,
    choices: [
      "Yes, all conditions have been met.",
      "No, the sample was not chosen using a random method.",
      "No, the sample size is greater than 10 percent of the population.",
      "No, the sample size is not large enough to assume normality of the sampling distribution.",
    ],
    correctAnswer: 1,
    hint: "Was this a random sample?",
    explanation: "The volunteer club members are a convenience sample, not randomly selected, so the independence condition cannot be verified."
  },
  {
    question: `<p>A nonprofit group wants to know if local hospitals are charging more than $500 on average for emergency room visits. They collect a random sample of 18 bills from different hospitals. The mean cost was $579.80 with a standard deviation of $751.30. They know that the majority of charges are very low but a few are extremely high.</p><p>Is it appropriate for the group to perform a hypothesis test for the mean cost?</p>`,
    choices: [
      "Yes, it is appropriate because the population standard deviation is unknown.",
      "Yes, it is appropriate because the sample size is large enough, so the condition that the sampling distribution of the sample mean be approximately normal is satisfied.",
      "No, it is not appropriate because the sample is more than 10 percent of the population, so a condition for independence is not satisfied.",
      "No, it is not appropriate because the distribution of the population is skewed and the sample size is not large enough to satisfy the condition that the sampling distribution of the sample mean be approximately normal."
    ],
    correctAnswer: 3,
    hint: "Is the population distribution skewed? Is the sample size large?",
    explanation: "Because the distribution is skewed and the sample size is only 18 (less than 30), we cannot assume the distribution of sample means is approximately normal."
  },
  {
    question: `<p>A company that manufactures laptop batteries claims the mean battery life is 16 hours. Assuming the distribution of battery life is approximately normal, a consumer group will conduct a hypothesis test to investigate whether the battery life is less than 16 hours. The group selected a random sample of 14 of the batteries and found an average life of 15.6 hours with a standard deviation of 0.8 hour.</p><p>Which of the following is the correct test statistic for the hypothesis test?</p>`,
    choices: [
      "t = (15.6 − 16) / 0.8",
      "t = (16 − 15.6) / 0.8",
      "t = (15.6 − 16) / √0.8",
      "t = (15.6 − 16) / (0.8 / √14)"
    ],
    correctAnswer: 3,
    hint: "The denominator of the test statistic is the standard error.",
    explanation: "The test statistic formula is t = (x̄ − μ) / (s / √n). Here, x̄ = 15.6, μ = 16, s = 0.8, and n = 14."
  },
  {
    question: `<p>A job placement company wants to test if their new trainees type less than 55 words per minute (wpm) on average. A sample of 30 trainees typed an average of 53.2 wpm with a standard deviation of 4.5. The resulting p-value was 0.183. Which of the following is a correct interpretation of the p-value?</p>`,
    choices: [
      "The probability is 0.183 that the mean typing speed is 55 wpm or more for the trainees.",
      "The probability is 0.183 that the mean typing speed is 55 wpm or less for the trainees.",
      "The probability is 0.183 that the mean typing speed is 53.2 wpm or less for the trainees.",
      "If the mean typing speed of the trainees is 55 wpm, the probability of selecting a sample of 30 workers with mean 53.2 wpm or less is 0.183."
    ],
    correctAnswer: 3,
    hint: "The p-value is conditional on the null hypothesis being true.",
    explanation: "If the null hypothesis is true and the mean is 55, the p-value is the probability of getting a sample mean as low as or lower than 53.2."
  },
  {
    question: `<p>A recent report indicated that families in a certain country typically spend about $175 per week on groceries. To investigate whether families in a certain city typically spend more than $175 per week, an economist selected a random sample of 500 families in the city and found the sample mean to be $176.24. With all conditions for inference met, a hypothesis test resulted in a p-value of 0.0021.</p><p>At the significance level of α = 0.05, which of the following is a correct conclusion?</p>`,
    choices: [
      "The p-value is less than 0.05, and the null hypothesis is rejected. There is convincing statistical evidence that the mean is greater than $175.",
      "The p-value is less than 0.05, and the null hypothesis is not rejected. There is convincing statistical evidence that the mean is greater than $175.",
      "The p-value is less than 0.05, and the null hypothesis is not rejected. There is not convincing statistical evidence that the mean is greater than $175.",
      "The p-value is greater than 0.05, and the null hypothesis is rejected. There is convincing statistical evidence that the mean is greater than $175."
    ],
    correctAnswer: 0,
    hint: "Compare the p-value to the significance level.",
    explanation: "The p-value of 0.0021 is less than 0.05, so we reject the null hypothesis. This provides convincing evidence that the mean is greater than $175."
  },
  {
    question: `<p>A principal in a different city claims that students at their school have a longer commute than the city average of 30 minutes. A sample of 35 students had a mean commute time of 31.4 minutes. At the 0.05 significance level, the p-value was 0.381.</p><p>Which of the following is an appropriate conclusion?</p>`,
    choices: [
      "The director has convincing statistical evidence to conclude that the population mean commute time is greater than 30 minutes.",
      "The director has convincing statistical evidence to conclude that the population mean commute time is less than 30 minutes.",
      "The director has convincing statistical evidence to conclude that the population mean commute time is 31.4 minutes.",
      "The director does not have convincing statistical evidence to conclude that the population mean commute time is greater than 30 minutes."
    ],
    correctAnswer: 3,
    hint: "Is the p-value greater than the significance level?",
    explanation: "Since 0.381 > 0.05, the null hypothesis is not rejected. There is not convincing evidence the mean commute time is greater than 30 minutes."
  },
  {
    question: `<p>A researcher is investigating whether a new vitamin supplement affects the height of tomato plants. As part of an experiment, 20 plants will be randomly assigned the new supplement and 20 will receive no supplement. The mean height for each group will be recorded, and the difference in sample means will be calculated.</p><p>Which of the following is the appropriate inference procedure for analyzing the results of the experiment?</p>`,
    choices: [
      "A matched-pairs t-interval for a mean difference",
      "A two-sample t-interval for a difference between sample means",
      "A two-sample t-interval for a difference between population means",
      "A one-sample t-interval for a sample mean"
    ],
    correctAnswer: 2,
    hint: "Are the samples independent or paired?",
    explanation: "The plants are randomly assigned into two independent groups, so the correct procedure is a two-sample t-interval for a difference in population means."
  },
  {
    question: `<p>A consumer agency is interested in examining whether there is a difference in two common sealant products used to waterproof residential backyard decks. With cooperation of several builders in the area, they randomly assign 38 newly constructed decks to be treated with Very Clear deck sealant and another 37 newly constructed decks to be treated with Sure Seal deck sealant. After one year of being exposed to similar weather conditions, the decks are rated on a scale of 1 to 100. The mean rating for the decks treated with Very Clear is 89.2 with a standard deviation of 3.1. The mean rating for the decks treated with Sure Seal is 92.4 with a standard deviation of 3.8.</p><p>Which of the following represents the 90 percent confidence interval to estimate the difference (Very Clear minus Sure Seal) in mean ratings for the two deck sealants?</p>`,
    choices: [
      "(89.2 − 92.4) ± 1.960√(3.1²/38 + 3.8²/37)",
      "(89.2 − 92.4) ± 1.688√(3.1²/38 + 3.8²/37)",
      "(89.2 − 92.4) ± 1.645√(3.1²/38 + 3.8²/37)",
      "(89.2 − 92.4) ± 1.688√(3.1/38 + 3.8/37)"
    ],
    correctAnswer: 1,
    hint: "Use the correct critical value for 90% and the correct standard error.",
    explanation: "This is the correct formula, using t* = 1.688 and the standard error √(s₁²/n₁ + s₂²/n₂)."
  },
  {
    question: `<p>A researcher is investigating whether a difference exists in the mean weight of green-striped watermelons grown on two different farms: one that uses organic methods and one that uses nonorganic methods. The mean and standard deviation of the weights in a random sample of 43 watermelons from the organic farm were 18 pounds and 2 pounds, respectively. The mean and standard deviation of the weights in a random sample of 40 watermelons from the nonorganic farm were 20 pounds and 1.7 pounds, respectively.</p><p>Which of the following represents the standard error of the difference in the mean weights of watermelons from the two farms?</p>`,
    choices: [
      "2 + 1.7",
      "√(2/43 + 1.7/40)",
      "2/√43 + 1.7/√40",
      "√(2²/43 + 1.7²/40)"
    ],
    correctAnswer: 3,
    hint: "Standard error of difference: √(s₁²/n₁ + s₂²/n₂)",
    explanation: "The standard error is the square root of the sum of two variances each divided by their respective sample sizes: √(s₁²/n₁ + s₂²/n₂)."
  },
    {
  question: `<p>A botanist tested two species of plants to investigate the difference in average heights (in centimeters) after 30 days of growth. The botanist measured the height of each plant, calculated the difference in mean heights between the two groups, and constructed the 95 percent confidence interval (15.2 cm, 19.8 cm).</p>
<p>Assuming all conditions for inference were met, which of the following is a correct interpretation of the 95 percent confidence level?</p>`,
  choices: [
    "In repeated samples of the same size, approximately 95 percent of the samples will yield the interval 15.2 cm to 19.8 cm.",
    "In repeated samples of the same size, approximately 95 percent of the sample means will fall between 15.2 cm and 19.8 cm.",
    "In repeated samples of the same size, approximately 95 percent of the intervals constructed from the samples will extend from 15.2 cm to 19.8 cm.",
    "In repeated samples of the same size, approximately 95 percent of the intervals constructed from the samples will capture the population difference in means."
  ],
  correctAnswer: 3,
  hint: "Confidence level refers to intervals capturing the true parameter.",
  explanation: "The confidence level of 95 percent refers to the percentage of intervals that will capture the population difference in means if the process is repeated over and over again with samples of the same size."
},
    {
  question: `<p>A researcher selected 100 different coffee shops at random from each of two large cities. The mean seating capacity for the 100 coffee shops was calculated for each city, and the difference in the sample mean capacities was calculated. The researcher used the sample results to construct a 95 percent confidence interval for the difference in population mean seating capacities between the two cities.</p>
<p>Suppose the researcher used a sample size of 50 instead of 100 for each city. When all other things remain the same, what effect would the decrease in sample size have on the interval?</p>`,
  choices: [
    "The width of the confidence interval would decrease.",
    "The width of the confidence interval would increase.",
    "The width of the confidence interval would remain the same.",
    "The level of confidence would increase."
  ],
  correctAnswer: 1,
  hint: "What happens to margin of error when the sample size gets smaller?",
  explanation: "A decrease in the sample sizes would increase the margin of error, resulting in a wider confidence interval."
},
    {
  question: `<p>Two 95 percent confidence intervals will be constructed to estimate the difference in means of two populations, R and J. One confidence interval, I<sub>400</sub>, will be constructed using samples of size 400 from each of R and J, and the other confidence interval, I<sub>100</sub>, will be constructed using samples of size 100 from each of R and J.</p>
<p>When all other things remain the same, which of the following describes the relationship between the two confidence intervals?</p>`,
  choices: [
    "The width of I<sub>400</sub> will be 4 times the width of I<sub>100</sub>.",
    "The width of I<sub>400</sub> will be 2 times the width of I<sub>100</sub>.",
    "The width of I<sub>400</sub> will be equal to the width of I<sub>100</sub>.",
    "The width of I<sub>400</sub> will be 1/2 times the width of I<sub>100</sub>."
  ],
  correctAnswer: 3,
  hint: "How does sample size affect the width of a confidence interval?",
  explanation: "Because the sample sizes are larger when finding I<sub>400</sub>, the margin of error is smaller, making I<sub>400</sub> half as wide as I<sub>100</sub>."
},
    {
  question: `<p>Two delivery companies, Company X and Company Y, provide service for a city. A random sample of 45 deliveries made by Company X and a random sample of 45 deliveries made by Company Y were selected, and the number of minutes for each delivery was recorded. The difference between the sample means for the two companies (X - Y) was used to construct the 95 percent confidence interval (4.2, 7.6).</p>
<p>Which of the following is a correct interpretation of the interval?</p>`,
  choices: [
    "We are 95 percent confident that the difference in sample means for delivery times between the two companies is between 4.2 minutes and 7.6 minutes.",
    "We are 95 percent confident that the difference in population means for delivery times between the two companies is between 4.2 minutes and 7.6 minutes.",
    "The probability is 0.95 that the difference in sample means for delivery times between the two companies is between 4.2 minutes and 7.6 minutes.",
    "The probability is 0.95 that the difference in population means for delivery times between the two companies is between 4.2 minutes and 7.6 minutes."
  ],
  correctAnswer: 1,
  hint: "Confidence intervals estimate population parameters, not sample statistics.",
  explanation: "The 95 percent refers to the level of confidence for capturing the difference in population means for delivery times between the two companies in the interval."
},
{
  question: `<p>Lisa believes that electric vehicles (EVs) have an average range of 300 miles more than gasoline vehicles. She selects random samples from each type. The EV mean range is 400 miles, and the gasoline vehicle mean range is 110 miles. A 95 percent confidence interval to estimate the difference in population means, in miles, is (270, 310). Which of the following statements is supported by the interval?</p>`,
  choices: [
    "The probability that Lisa is correct is 0.05 because 300 is not contained in the interval.",
    "The probability that Lisa is correct is 0.95 because 300 is not contained in the interval.",
    "Lisa is likely to be correct because the difference in the sample means (400 - 110 = 290) is contained in the interval.",
    "Lisa is likely to be incorrect because 300 is not contained in the interval."
  ],
  correctAnswer: 2,
  hint: "Is 300 inside the interval?",
  explanation: "Because 300 is contained in the interval (270 to 310), 300 is a plausible value for the difference in population means. Lisa is likely to be correct."
},
    {
  question: `<p>Hannah claims that people who live in southern states spend 9 hours more per week outside than do people in northern states. She selects a random sample from each group. The mean number of hours per week that people in southern states spent outside is 18.6, and the mean number of hours per week that people in northern states spent outside is 14.4. A 99 percent confidence interval to estimate the difference in population means (southern minus northern) is (0.4, 8.0).</p>
<p>Which of the following statements about Hannah’s claim is supported by the interval?</p>`,
  choices: [
    "Hannah is likely to be incorrect because the difference in the sample means was 18.6 - 14.4 = 4.2 hours.",
    "Hannah is likely to be incorrect because 9 is not contained in the interval.",
    "The probability that Hannah is correct is 0.99 because 9 is not contained in the interval.",
    "The probability that Hannah is correct is 0.01 because 9 is not contained in the interval."
  ],
  correctAnswer: 1,
  hint: "Is 9 inside the interval?",
  explanation: "Because 9 is not contained in the interval, 9 is not a plausible value for the difference in population means. Hannah is likely to be incorrect."
},
{
  question: `<p>A study will be conducted to investigate whether there is a difference in the mean number of books borrowed between two public libraries. Random samples of library members will be selected from each library, and the mean number of books borrowed will be calculated for each sample.</p>
<p>Which of the following is the appropriate test for the study?</p>`,
  choices: [
    "A one-sample z-test for a population proportion",
    "A one-sample t-test for a population mean",
    "A two-sample t-test for a difference between population means",
    "A two-sample z-test for a difference between population proportions"
  ],
  correctAnswer: 2,
  hint: "Are there two groups and means involved?",
  explanation: "Two random samples are selected, and the difference in the sample means will be calculated. The appropriate test is the two-sample t-test for a difference in population means."
},
   {
  question: `<p>An experiment was conducted to investigate whether there is a difference in mean bag strengths for two different brands of paper sandwich bags. A random sample of 50 bags from each of Brand X and Brand Y was selected. Each bag was held from its rim, and one-ounce weights were dropped into the bag one at a time from the same height until the bag ripped. The number of ounces the bag held before ripping was recorded, and the mean number of ounces for each brand was calculated.</p>
<p>Which of the following is the appropriate test for the study?</p>`,
  choices: [
    "A matched-pairs t-test for a mean difference",
    "A two-sample t-test for a difference between population means",
    "A two-sample z-test for a difference between population proportions",
    "A two-sample t-test for a difference between sample means"
  ],
  correctAnswer: 1,
  hint: "Is the question about difference in means between two independent groups?",
  explanation: "The difference in the means between the two brands of bags is the question of interest. The appropriate test is the two-sample t-test for a difference in means."
},
    {
  question: `<p>A recent newspaper article claimed that more people read Magazine A than read Magazine B. To test the claim, a study was conducted by a publishing representative in which newsstand operators were selected at random and asked how many of each magazine were sold that day. The representative will conduct a hypothesis test to test whether the mean number of magazines of type A the operators sell, &mu;<sub>A</sub>, is greater than the mean number of magazines of type B the operators sell, &mu;<sub>B</sub>.</p>
<p>What are the correct null and alternative hypotheses for the test?</p>`,
  choices: [
    "H<sub>0</sub>: &mu;<sub>A</sub> - &mu;<sub>B</sub> = 0; H<sub>a</sub>: &mu;<sub>A</sub> - &mu;<sub>B</sub> &gt; 0",
    "H<sub>0</sub>: &mu;<sub>A</sub> - &mu;<sub>B</sub> &lt; 0; H<sub>a</sub>: &mu;<sub>A</sub> - &mu;<sub>B</sub> &gt; 0",
    "H<sub>0</sub>: &mu;<sub>A</sub> - &mu;<sub>B</sub> = 0; H<sub>a</sub>: &mu;<sub>A</sub> - &mu;<sub>B</sub> &ne; 0",
    "H<sub>0</sub>: &xbar;<sub>A</sub> - &xbar;<sub>B</sub> = 0; H<sub>a</sub>: &xbar;<sub>A</sub> - &xbar;<sub>B</sub> &gt; 0"
  ],
  correctAnswer: 0,
  hint: "What are the standard null and alternative hypothesis setups?",
  explanation: "The claim that &mu;<sub>A</sub> is greater than &mu;<sub>B</sub> is the alternative hypothesis. The null hypothesis states no difference."
},
    {
  question: `<p>A two-sample t-test for a difference in means was conducted to investigate whether the average number of minutes spent studying per week by students at College X was longer than that for students at College Y. With all conditions for inference met, the test produced a test statistic of t = 2.42 and a p-value of 0.011.</p>
<p>Based on the p-value and a significance level of &alpha; = 0.02, which of the following is a correct conclusion?</p>`,
  choices: [
    "There is convincing statistical evidence that the average study times at the two colleges are the same.",
    "There is convincing statistical evidence that the average study time at College X is longer than the average study time at College Y.",
    "There is convincing statistical evidence that the average study times at the two colleges are different.",
    "There is not convincing statistical evidence that the average study time at College X is longer than the average study time at College Y."
  ],
  correctAnswer: 1,
  hint: "Compare p-value and significance level.",
  explanation: "The p-value (0.011) is less than the value of &alpha; (0.02), so there is convincing statistical evidence to support the alternative hypothesis."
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