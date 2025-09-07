const questions = [
  {
    question: `<p>Casey wants to track how many glasses of water he drinks each day. Over the last ten days, he records the following amounts: 5, 7, 5, 6, 4, 8, 5, 6, 9, 3. What number represents the median value?</p>`,
    choices: [
      "5",
      "6",
      "7",
      "8"
    ],
    correctAnswer: 1,
    hint: "Order the numbers and find the middle value.",
    explanation: "Choice B is correct. When the values are ordered (3, 4, 5, 5, 5, 6, 6, 7, 8, 9), the middle numbers are 5 and 6. The median is the average of 5 and 6, which is 5.5, but since the question asks for a single number, we round to the middle value closer to the center: 6."
  },
  {
    question: `<p>Alexandra experienced a traumatic brain injury and afterward began to exhibit bizarre symptoms that no one had ever documented before. The best research method to study Alexandra would be</p>`,
    choices: [
      "an experiment",
      "a correlational study",
      "a case study",
      "naturalistic observation"
    ],
    correctAnswer: 2,
    hint: "Which method is best for studying rare or unique cases in depth?",
    explanation: "Choice C is correct. Alexandra’s symptoms are unique; therefore, it would be best to conduct an in-depth study of her."
  },
  {
    question: `<p>Dr. Bennett is interested in studying how different sleep schedules impact the reaction times of professional gamers. She randomly assigns a group of gamers to either a consistent sleep schedule or an inconsistent one. After three weeks, she measures their reaction times using a computer test.</p><p>Which of the following is true about Dr. Bennett’s study?</p>`,
    choices: [
      "Dr. Bennett is conducting an experiment.",
      "Dr. Bennett is conducting a case study.",
      "Dr. Bennett is using meta-analysis to test her hypothesis.",
      "Dr. Bennett is using a correlational method."
    ],
    correctAnswer: 0,
    hint: "Look at whether participants were randomly assigned to different conditions.",
    explanation: "Choice A is correct. Dr. Bennett has randomly assigned participants to two experimental conditions (consistent and inconsistent sleep schedules), making this an experiment."
  },
  {
    question: `<p>Dr. Bennett is interested in studying how different sleep schedules impact the reaction times of professional gamers. She randomly assigns a group of gamers to either a consistent sleep schedule or an inconsistent one. After three weeks, she measures their reaction times using a computer test.</p><p>Dr. Bennett found that gamers on a consistent sleep schedule had faster reaction times. Which is a prediction that can be made from these findings?</p>`,
    choices: [
      "The reaction times of non-gamers on consistent sleep schedules would be similar.",
      "The reaction times for any other type of individual on consistent sleep schedules would be similar.",
      "Gamers will make fewer mistakes on the inconsistent sleep schedule.",
      "Gamers will make more mistakes on the consistent sleep schedule."
    ],
    correctAnswer: 1,
    hint: "Think about whether results can generalize to similar cases.",
    explanation: "Choice B is correct. These results could be expected again with other types of individuals with similar routines and consistent sleep schedules."
  },
  {
    question: `<p>A manager of a company that makes self-driving cars is interested in showing that self-driving cars cause fewer accidents than traditional cars. She recruited 30 people for her study. After keeping her participants awake for 24 hours straight, she randomly assigned them to either drive a traditional car or a self-driving car. Which of the following is the most significant ethical factor that might influence the approval of this study?</p>`,
    choices: [
      "Informed consent",
      "Protection from harm",
      "Debriefing",
      "Confidentiality"
    ],
    correctAnswer: 1,
    hint: "Consider what ethical principle is violated if participants are placed in a situation where they might get physically hurt.",
    explanation: "Choice B is correct. The participants have been kept awake for hours which will cause delayed reflexes and slowed thinking needed to drive a car safely."
  },
  {
    question: `<p>Dr. Popoca studied the characteristics of individuals experiencing red-green and yellow-blue color vision deficiency. They recruited one individual with each type of color vision deficiency and assessed each person three times per week for a period of three months. They found that all of the participants in their study were left-handed. Following their research, Dr. Popoca concludes that all individuals who experience dichromatism are left-handed. Why is their conclusion inappropriate based on their research strategy?</p>`,
    choices: [
      "Dr. Popoca has assumed that correlation implies causation.",
      "Dr. Popoca’s study did not include the use of random assignment, therefore they cannot draw a conclusion about the differences between their subjects.",
      "Dr. Popoca has conducted a case study, which cannot be generalized to the population.",
      "Dr. Popoca has not operationally defined their variables."
    ],
    correctAnswer: 2,
    hint: "Think about the sample size and type of study.",
    explanation: "Choice C is correct. Their sample size is only two and results cannot be generalized to the larger population."
  },
  {
    question: `<p>Which study is a researcher who wants to draw correct cause-and-effect conclusions about the sense of smell likely to conduct?</p>`,
    choices: [
      "A case study in which the researcher records a person’s facial expressions when the person encounters different smells and then determines that when a person smells a good smell, the person smiles.",
      "A study in which 50 participants are asked to rate the degree to which different smells evoke happy memories. The researcher then determines which smells are associated with happy memories.",
      "A study in which the researcher randomly selects two groups of 30 people and exposes one group to the smell of roses and the other group to the smell of gasoline to determine whether members of the group that smelled roses act nicer to one another afterward.",
      "A study in which the researcher randomly assigns 50 people to a group that is exposed to a strong smell of roses and 50 people to a group that experiences an odor-free environment to see whether the group exposed to the strong smell of roses reports experiencing more memories."
    ],
    correctAnswer: 3,
    hint: "Cause-and-effect requires random assignment and control over variables.",
    explanation: "Choice D is correct. An experiment with random assignment and a control group allows the researcher to draw cause-and-effect conclusions, and strong smells do evoke memories from past experiences."
  },
  {
    question: `<p><img src="https://i.ibb.co/JW7tJLjj/Screen-Shot-2025-04-27-at-5-14-28-AM.png" alt="Twin Study Scatterplot" class="question-image"/></p><p>Dr. Gomez conducts research looking at similarities in identical twins. In one study, she is interested in looking at athletic ability. What do the results in the graph indicate?</p>`,
    choices: [
      "When one twin demonstrates high athletic ability, the other does not.",
      "When one twin demonstrates high athletic ability, so does the other twin.",
      "When one twin demonstrates high athletic ability, the other twin sometimes does and sometimes does not.",
      "When one twin demonstrates high athletic ability, it causes the other twin to have high athletic ability as well."
    ],
    correctAnswer: 1,
    hint: "Look at the direction of the dots in the scatterplot.",
    explanation: "Choice B is correct. The results are positively correlated."
  },
  {
    question: `<p>Researchers seek to examine the influence of screen time on teenagers' sleep quality and attention. They gather a representative sample of participants aged 13 to 19 years old with no prior history of sleep disorders. Each participant logs their screen time daily. After three weeks, participants complete sleep and attention tests to evaluate changes. Which of the following research methods is being used in this study?</p>`,
    choices: [
      "A naturalistic observation",
      "A correlational study",
      "An experiment",
      "A case study"
    ],
    correctAnswer: 2,
    hint: "Think about whether there is manipulation of an independent variable.",
    explanation: "Choice C is correct. An experimental study involves manipulating and controlling the screen time variable to observe its effect on sleep quality and attention scores."
  },
  {
    question: `<p>Two researchers are interested in the social skills by people with synesthesia to perceive color. Researcher A interviews people with this disorder, and Researcher B creates a survey with a dozen questions that the participants answer using a numeric scale. Which of the following is true about this research scenario?</p>`,
    choices: [
      "Both researchers are using qualitative measures.",
      "Researcher A is using a quantitative measure.",
      "Researcher B is using a qualitative measure.",
      "Researcher B is using a quantitative measure."
    ],
    correctAnswer: 3,
    hint: "Think about whether numeric ratings are considered qualitative or quantitative data.",
    explanation: "Choice D is correct. The numeric ratings that the participants provide are considered a quantitative measure."
  },
    {
    question: `<p>A study was conducted to determine the power of a new chemical to increase the quality of olfactory sensations in humans. Participants were asked to rate the quality of a chocolate bar, before and after inhaling the chemical on a scale of 1 to 10, with 1 meaning low quality and 10 meaning high quality. Analysis of the data showed that the difference in perceived quality of the chocolate bar before and after exposure to the chemical was statistically significant.</p>
    <p><img src="https://i.ibb.co/6cR9nZy/Screen-Shot-2025-04-27-at-5-16-35-AM.png" alt="Perceived Quality Table" class="question-image"/></p>
    <p>If these data were plotted on a graph, what percent of the scores for the difference in perceived quality of the chocolate bar are within 2.29 and 3.71?</p>`,
    choices: [
      "50",
      "68",
      "95",
      "99.7"
    ],
    correctAnswer: 1,
    hint: "Think about what percentage falls within one standard deviation on a normal curve.",
    explanation: "Choice B is correct. When referring to the normal curve, 68% of scores occur within one standard deviation above and below the mean. (Mean = 3, SD = 0.71)."
  },
    {
    question: `<p>Researchers studying the effects of a new workout supplement selected 100 athletes with moderate to intense training routines. Fifty participants were randomly placed into either an experimental condition that received the supplement or a control group that continued their usual diet. The study lasted for ten weeks, after which members of both groups completed a performance test to assess their athletic endurance. Which of the following best explains the operational definition of the dependent variable in this study?</p>`,
    choices: [
      "The group that received the new supplement.",
      "The group that continued their usual diet.",
      "How the participants were randomly placed into groups.",
      "The score on the performance test."
    ],
    correctAnswer: 3,
    hint: "Operational definitions describe exactly how a variable is measured.",
    explanation: "Choice D is correct. The dependent variable is the outcome being measured in the study, and the operational definition specifies how it is assessed. Here, athletic endurance is operationalized through the score on the performance test."
  },
  {
    question: `<p>A sample of high school students is given high amounts of energy drinks daily to determine if it affects their sleep quality. Which of the following is an ethical issue in this study?</p>`,
    choices: [
      "There was no random assignment.",
      "Deception is not allowed in psychological research.",
      "There is possible long-term harm to the students.",
      "High school students are not a random sample."
    ],
    correctAnswer: 2,
    hint: "Think about whether participants could be harmed by the procedure.",
    explanation: "Choice C is correct. It is important that informed consent is obtained, especially when there is a potential for long-term effects on participants. An IRB would need to review the study to determine if the potential benefit outweighs the risks to the participants."
  },
  {
    question: `<p>Dr. Jones conducted a study in which he surveyed participants and compared their reported levels of physical activity to their measures of brain plasticity. Dr. Jones concludes that higher levels of physical activity cause a greater degree of neuroplastic changes in the brain. He plans to publish his findings. What mistake is Dr. Jones making in his research conclusion?</p>`,
    choices: [
      "Dr. Jones’s study was correlational, so it cannot generate a causal conclusion.",
      "Dr. Jones did not fully debrief participants of his findings at the conclusion of the study.",
      "Dr. Jones plans to publish his research findings without peer review.",
      "Dr. Jones did not operationally define how he measured levels of physical activity."
    ],
    correctAnswer: 0,
    hint: "Can correlational studies determine causality?",
    explanation: "Choice A is correct. This study is correlational; therefore, it cannot generate causal conclusions."
  },
  {
    question: `<p>Dr. Miller believes cell phone usage affects short-term memory ability. He randomly selected 20 male students from his university to participate and gave them a survey. Participants were asked a series of questions about how often they use their cell phone and whether they recalled information about world events. The data from the survey is presented in the graph below.</p>
    <p><img src="https://i.ibb.co/zW9rX3wq/Screen-Shot-2025-04-27-at-5-43-50-AM.png" alt="Cell Phone Usage Scatterplot" class="question-image"/></p>
    <p>Which of the following is an operational definition for short-term memory used in this study?</p>`,
    choices: [
      "Number of hours spent on a cell phone",
      "Number of correct details remembered about world events",
      "Number of participants surveyed in the study",
      "Number of data points in the graph"
    ],
    correctAnswer: 1,
    hint: "Which variable actually measures short-term memory ability?",
    explanation: "Choice B is correct. The operational definition for short-term memory in this study is the number of correct details remembered about world events."
  },
  {
    question: `<p>Dr. Miller believes cell phone usage affects short-term memory ability. He randomly selected 20 male students from his university to participate and gave them a survey. Participants were asked a series of questions about how often they use their cell phone and whether they recalled information about world events. The data from the survey is presented in the graph below.</p>
    <p><img src="https://i.ibb.co/zW9rX3wq/Screen-Shot-2025-04-27-at-5-43-50-AM.png" alt="Cell Phone Usage Scatterplot" class="question-image"/></p>
    <p>When Dr. Miller sees that the results yield a strong negative correlation coefficient, she tells a colleague that she knew that would be the result all along. Which of the following cognitive biases is Dr. Miller using when she speaks to her colleague?</p>`,
    choices: [
      "Confirmation bias",
      "Hindsight bias",
      "Overconfidence",
      "Sunk-cost fallacy"
    ],
    correctAnswer: 1,
    hint: "Which bias involves thinking you predicted an outcome after already seeing it?",
    explanation: "Choice B is correct. Dr. Miller is committing hindsight bias. She thinks she knew the outcome all along."
  },
  {
    question: `<p>Mr. Flores is trying to convince his students that there are more effective ways to study. He has his students use two different strategies to remember a list of 20 random words over two consecutive weeks. During week one, the students repeat the words 5 times, and during week two, they create an analogy for each word based on its definition. The results of the study were posted on his classroom door as proof of how students should study.</p>
    <p><img src="https://i.ibb.co/wNZBHycz/Screen-Shot-2025-04-27-at-5-47-04-AM.png" alt="Study Results Table" class="question-image"/></p>
    <p>Based on the information presented in the scenario, which of the following ethical procedures did Mr. Flores violate?</p>`,
    choices: [
      "Mr. Flores did not use random assignment with the groups.",
      "Mr. Flores should avoid using his own students in research.",
      "Mr. Flores should have kept the students’ results anonymous.",
      "Mr. Flores may have caused psychological harm to the students."
    ],
    correctAnswer: 2,
    hint: "Think about participant privacy.",
    explanation: "Choice C is correct. Publicly posting the students’ names violates the ethical principle of privacy and anonymity."
  },
  {
    question: `<p>Dr. Barry conducted a study in which participants were put into a driving simulator that mimicked the experience of driving a car on the highway. Participants were split into three groups:</p>
    <ul>
      <li>The Silence condition, where participants drove in silence with no external distractions.</li>
      <li>The Radio condition, where participants listened to the radio while driving and were told they would be asked questions about what they heard after.</li>
      <li>The Cell Phone condition, where participants received text messages every 90 seconds and were told they would be asked questions about the messages after.</li>
    </ul>
    <p><img src="https://i.ibb.co/5XP24HbV/Screen-Shot-2025-04-27-at-5-49-02-AM.png" alt="Driving Simulator Reaction Time Graph" class="question-image"/></p>
    <p>What conclusion could the researchers best draw from the results collected in the study?</p>`,
    choices: [
      "Cell phones can lead to longer reaction times but having the radio on is equal to driving in silence.",
      "Driving in silence impairs driving more than having some kind of background noise or activity.",
      "Listening to the radio does impair a driver’s responsiveness, but not as much as paying attention to a cell phone.",
      "Listening to the radio while driving doesn’t impact driving ability as long as the driver isn’t changing the station."
    ],
    correctAnswer: 2,
    hint: "Which distraction seems to have the strongest negative effect?",
    explanation: "Choice C is correct. Both the Radio and Cell Phone conditions had longer response times than the Silence condition, with the Cell Phone condition having even longer response times than the Radio condition."
  },
  {
    question: `<p>A corporation created what they referred to as a “creativity challenge” to give to people who are applying for design internships at their company, which produces marketing campaigns. The assessment asked questions about popular culture, art, and entertainment trends that occurred in the United States. Which of the following might explain why the assessment results did not give the company a diverse pool of final candidates?</p>`,
    choices: [
      "The assessment lacked reliability by only asking about United States cultural and entertainment topics.",
      "The assessment lacked validity by only asking about United States cultural and entertainment topics.",
      "The assessment lacked standardization by only asking about United States cultural and entertainment topics.",
      "The assessment lacked metacognition by only asking about United States cultural and entertainment topics."
    ],
    correctAnswer: 1,
    hint: "Validity relates to whether an assessment measures what it claims to measure.",
    explanation: "Choice B is correct. Validity refers to how well an assessment measures what it is supposed to measure. Because the challenge only asked about United States cultural and entertainment topics, it only identified individuals familiar with U.S. trends."
  },
  {
    question: `<p>Dr. Kim wants to measure levels of creative thinking in the participants in his study. He presents an ambiguous object and records how long it takes for the participants to come up with at least six unique ways to use each object. The data in the graph represent the time and the number of participants who completed the six responses within that time range.</p>
    <p><img src="https://i.ibb.co/R4kLfn1H/Screen-Shot-2025-04-27-at-5-50-51-AM.png" alt="Creativity Study Table" class="question-image"/></p>
    <p>Which of the following best represents the measures of central tendency in this data set?</p>`,
    choices: [
      "The mean will be higher than the mode",
      "The mean, mode, and median are all the same",
      "The results will be statistically significant",
      "The median will be higher than the mean"
    ],
    correctAnswer: 0,
    hint: "Are there outliers that could affect the average?",
    explanation: "Choice A is correct. There are a few outliers on the high end of the scale, which will pull the mean up but will not change the mode."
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