const questions = [
  {
    question: `<p>Data are collected on 32 students in a high school English class. Which of the following is <strong>not</strong> a variable for the data set?</p>
`,
    choices: [
      "Student birth month",
      "Student's favorite book",
      "Student age",
      "Number of students in the data set"
    ],
    correctAnswer: 3,
    hint: "A variable varies from person to person.",
    explanation: "Choice D is correct. A variable is a characteristic that may vary from student to student. The number of students in the data set is a single, fixed value (32)."
  },
  {
    question: 
      `<p>A burger joint sells burgers for $5.00, and customers can choose from the following options:</p>
      <ul class="bullet-list">
        <li>Add cheese for an additional $0.25</li>
        <li>Type of bun: sesame or pretzel</li>
        <li>Add bacon for an additional $0.75</li>
      </ul>
      <p>Which of the following is a <strong>quantitative</strong> variable?</p>
    `,
    choices: [
      "Addition of cheese",
      "Type of Bun",
      "Addition of bacon",
      "The total cost of the burger"
    ],
    correctAnswer: 3,
    hint: "A quantitative variable is something you can measure numerically.",
    explanation: "Choice D is correct. A quantitative variable is one that takes on numerical values for a measured or counted quantity. The total cost of the burger is a quantitative variable since it may be different numerical values representing the cost of each burger. The total cost of a burger could be $5.00 (plain burger only), $5.25 (burger with cheese), or $5.75 (burger with bacon). Note: the $0.25 or $0.75 for adding an extra topping is not a quantitative variable because the cost remains fixed."
  },
  {
    question: 
      `<p>The following table shows data collected about the thirty-third through fortieth presidents of the United States. All variables reported in the table are categorical.</p>
        <img src="presidenttablestats.png" alt="President Data Table" class="question-image" />
      <p>Which of the variables in the table could have been reported in a way that it would be classified as quantitative?</p>
    `,
    choices: [
      "Political Party",
      "Age at inauguration",
      "Eye Color",
      "Dominant hand"
    ],
    correctAnswer: 1,
    hint: "A quantitative variable can be measured numerically.",
    explanation: "Choice B is correct. Age at inauguration could have been measured in number of years."
  },
 {
    question: 
      `<p>Students in a class were asked to choose their favorite school subject. The following frequency table summarizes the responses.</p>
         <img src="https://i.ibb.co/Wpy1vJLC/favoritesubjectstats.png" alt="President Data Table" class="question-image" />
      <p>Which of the following statements is supported by the frequency table?</p>
    `,
    choices: [
      "More students choose math as their favorite subject than the combined number of students who chose English and science.",
      "Fewer students chose math as their favorite subject than the combined number of students who chose science and social studies.",
      "Less than half of the students chose math as their favorite subject.",
      "Seventy percent of the students chose math as their favorite subject."
    ],
    correctAnswer: 2,
    hint: "A quantitative variable can be measured numerically.",
    explanation: "Choice C is correct. Thirty-five percent of the students chose math as their favorite subject. 7/(7+5+4+2+2) x 100= 35%"
  },
{
    question: 
      `<p>A group of employees at a company were asked to name their favorite color. The responses are shown in the following frequency table.</p>
        <img src="favoritecolorstats.png" alt="Color Data Table" class="question-image" />
      <p>Which of the following statements is supported by the frequency table?</p>
    `,
    choices: [
      "Twice as many employees chose blue as chose red.",
      "More employees chose purple than any other color.",
      "The combined number of employees who chose green and yellow is greater than the number of employees who chose purple.",
      "The total number of employee responses is 80."
    ],
    correctAnswer: 0,
    hint: "Look at the table.",
    explanation: "Choice A is correct. The number of employees who chose red is 15, and 30 employees chose blue. Since 30 is twice of 15, choice A is supported by the data in the table"
  },
 {
    question: 
      `<p>The following relative frequency table shows reasons given by high school students for their last absence from school.</p>
        <img src="absencestats.png" alt="President Data Table" class="question-image" />
      <p>Which of the following statements is NOT supported by the relative frequency table?</p>
    `,
    choices: [
      "More than half the students were absent because of illness.",
      "The reason given the least number of times was did not finish assignment.",
      "More than one-third of students were absent because of oversleeping or college visits.",
      "Only 7 students were absent because they did not finish an assignment"
    ],
    correctAnswer: 3,
    hint: "Look at the frequency table. And also, what information is missing?",
    explanation: "Choice D is correct. The proportion of students who gave a reason of did not finish assignment is 0.07. In order to find the number of students that gave this reason, we need to calculate 0.07T. However, this number cannot be determined because T is not known."
  },
 {
    question: 
      `<p>Residents from five districts of a city were asked whether they were in favor of a city proposal to create new playgrounds in local parks. The following bar chart shows the relative frequency in each district of those who responded that they were in favor of the proposal.</p>
        <img src="bikelanesstats.png" alt="President Data Table" class="question-image" />
      <p>Which of the following statements is supported by the bar chart?</p>
    `,
    choices: [
      "District 2 has the greatest number of residents who are in favor of the proposal.",
      "District 2 has the greatest percentage of residents who are in favor of the proposal.",
      "All districts show at least 60% of residents in favor of the proposal.",
      "In 3 districts, less than half of the residents were in favor of the proposal."
    ],
    correctAnswer: 1,
    hint: "A quantitative variable can be measured numerically.",
    explanation: "Choice B is correct. The bars represent percentages, and District 2 has the highest bar at around 71%."
  },
     {
    question: 
      `<p>The following bar chart shows the average price per gallon of gasoline for each month in 2005.</p>
        <img src="gallon.png" alt="Gasoline Gallon Bar Chart" class="question-image" />
      <p>Which of these statements is not supported by the bar chart?</p>
    `,
    choices: [
      "The gas price was highest in June and October.",
      "The gas price increased each month from January through June.",
      "All months had gas prices greater than $1.50 per gallon.",
      "The gas price was lowest in February."
    ],
    correctAnswer: 3,
    hint: "Look at the height of the bars.",
    explanation: "Choice D is correct. The statement in choice D is not supported by the bar chart. January has the lowest bar in the bar chart, not February."
  },
     {
    question: 
      `<p>The following bar chart shows the number of wins for four high-school soccer teams. Each team played 12 games.</p>
        <img src="team.png" alt="Team Bar Chart" class="question-image" />
      <p>Which of the following statements is not supported by the bar chart?</p>
    `,
    choices: [
      "Team A won 75% of its games.",
      "Team B won 60% of its games.",
      "Team C won 2 fewer games than Team A.",
      "Team D won less than half its games."
    ],
    correctAnswer: 1,
    hint: "Try to find the relative frequency using the information in the bar chart.",
    explanation: "Choice B is correct. The statement in choice B is not supported by the bar chart. Team B won 6 games, and 6 out of 12 is 50%, not 60%."
  },
     {
    question: 
      `<p>The following table shows the numbers of students in grades 7 and 8 at a middle school who are participating in extracurricular activities.</p>
        <img src="band.png" alt="Band table" class="question-image" />
      <p>Which of the following statements is supported by the bar chart?</p>
    `,
    choices: [
      "Each activity has more grade 8 students than grade 7 students.",
      "The total number of grade 7 students is greater than the total number of grade 8 students.",
      "The activity with the greatest number of students is chorus.",
      "The number of students in band is less than the number of students in the chess club."
    ],
    correctAnswer: 2,
    hint: "Find the totals of each category.",
    explanation: "Choice C is correct because the total number of students in chorus is 42, which is greater than the other totals."
  },
     {
    question: 
      `<p>Just before graduation, a random sample of high school seniors were asked what their plans were for the coming year. A year after graduation, those same individuals were asked what their main activity was in the year since graduation. Their responses are shown in the following bar chart.</p>
        <img src="college.png" alt="Collge bar chart" class="question-image" />
      <p>Which of the following statements is supported by the bar chart?</p>
    `,
    choices: [
      "The percentage of students who selected Work as their main activity increased after graduation.",
      "The percentage of students who selected College as their main activity increased after graduation.",
      "After graduation, the percentage of students who selected College as their main activity was twice the percentage of those who selected Work as their main activity.",
      "Before graduation, the percentage of students who selected Tech School as their main activity was greater than the percentage who selected Work as their main activity."
    ],
    correctAnswer: 0,
    hint: "A quantitative variable can be measured numerically.",
    explanation: "Choice A is correct. The bars for work increased from below 0.3 to above 0.3."
  },
     {
    question: 
      `<p>Which of the following variables for data about a swim team is a discrete variable?</p>
    `,
    choices: [
      "The height of a team member",
      "The time recorded for a race by a team member.",
      "The weight of a team member.",
      "The number of times a team member finished first in a race."
    ],
    correctAnswer: 3,
    hint: "A discrete variable takes on a countable number of values that are finite",
    explanation: "Choice D is correct. The number of times that a team member finishes is a count, and therefore, is a discrete number."
  },
     {
    question: 
      `<p>The traffic engineer for a large city is conducting a study on traffic flow at a certain intersection near the city administration building. The engineer will collect data on different variables related to the intersection each day for ten days. Of the following variables, which will be measured using continuous data?</p>
    `,
    choices: [
      "The number of cars passing through the intersection in one hour.",
      "The number of bicyclists crossing the intersection in one hour.",
      "The number of minutes it takes for a car to get from the intersection to the administration building.",
      "The number of food trucks that park within four blocks of the intersection."
    ],
    correctAnswer: 2,
    hint: "A continuous variable takes on many values that cannot be counted and are basically infinite.",
    explanation: "Choice C is correct. The number of minutes is a continuous variable because between any two minutes, fractions of a minute can always be recorded."
  },
     {
    question: 
      `<p>The following table shows the number of miles a hiker walked on a trail each day for 6 days.</p>
        <img src="https://i.ibb.co/4ZWHKck1/Screen-Shot-2025-08-23-at-10-27-58-PM.png" width="400">
      <p>What was the mean number of miles the hiker walked for the 6 days?</p>
    `,
    choices: [
      "3.5",
      "8.2",
      "7.4",
      "6.5"
    ],
    correctAnswer: 3,
    hint: "Mean is the sum of all the values in the data set divided by the total number of values in the data set.",
    explanation: "Choice D is correct. The mean number of miles is the sum of the number of miles divided by the number of values. The sum of the number of miles is 8+5+7+2+9+8=39. The number of values is 6. Therefore, 39/6 is 6.5 miles."
  },
    {
    question: 
      `<p>The following list shows the number of hoops made by a basketball team in each of 9 games.</p>
        <p>0,0,1,1,1,3,3,4,5</p>
      <p>How does the median number of hoops made compare with the mean number of hoops made?</p>
    `,
    choices: [
      "The median is equal to the mean.",
      "The median is less than the mean by 1",
      "The median is less than the mean by 2",
      "The median is greater than the mean by 2."
    ],
    correctAnswer: 1,
    hint: "Find the mean and median of the data set. Tip: enter data in STAT -> Edit -> L1 in your calculator.",
    explanation: "Choice B is correct. The median is the middle value of a data set when the data are ordered. The median is the fifth value of the ordered data set, which is equal to 1. The mean is the sum of all data values divided by the number of values, which is equal to 2. The median is less than the mean by 1."
  },
    {
    question: 
      `<p>To gather data for a statistics project, a student asked 10 friends how many hours they study the night before a test. The data is shown in the following list.</p>
        <p>7,6,5,9,3,4,7,9,5,8</p>
      <p>What is the interquartile range (IQR) of the number of hours each friend studies shown in the list??</p>
    `,
    choices: [
      "3 hours",
      "6 hours",
      "4 hours",
      "6.3 hours"
    ],
    correctAnswer: 0,
    hint: "To find the 1st and 3rd quartile, find the 2nd quartile (AKA the median) first. The median will separate the data into two halves. Find the median of the lower half of the data for the 1st quartile. Find the median of the upper half of the data for the 3rd quartile.",
    explanation: "Choice A is correct. For the ordered set of data, the 3rd quartile is 8 and the first quartile is 5. The IQR is the difference of 3."
  },
    {
    question: 
      `<p>The time, in minutes, it took each of 11 students to complete a puzzle was recorded and is shown in the following list.</p>
         <p>9,17,20,21,27,29,30,31,32,35,58</p>
      <p>One of the students who completed the puzzle claimed that there were two outliers in the data set. Based on the 1.5 x !QR rule for outliers, is there evidence to support the student's claim?</p>
    `,
    choices: [
      "No, there is only one outlier at 9 minutes.",
      "Yes, there are two outliers. One outlier is 9 minutes and the other is 58 minutes.",
      "No, there is only one outlier at 58 minutes.",
      "No, there are no outliers."
    ],
    correctAnswer: 2,
    hint: "An outlier is greater than Q3 + 1.5(IQR) OR less than Q1-1.5(IQR)",
    explanation: "Choice C is correct. There is one outlier, 58, since it is more than 1.5 IQRs above the 3rd quartile, and all the other data values are within 1.5IQRs of either the first or thrid quartile."
  },
    {
    question: 
      `<p>The distribution of 29 salaries at a small company has mean $35,000 and standard deviation $2,000. Suppose the company hires a 30th employee at a salary of $120,000. Which of the following claims about the new salary distribution is supported?</p>
<ul class="bullet-list">
        <li>I. The median is not likely to change.</li>
        <li>II. The range is not likely to change.</li>
        <li>III. The mean is likely to increase.</li>
</ul>
    `,
    choices: [
      "I only.",
      "III only.",
      "I and III only.",
      "I, II, and III."
    ],
    correctAnswer: 2,
    hint: "The median is resistant to outliers, the mean is not resistant to outliers, the range is not resistant to outliers.",
    explanation: "Choice D is correct.The new salary of $120,000 is an outlier since it is far above the rest of the data. The median is resistant to outliers, so it is unlikely to change, and the mean is not resistant to outliers, so it is likely to change. The range is not resistant to outliers, so it will likely change."
  },
    {
    question: 
      `<p>The following boxplot summarizes the heights of a group of people who participate in a weekend biking club.</p>
        <img src="https://i.ibb.co/HD8X4pKN/Screen-Shot-2025-08-23-at-10-34-18-PM.png" width="400">
      <p>Which of the following statements is supported by the boxplot?</p>
    `,
    choices: [
      "The mean height is 67 inches.",
      "Approximately 25% of the people have a height greater than 62 inches.",
      "Approximately 50% of the people have a height between 62 inches and 70 inches.",
      "The number of people with height at least 67 inches is less than the number of people with height at most 67 inches."
    ],
    correctAnswer: 2,
    hint: "Look at the box plot.",
    explanation: "Choice C is correct. Each section of the boxplot is 25% of the data. The interquartile range accounts for about 50% of the data. The first quartile is located at 62 and the third quartile is located at 70. Therefore, approximately 50% of the people have a height between 62 inches and 70 inches."
  }, 
    {
    question: 
      `<p>In Colorado in August, the distribution of daily high temperature is approximately normal with mean 86 degrees Fahrenheit. Approximately 95% of all daily high temperatures are between 83 degrees Fahrenheit and 89 degrees Fahrenheit. What is the standard deviation of the distribution?</p>
    `,
    choices: [
      "1 degree Fahrenheit",
      "1.5 degrees Fahrenheit",
      "2 degrees Fahrenheit",
      "2.5 degrees Fahrenheit"
    ],
    correctAnswer: 1,
    hint: "Think about the empirical rule.",
    explanation: "Choice B is correct. The empirical rule states that approximately 95% of the observations in a data set that is approximated by a normal curve will lie within 2 standard deviations of the mean. Since 95% of all daily high temperatures are between 83 degrees Fahrenheit and 89 degrees Fahrenheit, the interval from 83 degrees Fahrenheit to 89 degrees Fahrenheit has a width of 4 standard deviations (2 above the mean and 2 below the mean). So 1 standard deviation is (89-83)/4 degrees Fahrenheit, which is equal to 1.5 degrees Fahrenheit."
  },  
    {
    question: 
      `<p>Which of the following can be reasonably modeled by a normal distribution?</p>
    `,
    choices: [
      "The favorite colors of students in an art class.",
      "The heights of roses that were all planted on the same day.",
      "The percent of employees from a company who attended a company retreat.",
      "The average number of pets of all students at a particular middle school."
    ],
    correctAnswer: 1,
    hint: "Only continuous data can be modeled by a normal distribution.",
    explanation: "Choice B is correct. The heights of roses are numeric and continuous variables, with a distribution that is typically symmetrically grouped around the mean with very few heights that are much larger or smaller than the mean."
  }, 
    {
    question: 
      `<p>The distribution of the number of pizzas sold at a pizzeria each day is approximately normal with mean 478 pizzas and standard deviation 64 pizzas. Which of the following is closest to the proportion of pizzas sold greater than 350?</p>
    `,
    choices: [
      "0.023",
      "0.046",
      "0.977",
      "0.954"
    ],
    correctAnswer: 2,
    hint: "Find the z-score first.",
    explanation: "Choice C is correct. The z-score can be found using (350-478)/64 = -2. The proportion can be found on a calculator. 2nd VARS-> normalcdf-> normalcdf(-2, 10000000, 0, 1)= 0.977"
  },
    {
    question: 
      `<p>The distribution of the amount of a customer’s purchase at a pet store is approximately normal, with mean $16.80 and standard deviation $1.82. Which of the following is closest to the proportion of customer purchase amounts between $15.00 and $17.00?</p>
    `,
    choices: [
      "0.19",
      "0.61",
      "0.81",
      "0.38"
    ],
    correctAnswer: 3,
    hint: "Find the z-scores first.",
    explanation: "Choice D is correct. The z-score for $15.00 can be found using (15.00-16.80)/1.82 = -0.989. The z-score for $17.00 can be found using (17.00-16.80)/1.82= 0.110. The proportion can be found on a calculator. 2nd VARS-> normalcdf-> normalcdf(-0.989, 0.110, 0, 1)= 0.38"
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