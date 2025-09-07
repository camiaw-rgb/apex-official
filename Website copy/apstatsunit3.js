const questions = [
  {
    question: `<p>Jordan is researching what percentage of local park visitors support a proposal to ban plastic bottles in the park. Which of the following is his population of interest?</p>`,
    choices: [
      "All residents in the city",
      "All employees of the parks department",
      "All visitors to the local park",
      "All environmental science students in the area"
    ],
    correctAnswer: 2,
    hint: "The population of interest refers to who the researcher is trying to learn about.",
    explanation: "Choice C is correct. Jordan is researching the opinions of local park visitors, so they are the population of interest."
},
{
    question: `<p>A sample of students will be selected from all the students at a high school. Which of the following sampling methods is <strong>least</strong> likely to produce a representative sample of the students?</p>`,
    choices: [
      "From a list of all student names, randomly select 50 names from the list for the sample.",
      "Randomly choose five classrooms in the school and use all the students in those classrooms for the sample.",
      "Divide the students into the four class years (freshman, sophomore, junior, senior) and randomly select students from each year in proportion to the number of students in each year.",
      "From a randomly chosen home basketball game, choose every tenth student who enters the gymnasium."
    ],
    correctAnswer: 3,
    hint: "Consider whether the method gives all students an equal chance of being selected.",
    explanation: "Choice D is correct. Choosing from a basketball game may overrepresent fans of basketball and underrepresent other groups of students."
},
{
    question: `<p>A zoo educator is conducting an experiment to test which of three enrichment activities (puzzle feeders, climbing structures, or scent trails) is most effective in keeping primates engaged. The educator has 60 primates and randomly assigns them to one of the three activities, with 20 primates in each group. Engagement is measured by observing how much time each primate spends interacting with the activity. What are the treatments of the experiment?</p>`,
    choices: [
      "The 60 primates",
      "The three enrichment activities",
      "The 20 primates within each group",
      "The time spent interacting with the activity"
    ],
    correctAnswer: 1,
    hint: "Treatments are what is applied to the experimental units.",
    explanation: "Choice B is correct. The treatments are the three types of enrichment activities assigned to the primates."
},
{
    question: `<p>A farmer handed out a crop satisfaction survey to customers at their market booth one afternoon. Of the 300 surveys handed out, 215 were returned. Should the results be generalized to the population of all customers of the farm?</p>`,
    choices: [
      "Yes, because the sample size is large.",
      "Yes, because only customers at the market were surveyed.",
      "Yes, because the sample was representative.",
      "No, because a random sample of all farm customers was not selected."
    ],
    correctAnswer: 3,
    hint: "Consider whether everyone had an equal chance of being selected.",
    explanation: "Choice D is correct. Since the survey was only given to market visitors and not randomly selected from all farm customers, the results should not be generalized."
},
{
    question: `<p>The manager of a small business needs to gather data on the work-from-home preferences of all 20 employees. What is the best method to use for data collection?</p>`,
    choices: [
      "A census",
      "A cluster sample",
      "A simple random sample",
      "A stratified sample"
    ],
    correctAnswer: 0,
    hint: "What method makes sense when the population is very small?",
    explanation: "Choice A is correct. Since the total number of employees is only 20, the best method is to survey everyone — a census."
},
{
    question: `<p>A company has 3,000 employees at its headquarters and 100 at a branch office. To understand employee opinions about switching to a 4-day workweek, the company plans to survey 50 employees. What is the advantage of using a stratified sample with location as strata?</p>`,
    choices: [
      "The stratified sample assures the most random selection among all methods.",
      "The stratified sample assures that the opinions of employees from both locations will be represented.",
      "The stratified sample is less expensive to implement and saves money.",
      "The stratified sample assures employees their opinions will be recorded before changes are made."
    ],
    correctAnswer: 1,
    hint: "Consider whether both locations are equally likely to be represented.",
    explanation: "Choice B is correct. Stratifying by location ensures both the headquarters and branch employees are included fairly in the sample."
},
{
    question: `<p>A scientist is studying the effects of sunlight on leaf color in a forest. However, they only collect leaves from trees on the east side of the trail. What type of bias might result from this sampling method?</p>`,
    choices: [
      "Voluntary response bias",
      "Undercoverage bias",
      "Nonresponse bias",
      "Response bias from self-reporting"
    ],
    correctAnswer: 1,
    hint: "Was any group left out of the sampling process?",
    explanation: "Choice B is correct. Since only trees on one side of the trail were sampled, undercoverage bias may occur due to the exclusion of other parts of the forest."
}, 
    {
    question: `<p>A bakery has developed two new frosting flavors, A and B, which they hope customers will prefer over the current vanilla. To test this, 50 customers are selected. Each customer tastes both flavors A and B in a randomly assigned order and indicates which they prefer. Which of the following best describes this study?</p>`,
    choices: [
      "This study is not well designed because there is no replication. Each customer tasted the flavors only once.",
      "This study is not well designed because flavors A and B are not compared with the original vanilla flavor.",
      "This study is not well designed because the sample may not have been randomly selected.",
      "This study is not well designed because each customer should taste the two new flavors in the same order."
    ],
    correctAnswer: 1,
    hint: "Think about whether the original formula was included.",
    explanation: "Choice B is correct. The study compares new flavors but lacks a control (the original vanilla), which is necessary to meet the study’s intent."
},

{
    question: `<p>Thirty-six students at a summer writing camp were randomly selected to taste test a new snack bar flavor. Each student chose between chocolate chip and salted caramel. From the sample, 20 students selected chocolate chip and 16 chose salted caramel. Each student rated the one they selected on a scale from 1 to 9. What prevents this from being a well-designed experiment?</p>`,
    choices: [
      "There was no replication because students did not try both snack bars.",
      "The treatments (snack bar flavors) were not randomly assigned to the students.",
      "A standard snack bar already sold should have been used as a control.",
      "Students should not have been randomly selected."
    ],
    correctAnswer: 1,
    hint: "Was the treatment (the snack bar flavor) assigned randomly to each student?",
    explanation: "Choice B is correct. Students selected their snack bar rather than being randomly assigned, violating experimental design."
},

{
    question: `<p>An experiment compared the durability of 2 types of seat fabric, A and B, on 3 models of buses. Thirty seats were tested: 10 from Bus Model 1, 10 from Model 2, and 10 from Model 3. Half of each model’s seats received Fabric A, the rest received Fabric B. How many experimental units are in this study?</p>`,
    choices: [
      "2",
      "3",
      "10",
      "30"
    ],
    correctAnswer: 3,
    hint: "Count the total number of units receiving a treatment.",
    explanation: "Choice D is correct. Each seat is an experimental unit, and there are 30 total."
},

{
    question: `<p>A glassware company wants to know how temperature affects the color of its glass glazes. The company uses three types of glass and wants to test four temperatures. Eight samples will be made for each glass type. What is the best experimental design?</p>`,
    choices: [
      "A completely randomized design. Randomly assign temperatures so that 6 samples are heated at each temperature.",
      "A completely randomized design. Randomly assign temperatures so that 2 samples of each glass type are heated at each temperature.",
      "A randomized block design. Randomly assign temperatures so that 6 samples are heated at each temperature.",
      "A randomized block design. Randomly assign temperatures so that 2 samples of each glass type are heated at each temperature."
    ],
    correctAnswer: 3,
    hint: "Blocking is appropriate when types of materials may respond differently.",
    explanation: "Choice D is correct. Blocking by glass type helps control for differences between glass types when studying temperature effects."
},

{
    question: `<p>To investigate the effectiveness of a stretching technique for runners, a researcher randomly selected 80 athletes recovering from leg injuries. Forty had knee injuries, 16 had ankle injuries, and 24 had shin injuries. The athletes were randomly assigned to either a new stretching method or a standard one. Which of the following best explains why a randomized block design is appropriate for this investigation?</p>`,
    choices: [
      "The 80 athletes were selected at random from all athletes recovering from injury.",
      "The sample size was greater than 30.",
      "Each athlete will be randomly assigned to a treatment.",
      "Blocking on injury type helps separate natural variability due to injury type."
    ],
    correctAnswer: 3,
    hint: "Consider the grouping of participants by a characteristic they share.",
    explanation: "Choice D is correct. Injury type is a blocking variable. Blocking helps reduce variability due to this factor by keeping it constant within groups."
},
    {
        question: `<p>Diane wanted to demonstrate which pruning technique was best for controlling the growth of certain types of shrubs. She selected ten shrubs of the same type and randomly assigned each one to receive one of ten different pruning methods. Two weeks after pruning, she measured the regrowth, in inches, of the shrubs; the pruning method that minimized regrowth was recommended as the best method. Which of the following best describes why this is not a well-designed experiment?</p>`,
        choices: [
            "The shrubs were not randomly selected.",
            "Pruning methods were not randomly assigned to shrubs.",
            "Each pruning method was used on only one shrub.",
            "Each shrub did not receive all ten pruning methods."
        ],
        correctAnswer: 2,
        hint: "Think about replication — how many times was each method used?",
        explanation: "Choice C is correct. Each pruning method was only used once, so there was no replication within treatment groups."
    },
{
    question: `<p>A researcher randomly selected 30 people to participate in a study to investigate which of two materials, A or B, used in the heels of sneakers will last longer. The researcher is considering two design types:</p>
        <ul class="bullet-list">
        <li>Randomly assign 15 participants to wear sneakers with material A on their left foot and material B on their right foot. The remaining 15 will wear B on their left and A on their right.</li>
        <li>Randomly assign 15 participants to wear sneakers with material A on both feet and 15 to wear sneakers with material B on both feet.</li>
        </ul>
        <p>Which of the following best describes each design?</p>`,
        choices: [
            "Design 1 is a completely randomized design, and design 2 is a matched pairs design.",
            "Design 1 is a matched pairs design, and design 2 is a completely randomized design.",
            "Design 1 is a matched pairs design, and design 2 is a matched pairs design.",
            "Design 1 is a completely randomized design, and design 2 is a completely randomized design."
        ],
        correctAnswer: 1,
        hint: "In which design does each subject receive both treatments?",
        explanation: "Choice B is correct. Design 1 is matched pairs since each person gets both materials; Design 2 is completely randomized."
    },
    {
        question: `<p>The two graduates with the highest GPAs from each of 14 randomly selected law schools were recruited for a study on a new prep method. One student from each school was assigned to use the new method, the other the standard method. All 28 students took the same exam. What best explains why a matched-pairs design is appropriate?</p>`,
        choices: [
            "Each graduate was randomly assigned to one method.",
            "The law schools were randomly selected.",
            "Each method served as a block.",
            "Each law school served as a block, and graduates were matched and randomly assigned."
        ],
        correctAnswer: 3,
        hint: "Think about whether there is natural pairing within the data.",
        explanation: "Choice D is correct. Each pair came from the same school, so this is matched-pairs with schools acting as blocks."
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