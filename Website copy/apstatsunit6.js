const questions = [
    {
    question: `<p>Researchers studying bird populations want to estimate the proportion of birds in a sanctuary that have wingspans longer than 35 centimeters. They will select a random sample of birds to measure.</p><p>Which of the following is the most appropriate method to use for such an estimate?</p>`,
    choices: [
      "A one-sample z-interval for a population proportion",
      "A one-sample z-interval for a sample proportion",
      "A two-sample z-interval for a population proportion",
      "A two-sample z-interval for a difference between population proportions"
    ],
    correctAnswer: 0,
    hint: "What method is used when estimating a population proportion based on a single random sample?",
    explanation: "A z-interval is used to estimate a population proportion for a categorical variable. In this case, the population proportion is the proportion of all birds in the sanctuary that have wingspans longer than 35 centimeters."
  },
  {
    question: `<p>A random sample of 400 workers from a factory was selected, and 248 of them said they are satisfied with the factory's safety protocols. What is the standard error of the sample proportion p̂ ?</p>`,
    choices: [
      "√(0.62×0.38/400)",
      "√(0.62×0.38/248)",
      "√(248×152/400)",
      "(0.248)(0.152)/√400"
    ],
    correctAnswer: 0,
    hint: "Use the formula √(p̂(1 - p̂)/n) where p̂ = 248/400 = 0.62",
    explanation: "The sample proportion is 248/400 = 0.62, and the standard error is given by √(p̂(1 - p̂)/n) = √((0.62)(0.38)/400)."
  },
  {
    question: `<p>Marcus is estimating the proportion of residents in his city who, in the past month, went to the gym at least once. From a random sample of 60 people, he found that 36 residents went to the gym at least once. Assuming all conditions for inference are met, which of the following defines a 90 percent confidence interval for the proportion of all city residents who went to the gym last month?</p>`,
    choices: [
      "0.60 ± 1.645√((0.60)(0.40)/60)",
      "0.60 ± 1.96√((0.60)(0.40)/60)",
      "36 ± 1.645√((36)(24)/60)",
      "0.60 ± 1.282√((0.60)(0.40)/60)"
    ],
    correctAnswer: 0,
    hint: "Use p̂ ± z*√(p̂(1 - p̂)/n) for a confidence interval with z* = 1.645 for 90% confidence.",
    explanation: "The sample proportion is 36/60 = 0.60, and the z-critical value for 90 percent confidence is 1.645. The interval is given as 0.60 ± 1.645√((0.60)(0.40)/60)."
  },
  {
    question: `<p>A town council wants to estimate the proportion of residents who are in favor of a proposal to upgrade the computers in the town library. A random sample of 100 residents was selected, and 97 of those selected indicated that they were in favor of the proposal. Is it appropriate to assume that the sampling distribution of the sample proportion is approximately normal?</p>`,
    choices: [
      "No, because the sample is not large enough to satisfy the normality conditions.",
      "No, because the size of the population is not known.",
      "Yes, because the sample was selected at random.",
      "Yes, because sampling distributions of proportions are modeled with a normal model."
    ],
    correctAnswer: 0,
    hint: "Check if np and n(1-p) are both ≥ 10.",
    explanation: "The number of successes (97) is ≥ 10, but the number of failures (3) is < 10, so the conditions for normality are not met."
  },
    {
    question: `<p>A marketing analyst wants to estimate the proportion of people in a city who prefer the new menu at a popular restaurant. The analyst surveyed 100 customers at one specific restaurant location, and 82 of them said they liked the new menu. Have the conditions for creating a confidence interval for the population proportion been met?</p>`,
    choices: [
      "Yes, because the sample was selected at random.",
      "Yes, because sampling distributions of population proportions are modeled with a normal model.",
      "Yes, because the sample is large enough to satisfy the normality conditions.",
      "No, because the sample may not be representative of all people in the city."
    ],
    correctAnswer: 3,
    hint: "A good sample must be representative of the entire population.",
    explanation: "To get a representative sample, the analyst should survey a random sample from all people in the city, not just customers at a single restaurant."
  },
  {
    question: `<p>Layla and Alex are working on a statistics project to estimate the proportion of students at their school who have a streaming subscription. Layla selects a random sample of 81 students, and Alex selects a separate random sample of 64 students. They both construct a 90 percent confidence interval from their estimates. Consider the situation in which the sample proportion from Layla’s sample is equal to the sample proportion from Alex’s sample. Which of the following statements correctly describes their intervals?</p>`,
    choices: [
      "Alex’s interval will have a greater degree of confidence than Layla’s interval will.",
      "Layla’s interval will have a greater degree of confidence than Alex’s interval will.",
      "The width of Layla’s interval will be the same as the width of Alex’s interval.",
      "The width of Layla’s interval will be narrower than the width of Alex’s interval."
    ],
    correctAnswer: 3,
    hint: "Larger sample sizes yield more precise (narrower) confidence intervals.",
    explanation: "The width of a confidence interval decreases as the sample size increases. Layla's sample size is larger, so her confidence interval is narrower."
  },
  {
    question: `<p>Suppose a 90 percent confidence interval to estimate a population proportion was calculated from a sample proportion of 18 percent and a margin of error of 4 percent. What is the width of the confidence interval?</p>`,
    choices: [
      "2 percent",
      "4 percent",
      "8 percent",
      "16 percent"
    ],
    correctAnswer: 2,
    hint: "The width of a confidence interval is twice the margin of error.",
    explanation: "The width of a confidence interval is 2 × margin of error. Here, 2 × 4% = 8%."
  },
  {
    question: `<p>Suppose a researcher wants to use a confidence interval to estimate an unknown population proportion p. Which of the following is <strong>not</strong> a correct statement?</p>`,
    choices: [
      "The endpoints of the interval can vary with each new sample.",
      "The probability that p is in the interval is equal to the level of confidence for the interval.",
      "Whether the interval captures p is not known with certainty.",
      "The population proportion p is fixed, but the sample proportion p̂ can vary from sample to sample."
    ],
    correctAnswer: 1,
    hint: "Confidence level is not a probability that p is in the interval.",
    explanation: "This is not a correct statement. The confidence level is a statement about how confident we are that the interval contains the parameter. The value p is fixed — it either is or isn't in the interval."
  },
  {
    question: `<p>A random sample of 75 residents of a city were asked whether they support an initiative to increase funding for local parks. The 95 percent confidence interval to estimate the proportion of all city residents who support the initiative was calculated to be (0.411, 0.589).</p><p>Which of the following is a correct interpretation of the interval?</p>`,
    choices: [
      "There is a 0.95 probability that the proportion of all residents who support the initiative will be between 0.411 and 0.589.",
      "The probability that 95 percent of the residents support the initiative is between 0.411 and 0.589.",
      "We are 95 percent confident that any sample of 75 residents will produce a sample proportion between 0.411 and 0.589.",
      "We are 95 percent confident that the proportion of all residents in the city who support the initiative is between 0.411 and 0.589."
    ],
    correctAnswer: 3,
    hint: "Confidence intervals are about estimating population parameters, not individual sample statistics.",
    explanation: "The interval is a statement about our confidence that we captured the population proportion, which is the proportion of all residents in the city who support the initiative."
  },
  {
    question: `<p>A recent report stated that 75 percent of adults in a city rely on digital platforms for their daily news. A researcher believes the percentage is actually greater than 75 percent. The researcher will randomly sample adults from the city. Which of the following is the most appropriate method for testing the researcher's claim?</p>`,
    choices: [
      "A one-sample z-test for a difference in population proportions",
      "A one-sample z-test for a sample proportion",
      "A one-sample z-test for a population proportion",
      "A two-sample z-test for a difference in population proportions"
    ],
    correctAnswer: 2,
    hint: "What method is used to test if a single population proportion is greater than a known value?",
    explanation: "A one-sample z-test for a population proportion is appropriate to investigate whether the proportion is greater than 0.75."
  },
  {
    question: `<p>A workplace manager believes that more than half of employees would prefer to switch to a 4-day workweek. Which of the following are the appropriate hypotheses to test this belief?</p>`,
    choices: [
      "H₀: p̂ = 0.5, Hₐ: p̂ ≠ 0.5",
      "H₀: p̂ = 0.5, Hₐ: p̂ > 0.5",
      "H₀: p̂ = 0.5, Hₐ: p̂ < 0.5",
      "H₀: p = 0.5, Hₐ: p < 0.5"
    ],
    correctAnswer: 1,
    hint: "The manager is testing whether more than half (p > 0.5) of employees agree.",
    explanation: "The null hypothesis is that the proportion is equal to 0.5. The alternative hypothesis is that the proportion is greater than 0.5, which is what the manager believes."
  },
  {
    question: `<p>A clothing company is concerned because 12 percent of items made with a previous design were returned by customers. A new fabric was introduced to reduce returns. After a few months, a random sample of 100 items is selected and inspected. Of the 100 items, 6 were returned. What are the appropriate hypotheses to investigate whether the new fabric reduces the return rate?</p>`,
    choices: [
      "H₀: p = 0.12, Hₐ: p < 0.12",
      "H₀: p = 0.12, Hₐ: p > 0.12",
      "H₀: p = 0.06, Hₐ: p < 0.06",
      "H₀: p̂ = 0.06, Hₐ: p̂ > 0.06"
    ],
    correctAnswer: 0,
    hint: "A reduction means the new value is less than the old value.",
    explanation: "The null hypothesis is that the return rate is still 0.12. The alternative hypothesis is that the new rate is less than 0.12."
  },
  {
    question: `<p>A research group claims that 92 percent of students regularly use an educational mobile app. A polling organization selects a random sample of 100 students and finds that 96 of them report using the app. Why is it not appropriate to use a one-sample z-test for a proportion?</p>`,
    choices: [
      "The random sample condition is not met.",
      "The sample is more than 10% of the population.",
      "The observed number of students not using the app is less than 10.",
      "The expected number of students not using the app is less than 10."
    ],
    correctAnswer: 3,
    hint: "Check if n(1 - p₀) ≥ 10 using the assumed population proportion.",
    explanation: "n(1 - p₀) = 100 × (1 - 0.92) = 8, which is less than 10. So the normality condition is not satisfied."
  },
  {
    question: `<p>Maya is testing the fat content accuracy of yogurt cups at a factory. A label claims 80 percent have the correct fat content. Maya tests 120 cups and finds 85 percent meet the claim. The p-value is 0.273. Which statement best explains the p-value?</p>`,
    choices: [
      "If the population proportion is 0.84, the probability of observing a sample proportion of 0.80 is 0.273.",
      "If the population proportion is 0.84, the probability of observing a sample proportion of at least 0.04 less than 0.84 is 0.273.",
      "If the population proportion is 0.80, the probability of observing a sample proportion within 0.04 of 0.80 is 0.273.",
      "If the population proportion is 0.80, the probability of observing a sample proportion at least 0.04 greater than 0.80 is 0.273."
    ],
    correctAnswer: 3,
    hint: "Two-sided tests look for differences greater or less than the hypothesized value.",
    explanation: "If the null hypothesis is true and the population mean is 0.80, the p-value of 0.273 is the probability of observing a sample proportion at least 0.04 above or below 0.80."
  },
  {
    question: `<p>A team of researchers is studying the accuracy of weather forecasting apps. The apps claim to be accurate 95 percent of the time. An investigator believes the accuracy is actually lower. A random sample yields a 93.6% accuracy rate, and the p-value is 0.0322. What does this p-value mean?</p>`,
    choices: [
      "Of all possible samples of the same size, 3.22% will result in a success rate of 93.6% or less.",
      "Of all possible samples of the same size, 3.22% will result in a success rate of 93.6% or more.",
      "Of all possible samples of the same size, 3.22% will result in a success rate of 95% or less.",
      "Of all possible samples of the same size, 3.22% will result in a success rate of 95% or more."
    ],
    correctAnswer: 0,
    hint: "A p-value tells you the chance of getting a result at least as extreme under the null hypothesis.",
    explanation: "The p-value represents the probability of obtaining a proportion as extreme or more extreme than 93.6% if the true proportion is 95%."
  },
  {
    question: `<p>A local newspaper wants to test whether less than 40% of community members attend the city’s monthly book swap event. They survey a sample and conduct a hypothesis test with H₀: p = 0.40 and Hₐ: p < 0.40. The test yields a p-value of 0.033. Which of the following is an appropriate conclusion?</p>`,
    choices: [
      "At α = 0.01, reject H₀. There is convincing evidence fewer than 40% attend.",
      "At α = 0.01, reject H₀. There is not convincing evidence fewer than 40% attend.",
      "At α = 0.01, do not reject H₀. There is convincing evidence fewer than 40% attend.",
      "At α = 0.05, reject H₀. There is convincing evidence fewer than 40% attend."
    ],
    correctAnswer: 3,
    hint: "Compare the p-value to the significance level α to determine whether to reject H₀.",
    explanation: "The p-value of 0.033 is less than α = 0.05, so we reject the null hypothesis and conclude that fewer than 40% attend the event."
  },
    {
    question: `<p>A one-sample z-test for a population proportion p will be conducted. Which of the following conditions checks that the sampling distribution of the sample proportion is approximately normal?</p>
      <ol type="I">
        <li>The sample is selected at random.</li>
        <li>np₀ ≥ 10 and n(1 - p₀) ≥ 10 for sample size n.</li>
        <li>The sample size is less than or equal to 10 percent of the population size.</li>
      </ol>`,
    choices: [
      "I only",
      "II only",
      "III only",
      "I and II only"
    ],
    correctAnswer: 1,
    hint: "Normality is about the number of expected successes and failures.",
    explanation: "To support an assumption of normality, the sample size needs to be sufficiently large (where the number of successes and failures are both at least 10)."
  },
  {
    question: `<p>A state biologist is investigating whether the proportion of frogs in a certain area that are bullfrogs has increased in the past ten years. The proportion ten years ago was estimated to be 0.20. From a recent random sample of 150 frogs in the area, 36 are bullfrogs. The biologist will conduct a test of H₀: p = 0.20 versus Hₐ: p > 0.20. Which of the following is the test statistic for the appropriate test?</p>`,
    choices: [
      "z = (0.20 - 0.24) / √((0.20)(0.76)/150)",
      "z = (0.20 - 0.24) / √((0.20)(0.80)/150)",
      "z = (0.24 - 0.20) / √((0.24)(0.76)/150)",
      "z = (0.24 - 0.20) / √((0.20)(0.80)/150)"
    ],
    correctAnswer: 3,
    hint: "Use z = (p̂ - p₀) / √(p₀(1 - p₀)/n)",
    explanation: "The sample proportion is 36/150 = 0.24, and the population proportion is 0.20. The correct test statistic is z = (0.24 - 0.20) / √((0.20)(0.80)/150)."
  },
  {
    question: `<p>Molly works for a meat producer, and she needs to determine whether containers of ground beef have the correct fat content. She obtains a random sample of 120 containers and finds that 84 percent have the correct fat content. Molly then conducts a hypothesis test of H₀: p = 0.80 versus Hₐ: p ≠ 0.80 and calculates a test statistic of 1.10 with a p-value of 0.273. Which of the following best represents the meaning of the p-value?</p>`,
    choices: [
      "If the population proportion is 0.84, the probability of observing a sample proportion of 0.80 is 0.273.",
      "If the population proportion is 0.84, the probability of observing a sample proportion of at least 0.04 less than 0.84 is 0.273.",
      "If the population proportion is 0.80, the probability of observing a sample proportion within 0.04 of 0.80 is 0.273.",
      "If the population proportion is 0.80, the probability of observing a sample proportion at least 0.04 greater than 0.80 is 0.273."
    ],
    correctAnswer: 3,
    hint: "A two-tailed p-value reflects the likelihood of extreme differences from the mean.",
    explanation: "If the null hypothesis is true and the population mean is 0.80, the probability is 0.273 of obtaining a sample proportion that is at least 0.04 greater than or 0.04 less than 0.80."
  },
  {
    question: `<p>A major credit card company is interested in the proportion of individuals who use a competitor’s credit card. Their null hypothesis is H₀: p = 0.65, and based on a sample they find a sample proportion of 0.70 and a p-value of 0.053. Is there convincing statistical evidence at the 0.05 level of significance that the true proportion of individuals who use the competitor’s card is actually greater than 0.65?</p>`,
    choices: [
      "Yes, because the sample proportion 0.70 is greater than the hypothesized proportion 0.65.",
      "Yes, because the p-value 0.053 is greater than the significance level 0.05.",
      "No, because the sample proportion 0.70 is greater than the hypothesized proportion 0.65.",
      "No, since the sample proportion 0.70 is exactly 0.05 away from the hypothesized proportion 0.65.",
      "No, because the p-value 0.053 is greater than the significance level 0.05."
    ],
    correctAnswer: 4,
    hint: "Compare the p-value to alpha = 0.05 to determine statistical significance.",
    explanation: "Since the p-value is greater than alpha, which is 0.05, we fail to reject H₀ and conclude there is not convincing statistical evidence that the proportion is actually greater than 0.65."
  },
    {
  question: `<p>In a recent clinical trial, a pharmaceutical company tests whether more than 90 percent of its new medication capsules meet the weight specification. The null hypothesis states that exactly 90 percent meet the specification. What describes a Type I error in this situation?</p>`,
  choices: [
    "The test does not provide convincing evidence that the proportion is greater than 90%, but the actual proportion is greater than 90%.",
    "The test does not provide convincing evidence that the proportion is greater than 90%, but the actual proportion is equal to 90%.",
    "The test provides convincing evidence that the proportion is greater than 90%, but the actual proportion is equal to 90%.",
    "The test provides convincing evidence that the proportion is greater than 90%, but the actual proportion is greater than 90%."
  ],
  correctAnswer: 2,
  hint: "A Type I error happens when the null is true but we reject it.",
  explanation: "Choice C is correct. A Type I error occurs if a true null hypothesis is rejected. In this case, the actual proportion is 90%, but the test incorrectly concludes it is greater."
},
{
  question: `<p>At a manufacturing company, a new assembly line is tested to reduce the percentage of defective items. The null hypothesis is that the percentage is at least 2%. The alternative is that it is less than 2%. What describes a Type II error?</p>`,
  choices: [
    "The test does not provide convincing evidence that the percent is less than 2%, but the actual percent is 3%.",
    "The test does not provide convincing evidence that the percent is less than 2%, but the actual percent is 2%.",
    "The test does not provide convincing evidence that the percent is less than 2%, but the actual percent is 1%.",
    "The test provides convincing evidence that the percent is less than 2%, but the actual percent is 2%."
  ],
  correctAnswer: 2,
  hint: "Type II error means failing to reject a false null hypothesis.",
  explanation: "Choice C is correct. A Type II error occurs if a false null hypothesis is not rejected. The actual defective rate is 1%, but the test fails to detect the improvement."
},
{
  question: `<p>Which of the following is defined by the significance level of a hypothesis test?</p>`,
  choices: [
    "The standard error",
    "The power of the test",
    "The probability of Type II error",
    "The probability of Type I error"
  ],
  correctAnswer: 3,
  hint: "It relates to how often we wrongly reject a true null hypothesis.",
  explanation: "Choice D is correct. The probability of making a Type I error is given by the significance level (α)."
},
{
  question: `<p>A hypothesis test has a significance level of α = 0.05. If the probability of a Type II error is 0.12, what is the power of the test?</p>`,
  choices: [
    "0.95",
    "0.88",
    "0.12",
    "0.05"
  ],
  correctAnswer: 1,
  hint: "Power = 1 − probability of Type II error.",
  explanation: "Choice B is correct. Power is 1 − 0.12 = 0.88, representing the test’s ability to detect a true effect."
},
{
  question: `<p>If all other factors are held constant, which of the following results in an increase in the probability of a Type II error?</p>`,
  choices: [
    "The true parameter is farther from the value of the null hypothesis.",
    "The sample size is increased.",
    "The significance level is decreased.",
    "The standard error is decreased."
  ],
  correctAnswer: 2,
  hint: "Decreasing α makes you less likely to reject H₀ — increasing Type II error.",
  explanation: "Choice C is correct. Lowering the significance level reduces the chance of a Type I error but increases the risk of a Type II error."
},
    {
  question: `<p>If all other factors are held constant, which of the following results in a decrease in the probability of a Type II error?</p>`,
  choices: [
    "The true parameter is closer to the value of the null hypothesis.",
    "The sample size is decreased.",
    "The significance level is decreased.",
    "The standard error is decreased."
  ],
  correctAnswer: 3,
  hint: "Smaller variability makes it easier to detect differences.",
  explanation: "Choice D is correct. A smaller standard error reduces the variability of the sampling distribution, decreasing the probability of a Type II error."
},
{
  question: `<p>A new vaccine is being tested for effectiveness. The null hypothesis is that the vaccine has no effect. The researchers believe the more serious mistake would be if the vaccine is effective but the test does not detect it. What should the researchers do to avoid this error?</p>`,
  choices: [
    "Increase the significance level to increase the probability of Type I error.",
    "Increase the significance level to decrease the probability of Type I error.",
    "Decrease the significance level to increase the probability of Type I error.",
    "Decrease the significance level to decrease the probability of Type I error."
  ],
  correctAnswer: 0,
  hint: "They want to reduce the risk of Type II error, even if it increases Type I error.",
  explanation: "Choice A is correct. To avoid a Type II error (failing to detect effectiveness), researchers can raise α, which increases the likelihood of detecting an effect (at the cost of more Type I error)."
},
{
  question: `<p>Researchers are testing a new pollution detector. The null hypothesis is that it does not detect pollution accurately. The researchers believe the more dangerous mistake would be if the test falsely concludes the detector works. What should they do to avoid that?</p>`,
  choices: [
    "Increase the significance level to increase the probability of Type I error.",
    "Increase the significance level to decrease the probability of Type I error.",
    "Decrease the significance level to increase the probability of Type I error.",
    "Decrease the significance level to decrease the probability of Type I error."
  ],
  correctAnswer: 3,
  hint: "They want to reduce the risk of mistakenly thinking the tool works.",
  explanation: "Choice D is correct. To avoid concluding the tool is effective when it isn’t (Type I error), the researchers should lower α."
},
{
  question: `<p>Which of the following indicates that the use of a two-sample z-interval for a difference in population proportions is appropriate?</p>
<p>I. Two populations of interest exist.</p>
<p>II. The variable of interest is categorical.</p>
<p>III. The intent is to estimate a difference in sample proportions.</p>`,
  choices: [
    "I only",
    "II only",
    "III only",
    "I and II only"
  ],
  correctAnswer: 3,
  hint: "It must involve two populations and a categorical variable.",
  explanation: "Choice D is correct. A two-sample z-interval compares two population proportions for a categorical variable. III is incorrect since sample proportions are not estimated, they are observed."
},
{
  question: `<p>A sample of 100 customers at Coffee Shop A found that 40 said they would return. At Coffee Shop B, 60 of 100 customers said they would return. What is the 95% confidence interval for the difference in proportions (Shop A − Shop B)?</p>`,
  choices: [
    "(-0.41, -0.19)",
    "(-0.35, -0.05)",
    "(-0.25, -0.01)",
    "(-0.28, 0.08)"
  ],
  correctAnswer: 2,
  hint: "Use p₁ − p₂ ± 1.96 × √[p₁(1-p₁)/n₁ + p₂(1-p₂)/n₂].",
  explanation: "Choice C is correct. The sample proportions are 0.40 and 0.60. The confidence interval for (0.40 - 0.60) with 95% confidence is approximately (-0.25, -0.01)."
},
    {
  question: `<p>A random sample of 240 adults over the age of 40 found that 144 would use an online dating service. Another random sample of 234 adults age 40 and under showed that 131 would use an online dating service. Assuming all conditions are met, which of the following is the standard error for a 90 percent confidence interval to estimate the difference between the population proportions of adults within each age group who would use an online dating service?</p>`,
  choices: [
    "√[(144/240)(1 - 144/240) ÷ 240 + (131/234)(1 - 131/234) ÷ 234]",
    "1.65√[(144/240)(1 - 144/240) ÷ 240 + (131/234)(1 - 131/234) ÷ 234]",
    "1.96√[(144/240)(1 - 144/240) ÷ 240 + (131/234)(1 - 131/234) ÷ 234]",
    "√[(275/474)(1 - 275/474) ÷ 474]",
    "1.65√[(275/474)(1 - 275/474) ÷ 474]"
  ],
  correctAnswer: 0,
  hint: "Use the standard error formula for a two-sample z-interval for proportions.",
  explanation: "Correct. The standard error for a two-sample interval is given by √[(144/240)(1 - 144/240) ÷ 240 + (131/234)(1 - 131/234) ÷ 234]."
},
    {
  question: `<p>A recent increase in sales of headphones has forced a tech company to buy a new manufacturing robot to keep up with demand. The engineers of the new robot claim that it produces fewer defective headphones than the older robot. From a random sample of 90 headphones produced on the old robot, 5 were found to be defective. From a random sample of 83 headphones produced on the new robot, 3 were found to be defective. The quality control manager wants to construct a confidence interval to estimate the difference between the proportion of defective headphones from the older robot and the proportion of defective headphones from the new robot.</p>
  <p>Why is it <em>not</em> appropriate to calculate a two-sample <em>z</em>-interval for a difference in proportions?</p>`,
  choices: [
    "The headphones were not randomly assigned to a machine.",
    "There is no guarantee that headphones are approximately normally distributed.",
    "The normality of the sampling distribution of the difference in sample proportions cannot be established.",
    "Both sample proportions are less than 0.10.",
    "The sample sizes are not the same."
  ],
  correctAnswer: 2,
  hint: "Check the condition that ensures the sampling distribution is approximately normal for a two-sample z-interval.",
  explanation: "Answer C is correct. To establish the normality of the sampling distribution, it is required that the number of successes (and failures) in both samples be at least 10. If finding a defective headphone is defined as success, both samples had fewer than 10 successes (5 < 10 and 3 < 10)."
},
    {
  question: `<p>In a large study designed to compare the risk of cardiovascular disease (CVD) between smokers and nonsmokers, random samples from each group were selected. The sample proportion of people with CVD was calculated for each group, and a 95 percent confidence interval for the difference (smoker minus nonsmoker) was given as (−0.01, 0.04). Which of the following is the best interpretation of the interval?</p>`,
  choices: [
    "We are 95% confident that the difference in proportions for smokers and nonsmokers with CVD in the sample is between −0.01 and 0.04.",
    "We are 95% confident that the difference in proportions for smokers and nonsmokers with CVD in the population is between −0.01 and 0.04.",
    "We are 95% confident that the proportion of all smokers with CVD is greater than the proportion of all nonsmokers with CVD because the interval contains more positive values.",
    "The probability is 0.95 that for all random samples of the same size, the difference in the sample proportions for smokers and nonsmokers with CVD will be between −0.01 and 0.04."
  ],
  correctAnswer: 1,
  hint: "Confidence intervals describe a range of plausible values for population parameters.",
  explanation: "Choice B is correct. The interval is a statement of plausible values for the difference in the population proportions along with a level of how confident we are of the estimates."
},
    {
  question: `<p>A research group studying online payment behavior asked the question “Do you use your phone to make purchases at fast food restaurants?” to two random samples. One sample consisted of people under 25 years old, and the other sample consisted of those 25 and older. The proportion of people who answered yes in each group was used to create a 95% confidence interval of (0.082, 0.118) for the difference in population proportions (under 25 minus 25 and older). What does this interval suggest?</p>`,
  choices: [
    "In repeated sampling, 95% of the sample proportions from the younger group will be between 0.082 and 0.118 greater than the older group.",
    "In repeated sampling, about 95% of intervals constructed from samples will capture the difference in sample proportions of people who said yes.",
    "In repeated sampling, about 95% of intervals constructed from samples will capture the difference in population proportions of people who said yes.",
    "The probability is 0.95 that the difference in the sample proportions will be between 0.082 and 0.118."
  ],
  correctAnswer: 2,
  hint: "Confidence level refers to repeated sampling and the capture of population parameters.",
  explanation: "Choice C is correct. The confidence level refers to the percent of intervals that will capture the population parameter if the process is repeated many times."
},
    {
  question: `<p>A coffee brand surveyed two customer groups: those who prefer cold brew and those who prefer espresso. A 95% confidence interval for the difference (cold brew minus espresso) in satisfaction rates was (−0.01, 0.12). Does this support a claim that satisfaction differs?</p>`,
  choices: [
    "No. The interval contains 0.",
    "No. Most of the values are not close to 0.",
    "No. 0 is not in the middle of the interval.",
    "Yes. The interval contains 0."
  ],
  correctAnswer: 0,
  hint: "If 0 is in the interval, no difference is plausible.",
  explanation: "Since 0 is included, it's plausible that there's no difference in satisfaction."
},
    {
  question: `<p>A 90% CI for the difference p₁ − p₂ was (0.247, 0.325)... Which conclusion is valid?</p>`,
  choices: [
    "p₁ > p₂ because 0.325 is greater than 0.247.",
    "p₁ < p₂ because 0.325 is greater than 0.247.",
    "p₁ > p₂ because all values in the interval are positive.",
    "p₁ < p₂ because all values are positive."
  ],
  correctAnswer: 2,
  hint: "If the entire interval is positive, it indicates one proportion is greater.",
  explanation: "All values are positive, suggesting p₁ > p₂."
},
    {
  question: `<p>A streaming service wants to compare the proportion of subscribers who binge-watch shows in two countries. From a sample in each country, 70 of 150 and 65 of 100 reported binge-watching. What test is appropriate?</p>`,
  choices: [
    "A one-sample z-test for a sample proportion",
    "A one-sample z-test for a population proportion",
    "A two-sample z-test for a difference in sample proportions",
    "A two-sample z-test for a difference in population proportions"
  ],
  correctAnswer: 3,
  hint: "Are you comparing proportions between 2 groups?",
  explanation: "You're comparing population proportions → two-sample z-test for population proportions."
},
    {
  question: `<p>A psychologist studied differences in the percent of men vs. women who regularly meditate. In two random samples (50 men, 52 women), 16 men and 9 women reported regular meditation. Which test is best?</p>`,
  choices: [
    "A two-sample z-test for the difference in population proportions",
    "A two-sample z-test for the difference in sample proportions",
    "A one-sample z-test for a sample proportion",
    "A one-sample z-test for a population proportion"
  ],
  correctAnswer: 0,
  hint: "This is a comparison of two proportions from different populations.",
  explanation: "Use a two-sample z-test to compare population proportions."
},
    {
  question: `<p>A botanist tests if a new fertilizer reduces the percentage of plants with wilted leaves. Patch A gets the old fertilizer; Patch B gets the new one. Let pₐ be the proportion wilted in A, and pᵦ in B...</p>`,
  choices: [
    "H₀: pₐ > pᵦ, Hₐ: pₐ = pᵦ",
    "H₀: pₐ = pᵦ, Hₐ: pₐ > pᵦ",
    "H₀: pₐ = pᵦ, Hₐ: pₐ ≠ pᵦ",
    "H₀: p̂ₐ = p̂ᵦ, Hₐ: p̂ₐ ≠ p̂ᵦ"
  ],
  correctAnswer: 1,
  hint: "Null usually means no difference. Alternative tests your research claim.",
  explanation: "You're testing if Patch B (new fertilizer) leads to fewer wilted plants → pₐ > pᵦ."
},
    {
  question: `<p>A potato chip factory tested old vs. new machines for bag damage. 15% of 150 bags (old) and 8% of 200 bags (new) were damaged. Were inference conditions met?</p>`,
  choices: [
    "No. Random samples not selected.",
    "No. Sample sizes too large relative to population.",
    "No. nₙ(p̂) < 10",
    "No. nₒ(1−p̂) < 10"
  ],
  correctAnswer: 4,
  hint: "Check independence and normality assumptions.",
  explanation: "Conditions are met: random samples, and np and n(1-p) ≥ 10."
},
    {
  question: `<p>Samples of students from two schools (J and K) were surveyed about walking to school. School J's walk rate exceeded K's by 0.07. The p-value was 0.114. What does this mean?</p>`,
  choices: [
    "The chance of selecting one student from each school is 0.114.",
    "If J's proportion is greater, the probability of seeing this difference is 0.114.",
    "If J's proportion is greater, the chance of observing a sample difference ≥ 0.07 is 0.114.",
    "If both schools' proportions are equal, the chance of a sample difference ≥ 0.07 is 0.114."
  ],
  correctAnswer: 3,
  hint: "The p-value assumes the null hypothesis is true.",
  explanation: "If proportions are the same, the p-value is the chance of seeing a difference of 0.07 or more."
}, 
    {
  question: `<p>Researchers conducted an experiment to evaluate whether a new allergy medication leads to more reports of headaches compared to a placebo. At the significance level of α = 0.01, the following hypotheses were tested:</p>
  <p>H₀: pₘ = pₚ</p>
  <p>Hₐ: pₘ > pₚ</p>
  <p>Here, pₘ represents the proportion of people reporting headaches while taking the medication, and pₚ represents the proportion for the placebo group.</p>
  <p>All inference conditions were met, and the resulting p-value was 0.12. What is the correct conclusion?</p>`,
  choices: [
    "The p-value is less than α, and the null hypothesis is rejected. There is convincing evidence that the medication leads to more headaches than the placebo.",
    "The p-value is less than α, and the null hypothesis is rejected. There is not convincing evidence that the medication leads to more headaches than the placebo.",
    "The p-value is greater than α, and the null hypothesis is not rejected. There is not convincing evidence that the medication leads to more headaches than the placebo.",
    "The p-value is greater than α, and the null hypothesis is rejected. There is convincing evidence that the medication leads to more headaches than the placebo."
  ],
  correctAnswer: 2,
  hint: "Compare the p-value to α = 0.01 to decide whether to reject H₀.",
  explanation: "Choice C is correct. The p-value is 0.12, which is greater than α = 0.01. So, we do not reject the null hypothesis. There is not convincing statistical evidence that the medication causes more headaches than the placebo."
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