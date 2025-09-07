const questions = [
{
    question: `<p>Researchers are examining the relationship between the number of volunteer hours and leadership positions held among college students. Leadership positions will be measured on a numeric scale, with greater numbers indicating more leadership roles. The researchers expect that the more hours students volunteer, the more leadership positions they will hold. Assuming all conditions for inference are met, the researchers will create a 95 percent confidence interval for the slope of the regression line for predicting leadership roles from volunteer hours.</p>
    <p>For which of the following would the confidence interval support the researchers’ expectations?</p>`,
    choices: [
      "The confidence interval includes only positive values.",
      "The confidence interval includes only negative values.",
      "The confidence interval has a width less than 1.",
      "The confidence interval has a width greater than 1."
    ],
    correctAnswer: 0,
    hint: "Think about whether more volunteer hours should be associated with more leadership roles.",
    explanation: "Choice A is correct. The researchers expect that the more students volunteer, the more leadership roles they will hold. A confidence interval that includes only positive values supports that the slope is positive."
  },
  {
    question: `<p>A biologist selected 12 kangaroos at random in an Australian reserve to examine the relationship between their age in years, <em>x</em>, and their weight in kilograms, <em>y</em>. The 95 percent confidence interval for estimating the population slope is given by 2.050 ± 0.420.</p>
    <p>Which of the following is the correct interpretation of the interval?</p>`,
    choices: [
      "We are 95 percent confident that the mean increase in the weight of a kangaroo for each one-year increase in the age of the kangaroo is between 16.3 and 24.7 kilograms.",
      "We are 95 percent confident that an increase of one year in the age of an individual kangaroo will result in an increase in the kangaroo’s weight of between 16.3 and 24.7 kilograms.",
      "We are 95 percent confident that for every one-year increase in the age of kangaroos in the sample, the average increase in their weight is between 16.3 and 24.7 kilograms.",
      "We are 95 percent confident that any sample of 12 kangaroos will produce a slope of the regression line between 16.3 and 24.7 kilograms."
    ],
    correctAnswer: 0,
    hint: "Confidence intervals estimate the mean, not individual outcomes.",
    explanation: "Choice A is correct. The 95% confidence interval (2.050 ± 0.420) gives an estimate of the mean increase in weight for a one-year increase in age. We are 95% confident the mean increase is between 16.3 and 24.7 kilograms."
  },
  {
    question: `<p>Amaya conducted a study investigating the relationship between hours spent practicing coding and project scores among computer science students. The regression analysis produced the following partial computer output.</p>
    <img src="https://i.ibb.co/fbz1gFF/Screen-Shot-2025-04-27-at-2-00-05-AM.png" alt="Regression Output" class="question-image"/>
    <p>Amaya wants to compute a 95 percent confidence interval for the slope of the regression line. Which of the following gives the margin of error for the confidence interval?</p>`,
    choices: [
      "(2.228)(0.745)",
      "(2.228)(0.745/√12)",
      "(2.228)(5.505)",
      "(2.228)(5.505/√12)"
    ],
    correctAnswer: 0,
    hint: "Use t* × standard error for margin of error.",
    explanation: "Choice A is correct. The margin of error is found by multiplying the critical value (2.228) by the standard error of the slope (0.745)."
  },
  {
    question: `<p>Raoul performed an experiment using 16 windup rubber band single-propeller airplanes. He wound up the propeller a different number of times and recorded the amount of time (in seconds) that the airplane flew for each number of rotations that the propeller was wound. A regression analysis was performed and the partial computer output is given below.</p>
    <img src="https://i.ibb.co/wr3dDh71/Screen-Shot-2025-04-27-at-2-00-28-AM.png" alt="Rubber Band Regression Output" class="question-image"/>
    <p>Which of the following is a 95 percent confidence interval for the slope of the regression line that relates the number of rotations the rubber band is wound and the plane's flight time?</p>`,
    choices: [
      "0.924 ± (2.145)(0.6413)",
      "0.0462 ± (2.145)(0.01565)",
      "0.0462 ± (2.96)(0.01565)",
      "0.924 ± (2.96)(0.6413)"
    ],
    correctAnswer: 1,
    hint: "Choice B is corect. Confidence interval is slope ± (critical value × standard error).",
    explanation: "The confidence interval uses the slope estimate and standard error for the number of rotations."
  },
  {
    question: `<p>Scientists have long believed that linear regression could be used to predict brain weight from body weight in nonhuman mammals. In one study, body weight and brain weight, in grams, were measured for 22 nonhuman mammals, and a linear regression analysis was performed, yielding the output below.</p>
    <img src="https://i.ibb.co/7x6W7fHW/Screen-Shot-2025-04-27-at-2-00-45-AM.png" alt="Brain Weight Regression Output" class="question-image"/>
    <p>Which of the following represents a 95 percent confidence interval for the slope of the least squares regression line?</p>`,
    choices: [
      "1.096 ± 2.086(0.1308)",
      "1.096 ± 2.086(103.995)",
      "1.096 ± 2.086(0.1308/√22)",
      "1.096 ± 2.086(103.995/√22)"
    ],
    correctAnswer: 0,
    hint: "Use slope ± (critical value × standard error).",
    explanation: "Choice A is correct. The confidence interval is based on the sample slope, standard error, and critical t-value."
  },
  {
    question: `<p>A teacher investigated the relationship between students' weekly reading time and their vocabulary quiz scores. Data were collected from a random sample of 23 students. The regression output is shown below.</p>
    <img src="https://i.ibb.co/n8mQztcF/Screen-Shot-2025-04-27-at-2-01-00-AM.png" alt="Vocabulary Regression Output" class="question-image"/>
    <p>Which of the following provides a 95 percent confidence interval estimate of the slope of the regression line for predicting vocabulary scores from weekly reading time?</p>`,
    choices: [
      "0.583 ± (2.080)(0.138)",
      "0.583 ± (1.717)(0.138)",
      "0.583 ± (2.074)(0.138)",
      "0.583 ± (4.208)(0.138)"
    ],
    correctAnswer: 0,
    hint: "Confidence interval = slope ± (critical value × SE).",
    explanation: "Choice A is corect. The margin of error is the product of the critical value (2.080) and the standard error of the slope (0.138)."
  },
  {
    question: `<p>A 90 percent confidence interval for the slope of a regression line is determined to be (-0.181, 1.529). Which of the following statements must be true?</p>`,
    choices: [
      "The correlation coefficient of the data is positive.",
      "The sum of the residuals for the data based on the regression line is positive.",
      "A scatterplot of the data would show a linear pattern.",
      "The slope of the sample regression line is 1.348."
    ],
    correctAnswer: 0,
    hint: "Consider whether the slope is more strongly positive or negative.",
    explanation: "Since the upper bound of the interval is strongly positive and the interval is wide, it suggests that the correlation is positive."
  },
  {
    question: `<p>A real estate agent is studying the relationship between the size of an apartment, <em>x</em> (in square meters), and its rental price, <em>y</em> (in dollars). Data are collected from a random sample of 120 apartments. The 95% confidence interval for the population slope is (45, 78).</p>
    <p>The agent claims that rent increases by $100 per additional square meter. Which conclusion is best based on the confidence interval?</p>`,
    choices: [
      "The claim is supported by the interval, since the interval does not contain the value 0.",
      "The claim is supported by the interval, since all values in the interval are positive.",
      "The claim is supported by the interval, since the interval does not contain the value 100.",
      "The claim is not supported by the interval, since the interval does not contain the value 100."
    ],
    correctAnswer: 3,
    hint: "Check whether the claimed value falls inside or outside the interval.",
    explanation: "Choice D is correct. Since 100 is not inside the interval (45, 78), there is not convincing evidence to support the claim."
  },
  {
    question: `<p>Climatologists studied the relationship between humidity and daytime temperature during summer months. A regression analysis produced a 95% confidence interval for the slope of (-1.42, -1.20). Which statement best interprets the interval?</p>`,
    choices: [
      "The probability is 0.95 that daytime temperature will decrease between 1.20 and 1.42 degrees for each 1% increase in humidity.",
      "The probability is 0.95 that a different sample will result in an increase in temperature between 1.20 and 1.42 degrees for each 1% increase in humidity.",
      "We can be 95% confident that daytime temperature decreases, on average, between 1.20 and 1.42 degrees for each 1% increase in humidity.",
      "We can be 95% confident that daytime temperature increases, on average, between 1.20 and 1.42 degrees for each 1% increase in humidity."
    ],
    correctAnswer: 2,
    hint: "Interpret the meaning of a negative slope.",
    explanation: "Choice C is correct. Since the confidence interval is entirely negative, we can be confident that daytime temperature decreases as humidity increases."
  },
  {
    question: `<p>An engineer wanted to investigate the relationship between total stopping distance and car speed. A regression experiment was performed, and the resulting output is below.</p>
    <img src="https://i.ibb.co/SD56RS8n/Screen-Shot-2025-04-27-at-2-01-24-AM.png" alt="Stopping Distance Regression Output" class="question-image"/>
    <p>Which of the following represents a 95 percent confidence interval for the slope of the regression line?</p>`,
    choices: [
      "11.905 ± 3.182(1.220)",
      "11.905 ± 3.182(1.220/√5)",
      "11.905 ± 3.182(1.220/√4)",
      "11.905 ± 2.776(1.220)"
    ],
    correctAnswer: 0,
    hint: "Use slope ± (critical value × standard error).",
    explanation: "Choice A is correct. The confidence interval is based on the sample slope, standard error, and critical value."
  },
    {
    question: `<p>A marine biologist is investigating whether there is a linear relationship between a coral's size and the number of fish it attracts. Data was collected on various coral reefs to test the claim at a significance level of α = 0.05. The hypotheses tested were:</p>
    <p>H₀ : β₁ = 0</p>
    <p>Hₐ : β₁ ≠ 0</p>
    <p>The test yielded a p-value of 0.25. Which of the following is a correct conclusion about the claim?</p>`,
    choices: [
      "The null hypothesis is rejected because 0.25 > 0.05. There is sufficient evidence to suggest that there is a linear relationship between coral size and the number of fish it attracts.",
      "The null hypothesis is not rejected because 0.25 > 0.05. There is sufficient evidence to suggest that there is a linear relationship between coral size and the number of fish it attracts.",
      "The null hypothesis is rejected because 0.25 > 0.05. There is not sufficient evidence to suggest that there is a linear relationship between coral size and the number of fish it attracts.",
      "The null hypothesis is not rejected because 0.25 > 0.05. There is not sufficient evidence to suggest that there is a linear relationship between coral size and the number of fish it attracts."
    ],
    correctAnswer: 3,
    hint: "Compare the p-value to the significance level (α = 0.05).",
    explanation: "Choice D is correct. The p-value is correctly compared to the significance level, and the conclusion is correctly stated in the context of the alternative hypothesis."
  },
  {
    question: `<p>A baseball enthusiast carried out a simple linear regression to investigate whether there is a linear relationship between the number of runs scored by a player and the number of times the player was intentionally walked. Computer output from the regression analysis is shown.</p>
    <img src="https://i.ibb.co/QvMTTxzJ/Screen-Shot-2025-04-27-at-2-59-03-AM.png" class="question-image"/>
    <p>What is the appropriate test statistic for the test?</p>`,
    choices: [
      "t = 16 / 2.073",
      "t = 16 / 0.63",
      "t = 16 / 0.50",
      "t = 0.50 / 0.037"
    ],
    correctAnswer: 3,
    hint: "The test statistic is the estimated slope divided by its standard error.",
    explanation: "Choice D is correct. The test statistic of the slope of the regression line is t = b₁ / SEb₁ = 0.5 / 0.037."
  },
  {
    question: `<p>A nutritionist wanted to determine if there is a linear relationship between daily sugar intake and number of cavities developed in a year. Data was collected on 18 individuals and analyzed. The hypotheses tested were:</p>
    <p>H₀ : β₁ = 0</p>
    <p>Hₐ : β₁ ≠ 0</p>
    <p>The test yielded a t-value of 2.186 with a corresponding p-value of 0.044. Which of the following is the correct interpretation of the p-value?</p>`,
    choices: [
      "If there is a linear relationship between daily sugar intake and number of cavities, the probability of observing a test statistic at least as extreme as 2.186 is 0.044.",
      "If there is not a linear relationship between daily sugar intake and number of cavities, the probability of observing a test statistic at least as extreme as 2.186 is 0.044.",
      "If there is not a linear relationship between daily sugar intake and number of cavities, the probability of observing a test statistic of 2.186 or greater is 0.044.",
      "If there is not a linear relationship between daily sugar intake and number of cavities, the probability of observing a test statistic of 2.186 is 0.044."
    ],
    correctAnswer: 1,
    hint: "The p-value is calculated under the assumption that the null hypothesis is true.",
    explanation: "Choice B is correct. If the null hypothesis is true, the p-value represents the probability of observing a test statistic as extreme as or more extreme than the observed value."
  },
  {
    question: `<p>The yield of a certain chemical reaction is believed to be related to temperature. A study collected the yield from 15 such reactions selected at random to test the belief and produced the following results.</p>
    <img src="https://i.ibb.co/yFsrZ93H/Screen-Shot-2025-04-27-at-2-26-54-AM.png" class="question-image"/>
    <p>Which of the following is the appropriate test statistic for the test?</p>`,
    choices: [
      "t = 15.5 / 0.05",
      "t = 15.5 / 0.73",
      "t = 0.05 / 15.5",
      "t = 0.05 / 0.017"
    ],
    correctAnswer: 3,
    hint: "Divide the estimated slope by its standard error.",
    explanation: "Choice D is correct. The test statistic of the slope of the regression line is t = b₁ / SEb₁ = 0.05 / 0.017."
  },
  {
    question: `<p>A wildlife researcher collected data on the body length, L, and the age, A, of 24 wolves selected at random. Using the data, the researcher calculated the least-squares regression line to be L̂ = 48 + 1.7A and the standard error of the slope to be 0.38. If the conditions for inference are met, which of the following is closest to the value of the test statistic to test the hypotheses H₀ : β = 0 versus Hₐ : β ≠ 0?</p>`,
    choices: [
      "t = 0.17",
      "t = 0.38",
      "t = 5.79",
      "t = 2.2"
    ],
    correctAnswer: 2,
    hint: "The test statistic is the slope divided by its standard error.",
    explanation: "Choice C is correct. The value of the test statistic is t = 1.7 / 0.38 ≈ 5.79."
  },
  {
    question: `<p>A student working on a physics project investigated the relationship between the speed and the launch height of water rockets. The student collected data on the maximum speed, in miles per hour, and the launch height, in feet, for a random sample of 21 water rockets. However, based on the residual plot shown, the conditions for such a test might not be met.</p>
    <img src="https://i.ibb.co/8DJdvnfL/Screen-Shot-2025-04-27-at-2-27-16-AM.png" class="question-image"/>
    <p>Based on the residual plot, which condition appears to have been violated?</p>`,
    choices: [
      "The errors are independent.",
      "The variance of the response variable is constant for all values of the explanatory variable.",
      "The expected value of the errors is 0.",
      "There is a linear relationship between the response variable and the explanatory variable.",

    ],
    correctAnswer: 1,
    hint: "Look for patterns or changes in spread of the residuals across the plot.",
    explanation: "Choice B is correct. The residuals do not show constant variability across the range of fitted values, suggesting nonconstant error variance (heteroscedasticity)."
  },
  {
    question: `<p>A doctor recorded the number of miles walked each day by patients over age 60 and the number of doctor visits in a year for 40 patients. The resulting data were used to conduct a hypothesis test to determine whether there is a linear relationship between the number of miles walked and the number of doctor visits. What are the correct hypotheses for the test?</p>`,
    choices: [
      "H₀ : β₁ = 0, Hₐ : β₁ ≠ 0",
      "H₀ : β₁ = 0, Hₐ : β₁ > 0",
      "H₀ : β₁ = 0, Hₐ : β₁ < 0",
      "H₀ : β₁ = 0, Hₐ : β₁ ≠ 0"
    ],
    correctAnswer: 3,
    hint: "The null hypothesis always assumes no relationship.",
    explanation: "Choice D is correct. The hypotheses for testing the slope involve H₀ : β₁ = 0 versus Hₐ : β₁ ≠ 0."
  },
  {
    question: `<p>A driving instructor is investigating whether the amount of time a student spends on a driving simulator improves their performance on a driving test. The instructor randomly selected 10 students and recorded their simulator hours and driving test scores. Which of the following significance tests should be used for the investigation?</p>`,
    choices: [
      "A chi-square test of independence",
      "A two-sample t-test for a difference between means",
      "A linear regression t-test for slope",
      "A matched pairs t-test for a mean difference"
    ],
    correctAnswer: 2,
    hint: "Think about whether the relationship between two numerical variables is being tested.",
    explanation: "Choice C is correct. Since the relationship between simulator hours (explanatory) and driving score (response) is being analyzed, a linear regression t-test for slope is appropriate."
  },
  {
    question: `<p>A food scientist conducting a study to investigate the nutritional habits of teenagers selected a random sample of 100 teenagers in a city. Each teenager was asked about their sugar intake, and the number of cavities developed in a year was recorded. Which of the following is an appropriate test and alternative hypothesis to investigate whether sugar intake is positively associated with cavities?</p>`,
    choices: [
      "A t-test for the slope of a regression model with alternative hypothesis: Hₐ : β > 0",
      "A t-test for the slope of a regression model with alternative hypothesis: Hₐ : β < 0",
      "A one-sample z-test for a population proportion with alternative hypothesis: Hₐ : p > 0.5",
      "A two-sample t-test for a difference of two population means with alternative hypothesis: Hₐ : μ₁ ≠ μ₂"
    ],
    correctAnswer: 0,
    hint: "Look for a test involving the slope β and whether it is positive.",
    explanation: "Choice A is correct. Testing for a positive relationship between sugar intake and cavities requires a t-test for the slope, with alternative hypothesis Hₐ : β > 0."
  },
  {
    question: `<p>A high school basketball coach wants to see whether there is a linear relationship between player height, x, and number of points scored in a game, y. The 96 percent confidence interval to estimate the slope of the linear regression line relating player height to points scored in a game is calculated to be (-0.432, 1.844).</p>
    <p>Assume all conditions for inference for the slope of a regression line were met. Based on the confidence interval, which of the following claims is supported by the confidence interval?</p>`,
    choices: [
      "Each player scored at most 1.844 points in a game.",
      "The average difference between actual points scored and predicted points scored is between -0.432 and 1.844.",
      "There is a positive linear relationship between player height and number of points scored for basketball players.",
      "It cannot be determined whether the linear relationship between player height and number of points scored is positive or negative."
    ],
    correctAnswer: 3,
    hint: "Check whether 0 is contained within the interval.",
    explanation: "Choice D is correct. Because the confidence interval contains both negative and positive values, we cannot conclude the direction of the relationship."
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