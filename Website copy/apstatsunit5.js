const questions = [
    {
  question: `<p>The distribution of heights for adult men in a certain population is approximately normal with mean 68 inches and standard deviation 3 inches. Which of the following represents the middle 80 percent of the heights?</p>`,
  choices: [
    "50 inches to 70 inches",
    "62 inches to 75 inches",
    "64.16 inches to 71.84 inches",
    "66 inches to 74 inches"
  ],
  correctAnswer: 2,
  hint: "Use z-scores of ±1.28 and apply the formula x = μ ± zσ.",
  explanation: "Choice C is correct. The z-scores associated with the middle 80% are z = -1.28 and z = 1.28. Substituting the values into the formula x = 68 ± 1.28(3) gives the interval 64.16 to 71.84."
}, 
    {
  question: `<p>The distribution of the amount of coffee dispensed per cup, in ounces, by a certain coffee machine is approximately normal with mean 4 ounces and standard deviation 0.2 ounce. 
  Which of the following is closest to the probability that more than 3.75 ounces are dispensed in any given cup?</p>`,
  choices: [
    "0.11",
    "0.21",
    "0.34",
    "0.89"
  ],
  correctAnswer: 3,
  hint: "Convert 3.75 to a z-score using z = (x - μ)/σ, then use a normal table to find the area to the right.",
  explanation: "Choice D is correct. Let x represent the amount of coffee dispensed. P(x > 3.75) = P(z > (3.75 - 4)/0.2) = P(z > -1.25) ≈ 0.89."
},
    {
  question: `<p>The life span of a battery is the amount of time the battery will last. 
  The distribution of life span for a certain type of battery is approximately normal with mean 2.5 hours and standard deviation 0.25 hour. 
  Suppose one battery will be selected at random. Which of the following is closest to the probability that the selected battery will have a life span of at most 2.1 hours?</p>`,
  choices: [
    "0.055",
    "0.110",
    "0.445",
    "0.890"
  ],
  correctAnswer: 0,
  hint: "Convert 2.1 to a z-score using z = (x - μ)/σ.",
  explanation: "Choice A is correct. P(x < 2.1) = P(z < (2.1 - 2.5)/0.25) = P(z < -1.6) ≈ 0.055."
},
    {
  question: `<p>Data were collected on the following variables. Which variable is LEAST likely to be approximated with a normal model?</p>`,
  choices: [
    "The distribution of heights of tomato plants growing at an agricultural center, where most heights cluster around the center and there are some very short and very tall heights",
    "The distribution of times that a certain brand of house paint lasts on a house, where the distribution is symmetric and bell-shaped",
    "The distribution of lengths of the trout living in a certain stream, where the distribution is unimodal and clustered around the center, and the left half is a mirror image of the right half",
    "The distribution of ages, in all years, of all the residents in  town, where the right tail of the distribution is longer than the left."
  ],
  correctAnswer: 3,
  hint: "Normal models work best with symmetric, unimodal, bell-shaped distributions.",
  explanation: "Choice D is correct. The distribution of ages of residents is least likely to be approximated with a normal model. The description indicates it is skewed to the right and not bell-shaped."
},
   {
  question: `<p>A teacher recorded 75 test scores on a final exam and then calculated the mean <em>𝑥̄</em> and the standard deviation <em>s</em> for the scores. 
  To help decide whether a normal model is appropriate, the teacher created the following chart.</p>
  <img src="https://i.ibb.co/MkXy4h9W/Screen-Shot-2025-04-22-at-1-24-17-AM.png" alt="Normal Approximation Intervals" class="question-image"/>
  <p>In the chart, the letters <em>a, b, c, d, e</em> represent the number of students whose scores fall in each interval. 
  Which of the following lists of counts for <em>a, b, c, d, e</em>, respectively, is the best indicator that the distribution of scores can be modeled with a normal approximation?</p>`,
  choices: [
    "1, 31, 11, 31, 1",
    "2, 10, 51, 10, 2",
    "3, 6, 12, 24, 30",
    "40, 20, 10, 4, 1"
  ],
  correctAnswer: 1,
  hint: "A bell-shaped distribution is symmetric and has the most data near the mean.",
  explanation: "Choice B is correct. The counts shown display a symmetric bell shape, with the greatest frequencies clustered in the center (interval <em>c</em>), and smaller counts tapering off equally on both sides."
},
    {
  question: `<p>The mean and standard deviation of the sample data collected on continuous variable <em>Y</em> are −0.5 and 0.5, respectively. 
  The following table shows the relative frequencies of the data in the given intervals.</p>
  <img src="https://i.ibb.co/sdWfY70m/Screen-Shot-2025-04-22-at-1-25-16-AM.png" alt="Relative Frequency Table" class="question-image"/>
  <p>Based on the table, is it appropriate to use the normal model to approximate the population distribution?</p>`,
  choices: [
    "Yes, because the sum of the relative frequencies is 1.00.",
    "Yes, because the distribution of relative frequencies indicates a symmetric distribution.",
    "No, because the value of 0 is not in the center of the distribution.",
    "No, because the distribution of relative frequencies does not indicate a bell shape."
  ],
  correctAnswer: 3,
  hint: "Look at where the largest frequencies lie — are they centered?",
  explanation: "Choice D is correct. Based on the table, there are more values at the ends of the distribution than in the center, indicating a model that is more bimodal than normal."
},
    {
  question: `<p>A survey reports that the proportion of people who use a certain brand of computer is 0.216. 
  Two simulations will be conducted to create a sampling distribution of the sample proportion from a population with proportion 0.216. 
  Simulation A will consist of 1,000 trials with a sample size of 50. 
  Simulation B will consist of 500 trials with a sample size of 100.</p>
  <img src="https://i.ibb.co/Q3F5Cqj0/Screen-Shot-2025-04-22-at-1-27-17-AM.png" alt="Computer Brand Simulations" class="question-image"/>
  <p>Which of the following describes the centers and variabilities that should be apparent in the distributions generated by simulation A and simulation B?</p>`,
  choices: [
    "The centers will be approximately equal, and the variabilities will roughly be equal.",
    "The centers will be approximately equal, and the variability of simulation A will be greater than the variability of simulation B.",
    "The centers will be approximately equal, and the variability of simulation A will be less than the variability of simulation B.",
    "The center of simulation A will be greater than the center of simulation B, and the variabilities will be approximately equal."
  ],
  correctAnswer: 1,
  hint: "Variability in sampling distributions decreases as sample size increases.",
  explanation: "Choice B is correct. The means of sampling distributions are equal to the population mean. The standard deviation of simulation A will be greater than that of simulation B, because the sample size for simulation A is smaller than that for simulation B."
},
    {
  question: `<p>Samples A and B were selected from the same population. The mean of sample A is equal to the mean of the population.</p>
  <p>Which of the following statements must be true?</p>
  <ol>
<ul class="bullet-list">
    <li>I. The mean of sample A is a point estimator for the mean of the population</li>
    <li>II. The mean of sample B is a point estimator for the mean of the population</li>
    <li>III. The mean of sample A is equal to the mean of sample B.</li> 
      </ul>
`,
  choices: [
    "I only",
    "II only",
    "III only",
    "I and II"
  ],
  correctAnswer: 3,
  hint: "What is a point estimator, and does it require a sample mean to match the population?",
  explanation: "Choice D is correct. Statements I and II are true, since any sample mean is a point estimator for the mean of the population from which the sample was drawn. Statement III is not true, since the means of two samples selected from the same population are not necessarily equal due to sampling variability."
},
    {
  question: `<p>A certain statistic will be used as an unbiased estimator of a parameter. 
  Let <em>R</em> represent the sampling distribution of the estimator for samples of size 35, 
  and let <em>S</em> represent the sampling distribution of the estimator for samples of size 15.</p>
  <p>Which of the following must be true about <em>R</em> and <em>S</em>?</p>`,
  choices: [
    "The expected values of R and S will be equal, and the variability of R will be less than the variability of S.",
    "The expected values of R and S will be equal, and the variability of R will be equal to the variability of S.",
    "The expected values of R and S will be equal, and the variability of R will be greater than the variability of S.",
    "The expected value of R will be greater than the expected value of S, and the variability of R will be greater than the variability of S."
  ],
  correctAnswer: 0,
  hint: "Which sample size gives you less variability in sampling distributions?",
  explanation: "Choice A is correct. Because the estimator is unbiased, the expected value of each sampling distribution will equal the population parameter. Also, as sample size increases, the variability of the sampling distribution decreases."
},
    {
  question: `<p>Which of the following must be true for an estimator of a population parameter to be unbiased?</p>`,
  choices: [
    "The sampling distribution of the estimator is normal.",
    "The expected value of the estimator is equal to the population parameter.",
    "The sampling distribution of the estimator is the same shape as the distribution of the population parameter.",
    "The variability of the sampling distribution of the estimator is equal to the variability of the population parameter."
  ],
  correctAnswer: 1,
  hint: "An unbiased estimator is centered at what value?",
  explanation: "Choice B is correct. An unbiased estimator is one in which its value, on average, is equal to the value of the parameter it is intended to estimate."
},
    {
  question: `<p>The following graphs show the sampling distributions for two different point estimators, <em>X</em> and <em>Y</em>, of the same population parameter.</p>
  <img src="https://i.ibb.co/Lz0x5QWF/Screen-Shot-2025-04-22-at-1-28-31-AM.png" alt="Sampling Distributions of Estimators X and Y" class="question-image"/>
  <p>Which of the following statements is true?</p>`,
  choices: [
    "Both X and Y are unbiased.",
    "Both X and Y are biased.",
    "X is biased, and Y is unbiased.",
    "X is unbiased, and Y is biased."
  ],
  correctAnswer: 0,
  hint: "Look at whether the centers of both sampling distributions align with the population parameter.",
  explanation: "Choice A is correct. Both estimators are unbiased. Both sampling distributions are centered at the population parameter."
},
    {
  question: `<p>In a certain region of the country, the proportion of bird watchers who can identify the red-winged blackbird is currently 17 percent. 
  A random sample of 100 bird watchers will be selected from the population. 
  What is the mean of the sampling distribution of the sample proportion of watchers who can identify the bird for samples of size 100?</p>`,
  choices: [
    "0.04",
    "0.17",
    "0.83",
    "3.76"
  ],
  correctAnswer: 1,
  hint: "The mean of the sampling distribution is equal to the population proportion.",
  explanation: "Choice B is correct. The mean of the sampling distribution of the sample proportion is equal to the population proportion."
},
 {
question: `<p>A sample of light bulbs will be selected from a large shipment in which 12 percent of the bulbs are defective. Of the following, which is the least sample size that will allow the sampling distribution of the sample proportion to be assumed approximately normal?</p>`,
choices: [
"15",
"40",
"85",
"95"
],
correctAnswer: 3,
hint: "Use the conditions: \\( np \\geq 10 \\) and \\( n(1-p) \\geq 10 \\). Try out each option.",
explanation: `Choice D is correct. To use a normal approximation, both \\(np\\) and \\(n(1-p)\\) must be at least 10. For \\(n = 95\\), we have \\(95(0.12) = 11.4\\) and \\(95(0.88) = 83.6\\), both of which meet the condition. Any value less than 95 results in \\(np&lt;10\\).`
},
{
question: `<p>According to a recent survey, 47.9 percent of housing units in a large city are rentals. A sample of 210 housing units will be randomly selected. Which of the following must be true for the sampling distribution of the sample proportion of housing units in the large city that are rentals to be approximately normal?</p>`,
choices: [
"The distribution of the population must be approximately normal.",
"The sample size must be greater than 30.",
"The sample size must be less than 10 percent of the size of the population.",
"The values of 210(0.479) and 210(0.521) must be at least 10."
],
correctAnswer: 3,
hint: "Use the condition for normality of sample proportions.",
explanation: `Choice D is correct. To assume normality, the values of \\(np\\) and \\(n(1 - p)\\) must both be at least 10.`
},
{
question: `<p>A manufacturer of computer monitors estimates that 4 percent of all the monitors manufactured have a screen defect. Let \\( p_d \\) represent the population proportion of all monitors manufactured that have a screen defect. For the sampling distribution of the sample proportion for samples of size 100, \\(\\mu_{\\hat{p}_d} = 0.04\\). Which of the following is the best interpretation of \\(\\mu_{\\hat{p}_d} = 0.04\\)?</p>`,
choices: [
"For all samples of size 100, the mean of all possible sample proportions of monitors manufactured that have a screen defect is 0.04.",
"For all samples of size 100, the standard deviation of all possible sample proportions of monitors manufactured that have a screen defect is 0.04.",
"For a randomly selected screen monitor, the probability that the selected monitor will have a screen defect is 0.04.",
"For each sample of size 100, the proportion of monitors manufactured that will have a screen defect is 0.04."
],
correctAnswer: 0,
hint: "What does the mean of a sampling distribution represent?",
explanation: "Choice A is correct. \\(\\mu_{\hat{p}d}\\) represents the mean of all possible sample proportions of monitors manufactured that have a screen defect."
},
{
question: `<p>A survey of 100 randomly selected pet owners in the state of Ohio results in 78% who say they feed their pet organic food. The population proportion is known to be \\( p = 0.72 \\). For samples of size 100, which of the following best interprets the mean of the sampling distribution of sample proportion of pet owners in Ohio who use organic pet food?</p>`,
choices: [
"For all random samples of 100 pet owners in the state of Ohio, the sample proportion will be 0.72.",
"For all random samples of 100 pet owners in the state of Ohio, the sample proportion will be 0.78.",
"The mean of all sample proportions from all random samples of 100 pet owners in the state of Ohio is equal to 0.72.",
"The probability that the mean of the sampling distribution of sample proportions is greater than 0.72 is 0.78."
],
correctAnswer: 2,
hint: "The mean of the sampling distribution of the sample proportion is always the population proportion.",
explanation: "Choice C is correct. The mean of the sampling distribution of sample proportions is the population proportion, which is 0.72."
},
{
question: `<p>A manufacturer reports that 6% of all batteries have a short circuit. Simple random samples of 90 batteries will be taken. Which of the following statements is correct about the approximate normality of the sampling distribution of the sample proportion of defective batteries?</p>`,
choices: [
"The sampling distribution is approximately normal because both sample sizes are large enough.",
"The sampling distribution is not approximately normal because although the sample size for the first batch is large enough, the second is not.",
"The sampling distribution is not approximately normal because although the sample size for the second batch is large enough, the first is not.",
"The sampling distribution is not approximately normal because neither sample size is large enough."
],
correctAnswer: 1,
hint: "Check if \\( np \\geq 10 \\) and \\( n(1 - p) \\geq 10 \\)",
explanation: `Choice B is correct. Since \\( n_2(1 - p_2) = 75(0.10) = 7.5 \\), and 7.5 is less than 10, the second sample does not satisfy the condition for normality.`
},
{
question: `<p>Researchers studying movie preferences are investigating the proportions of people who enjoy action movies in two different cities. Let \\( \\hat{p}_C \\) represent the sample proportion from City C, and \\( \\hat{p}_H \\) represent the sample proportion from City H. For random samples of 100 moviegoers from each city, the sampling distribution of the difference between sample proportions \\( \\hat{p}_C - \\hat{p}_H \\) has \\( \\sigma_{\\hat{p}_C - \\hat{p}_H} \\approx 0.051 \\). Which of the following is the best interpretation of this standard deviation?</p>`,
choices: [
"For each sample of 100 moviegoers from both cities, the proportion that prefers action is approximately 0.051.",
"For each sample of 100 moviegoers from both cities, the difference in the proportion that prefers action is approximately 0.051.",
"For a randomly selected moviegoer from both cities, the probability that both prefer action is approximately 0.051.",
"For all random samples of 100 moviegoers from both cities, the average distance of all possible differences between sample proportions from the mean of the sampling distribution is approximately 0.051."
],
correctAnswer: 3,
hint: "Standard deviation measures the average distance from the mean.",
explanation: `Choice D is correct. \\( \\sigma{\\hat{p}_C - \\hat{p}_H} \\) is the standard deviation of the sampling distribution, interpreted as the average distance from the mean of the distribution.`
},
{
question: `<p>A river divides a city into east and west. The proportion of residents in the west in favor of a new bridge is \\( p_W = 0.30 \\), and in the east, \\( p_E = 0.20 \\). Two samples of 50 residents are taken from each side. Sample proportions \\( \\hat{p}_W = 0.38 \\), \\( \\hat{p}_E = 0.25 \\). Which best interprets the mean of the sampling distribution of \\( \\hat{p}_W - \\hat{p}_E \\)?</p>`,
choices: [
"For all random samples of size 50 from both populations, the difference in proportions will be 0.10.",
"For all random samples of size 50 from both populations, the difference in proportions will be 0.13.",
"The mean of the difference of all sample proportions from all random samples of 50 residents from each side of the river is equal to 0.10.",
"The probability that the mean of the distribution of differences is greater than 0 is equal to 0.10."
],
correctAnswer: 2,
hint: "What does the mean of a sampling distribution of differences represent?",
explanation: `Choice C is correct. The mean of the sampling distribution of \\( \\hat{p}_W - \\hat{p}_E \\) is \\( p_W - p_E = 0.10 \\).`
},
{
question: `<p>A certain statistic will be used as an unbiased estimator of a parameter. Let \\( R \\) represent the sampling distribution for samples of size 35, and \\( S \\) for size 15. Which of the following must be true about \\( R \\) and \\( S \\)?</p>`,
choices: [
"The expected values of \\( R \\) and \\( S \\) will be equal, and the variability of \\( R \\) will be less than the variability of \\( S \\).",
"The expected values of \\( R \\) and \\( S \\) will be equal, and the variability of \\( R \\) will be equal to the variability of \\( S \\).",
"The expected values of \\( R \\) and \\( S \\) will be equal, and the variability of \\( R \\) will be greater than the variability of \\( S \\).",
"The expected value of \\( R \\) will be greater than the expected value of \\( S \\), and the variability of \\( R \\) will be greater than the variability of \\( S \\)."
],
correctAnswer: 0,
hint: "Bigger sample size → lower variability; unbiased → same expected value.",
explanation: `Choice A is correct. Since both are unbiased, expected values are equal, but \\( R \\) has a larger sample size and thus less variability.`
},
{
question: `<p>Which of the following must be true for an estimator of a population parameter to be unbiased?</p>`,
choices: [
"The sampling distribution of the estimator is normal.",
"The expected value of the estimator is equal to the population parameter.",
"The sampling distribution of the estimator is the same shape as the distribution of the population parameter.",
"The variability of the sampling distribution of the estimator is equal to the variability of the population parameter."
],
correctAnswer: 1,
hint: "What does unbiased mean? Think about the center.",
explanation: "Choice B is correct. An unbiased estimator has a mean that equals the value of the population parameter it is estimating."
},
{
question: `<p>The following graphs show the sampling distributions for two different point estimators, \\( X \\) and \\( Y \\   ), of the same population parameter.</p>
<img src="https://i.ibb.co/Lz0x5QWF/Screen-Shot-2025-04-22-at-1-28-31-AM.png" class="question-image" />
<p>Which of the following statements is true?</p>`, 
choices: [ "Both \\( X \\) and \\( Y \\) are unbiased.", "Both \\( X \\) and \\( Y \\) are biased.", "\\( X \\) is biased, and \\( Y \\) is unbiased.", "\\( X \\) is unbiased, and \\( Y \\) is biased." ], 
correctAnswer: 0, 
hint: "Check where the distributions are centered.",
 explanation: "Choice A is correct. Both estimators are unbiased. Their sampling distributions are centered at the population parameter." 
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