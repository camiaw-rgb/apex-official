const questions = [
  {
    question: `<p>Which branch of psychology is most directly concerned with the study of how people think about, influence, and relate to one another?</p>`,
    choices: [
      "personality psychology",
      "clinical psychology",
      "experimental psychology",
      "social psychology"
    ],
    correctAnswer: 3,
    hint: "This field explores behavior in group contexts, attitudes, and interpersonal dynamics.",
    explanation: "Social psychology focuses on how individuals think about, influence, and relate to others. It examines behavior in social settings, including topics like conformity, persuasion, and group behavior."
  },
  {
    question: `<p>According to Fritz Heider's attribution theory, people tend to attribute others' behavior either to their</p>`,
    choices: [
      "biological motives or their psychological motives.",
      "abilities or their effort.",
      "heredity or their environment.",
      "dispositions or their situations."
    ],
    correctAnswer: 3,
    hint: "This theory separates explanations into internal traits and external circumstances.",
    explanation: "Attribution theory describes how people explain behavior by attributing it either to internal factors (dispositions) or external factors (situations)."
  },
  {
    question: `<p>Jordan claims that his coworker's accident at the factory happened because she was being reckless. His explanation provides an example of</p>`,
    choices: [
      "the foot-in-the-door phenomenon.",
      "ingroup bias.",
      "a dispositional attribution.",
      "deindividuation."
    ],
    correctAnswer: 2,
    hint: "Blaming the person’s character instead of external conditions points to this type of attribution.",
    explanation: "A dispositional attribution is when someone explains another's behavior as being due to internal personality traits rather than external circumstances."
  },
  {
    question: `<p>Marcus figured his friend arrived late to their study group because of train delays. His conclusion best illustrates</p>`,
    choices: [
      "the reciprocity norm.",
      "a dispositional attribution.",
      "the bystander effect.",
      "a situational attribution."
    ],
    correctAnswer: 3,
    hint: "This type of attribution focuses on the influence of external circumstances on behavior.",
    explanation: "A situational attribution involves explaining someone's actions by pointing to external events or conditions, such as traffic or bad weather."
  },
    {
    question: `<p>The fundamental attribution error is most likely to lead observers to conclude that unemployed people</p>`,
    choices: [
      "have parents who provided poor models of social responsibility.",
      "attended schools that provided an inferior education.",
      "are victims of discrimination.",
      "are irresponsible and unmotivated."
    ],
    correctAnswer: 3,
    hint: "This cognitive bias emphasizes internal traits more than external influences.",
    explanation: "The fundamental attribution error leads people to blame individuals’ character or motivation while overlooking situational factors."
  },
  {
    question: `<p>Instead of providing arguments in favor of a political candidate, ads may build political support by associating pictures of the candidate with emotion-evoking music and images. This strategy best illustrates</p>`,
    choices: [
      "informational social influence.",
      "peripheral route persuasion.",
      "deindividuation.",
      "central route persuasion."
    ],
    correctAnswer: 1,
    hint: "This technique relies more on feelings and presentation than on actual arguments.",
    explanation: "Peripheral route persuasion uses surface-level cues like images, music, or charisma rather than content-based reasoning to change attitudes."
  },
  {
    question: `<p>Priya attended a seminar led by an activist she initially disagreed with. The speaker was passionate and looked directly at Priya during the talk. Later, she found herself reconsidering her initial judgment. This change in view seems to be influenced by incidental cues and is known as</p>`,
    choices: [
      "peripheral route persuasion.",
      "central route persuasion.",
      "cognitive dissonance.",
      "normative social influence."
    ],
    correctAnswer: 0,
    hint: "Charisma, tone, or visuals often influence beliefs more than facts in this type of persuasion.",
    explanation: "Peripheral route persuasion changes opinions through incidental cues rather than logical content."
  },
  {
    question: `<p>After watching an in-depth presentation about the effects of urban pollution, Amy—once doubtful—reconsidered her stance and changed her mind. This pathway to attitude change is referred to as</p>`,
    choices: [
      "normative social influence.",
      "the reciprocity norm.",
      "central route persuasion.",
      "the foot-in-the-door phenomenon."
    ],
    correctAnswer: 2,
    hint: "This route relies on thoughtful evaluation of evidence and logic.",
    explanation: "Central route persuasion leads to lasting attitude change because it is based on analysis of strong arguments and evidence."
  },
  {
    question: `<p>A tech rep asks Jamie to try a free app trial. Later, Jamie is encouraged to buy a one-month subscription, and eventually a full year. This tactic demonstrates effective use of</p>`,
    choices: [
      "the bystander effect.",
      "the social responsibility norm.",
      "deindividuation.",
      "the foot-in-the-door phenomenon."
    ],
    correctAnswer: 3,
    hint: "A small agreement can lead to larger commitments over time.",
    explanation: "The foot-in-the-door phenomenon shows how agreeing to a small request increases the chance of agreeing to a larger one later."
  },
{
    question: `<p>Jada disagrees with her classmates on climate policy. According to Asch's conformity studies, Jada is MOST likely to conform to her classmates' opinion during a discussion if she</p>`,
    choices: [
      "does not have to reveal his personal opinion at the close of the class discussion.",
      "verbally expresses his own unique opinion early in the class discussion.",
      "believes the rest of the class is unanimous in their position.",
      "has a high level of self-esteem."
    ],
    correctAnswer: 2,
    hint: "Unanimous agreement among others increases the likelihood of yielding to pressure.",
    explanation: "Asch's conformity studies showed people are more likely to conform when everyone else agrees."
  },
  {
    question: `<p>Amara postponed her flight after watching a weather report predicting dangerous storms. Her decision best illustrates the impact of</p>`,
    choices: [
      "the reciprocity norm.",
      "normative social influence.",
      "informational social influence.",
      "social facilitation."
    ],
    correctAnswer: 2,
    hint: "Credible external information can strongly shape decisions.",
    explanation: "Informational social influence occurs when we adjust behavior based on others’ knowledge or expertise."
  },
  {
    question: `<p>Liam dislikes formalwear but wears a suit to his friend’s wedding to avoid criticism. His behavior highlights the importance of</p>`,
    choices: [
      "normative social influence.",
      "social facilitation.",
      "the mere exposure effect.",
      "the reciprocity norm."
    ],
    correctAnswer: 0,
    hint: "Desire for social approval can shape our choices.",
    explanation: "Normative social influence refers to changing behavior to fit in or avoid disapproval."
  },
  {
    question: `<p>Participants in the Milgram obedience studies were ordered to</p>`,
    choices: [
      "pretend to give an incorrect answer to a simple question.",
      "deliver electric shocks to a learner for giving incorrect answers.",
      "participate in a team tug-of-war by pulling on a rope as hard as they could.",
      "write an essay supporting a position they didn't believe in."
    ],
    correctAnswer: 1,
    hint: "This study involved participants playing the role of 'teachers' under pressure.",
    explanation: "Milgram’s study revealed high levels of obedience to authority, even when actions caused distress."
  },
  {
    question: `<p>The results of Milgram's initial obedience experiment were surprising because</p>`,
    choices: [
      "the “teachers” actually enjoyed shocking another person.",
      "the “teachers” were more obedient than predicted.",
      "the “learners” obediently accepted painful shocks without any protest.",
      "the “learners” made so few learning errors under stressful circumstances."
    ],
    correctAnswer: 1,
    hint: "Participants followed through with harmful actions far more often than anticipated.",
    explanation: "Many participants delivered shocks well beyond expected levels, surprising researchers."
  },
  {
    question: `<p>According to Milgram, the most fundamental lesson to be learned from his study of obedience is that</p>`,
    choices: [
      "people are naturally predisposed to be hostile and aggressive.",
      "even ordinary people, who are not usually hostile, can become agents of destruction in order to be obedient.",
      "we are most likely to conform to the opinions of others when faced with a unanimous opinion.",
      "people value their freedom and react negatively when they feel they are being coerced to do something."
    ],
    correctAnswer: 1,
    hint: "The study showed that average people can follow harmful orders.",
    explanation: "Milgram concluded that ordinary people can carry out extreme actions under authoritative pressure."
  },
  {
    question: `<p>The gradually escalating levels of destructive obedience in the Milgram experiments best illustrate one of the potential dangers of</p>`,
    choices: [
      "the bystander effect.",
      "social facilitation.",
      "the foot-in-the-door phenomenon.",
      "the fundamental attribution error."
    ],
    correctAnswer: 2,
    hint: "Small commitments can lead to increasingly intense actions.",
    explanation: "The foot-in-the-door phenomenon was evident in the way participants gradually increased shock levels."
  },
  {
    question: `<p>According to social facilitation phenomenon, the presence of observers affect a person's performance in which way?</p>`,
    choices: [
      "It improves performance on poorly learned tasks and hinders a person's performance on well-learned tasks.",
      "It improves performance on easy tasks and hinders a person's performance on difficult tasks.",
      "It improves performance on unenjoyable tasks and hinders a person's performance on enjoyable tasks.",
      "It improves performance on physical tasks and hinders a person's performance on mental tasks."
    ],
    correctAnswer: 1,
    hint: "This theory explains how performance changes depending on task difficulty and audience.",
    explanation: "Social facilitation suggests people perform better on simple tasks and worse on hard ones when observed."
  },
  {
    question: `<p>After a music festival ended abruptly, attendees began tossing items and damaging the stage. This behavior is best understood in terms of</p>`,
    choices: [
      "the just-world phenomenon.",
      "obedience.",
      "social facilitation.",
      "deindividuation."
    ],
    correctAnswer: 3,
    hint: "People may lose self-awareness in crowds.",
    explanation: "Deindividuation occurs when people in groups feel anonymous and behave irrationally."
  },
  {
    question: `<p>Three coworkers believe remote work has made jobs too easy. After discussing it, they become even more confident in that belief. This is an example of</p>`,
    choices: [
      "social facilitation.",
      "deindividuation.",
      "the fundamental attribution error.",
      "group polarization."
    ],
    correctAnswer: 3,
    hint: "Group discussions often amplify shared opinions.",
    explanation: "Group polarization occurs when group discussions strengthen the prevailing views of its members."
  },
 {
    question: `<p>A business CEO of a large company who welcomes a variety of opinions from subordinates and invites experts' critiques of her company's developing plans is most likely to avoid</p>`,
    choices: [
      "social facilitation.",
      "superordinate goals.",
      "groupthink.",
      "social loafing."
    ],
    correctAnswer: 2,
    hint: "This phenomenon occurs when a group prioritizes harmony over realistic decision-making.",
    explanation: "Groupthink occurs when the desire for consensus overrides the consideration of alternative ideas. Encouraging dissent reduces this risk."
  },
  {
    question: `<p>Norms are best described as</p>`,
    choices: [
      "rules for socially acceptable behavior.",
      "personality traits we inherit from our parents.",
      "a person's characteristic emotional reaction to stress.",
      "buffer zones we like to maintain between ourselves and others."
    ],
    correctAnswer: 0,
    hint: "These guide how people are expected to behave in different settings.",
    explanation: "Norms are shared social expectations or rules that guide behavior within a group or society."
  },
  {
    question: `<p>Prejudice is a(n) ________; discrimination is a(n) ________.</p>`,
    choices: [
      "ingroup bias; outgroup bias",
      "attitude; behavior",
      "role; norm",
      "dispositional attribution; situational attribution"
    ],
    correctAnswer: 1,
    hint: "One is a mindset, the other is an observable action.",
    explanation: "Prejudice refers to negative beliefs or feelings, while discrimination involves acting on those prejudices."
  },
  {
    question: `<p>Six-year-old Eddie believes that boys are better than girls, while 5-year-old Ann believes that girls are better than boys. Their beliefs most clearly illustrate</p>`,
    choices: [
      "the reciprocity norm.",
      "the mere exposure effect.",
      "ingroup bias.",
      "deindividuation."
    ],
    correctAnswer: 2,
    hint: "This tendency favors one's own group over others.",
    explanation: "Ingroup bias is the preference for members of one's own group, often at the expense of others."
  },
  {
    question: `<p>Following 9/11, some outraged people lashed out at innocent Arab-Americans. This venting of hostility can best be explained in terms of</p>`,
    choices: [
      "social facilitation.",
      "scapegoat theory.",
      "the bystander effect.",
      "the just-world phenomenon."
    ],
    correctAnswer: 1,
    hint: "This theory describes blaming others for one's frustration or anger.",
    explanation: "Scapegoat theory explains prejudice as a way to release anger by blaming a less powerful group."
  },
  {
    question: `<p>When a newly immigrated Chinese student started school, he had a hard time distinguishing between and recognizing the faces of his white classmates. This tendency to recall faces of one's own race more accurately is known as</p>`,
    choices: [
      "normative social influences.",
      "the other-race effect.",
      "self-disclosure.",
      "social loafing."
    ],
    correctAnswer: 1,
    hint: "This effect highlights a challenge in cross-racial facial recognition.",
    explanation: "The other-race effect refers to the tendency to better recognize faces of one's own race than those of other races."
  },
{
    question: `<p>A willingness to believe that victims of a natural disaster are being punished by God for their sins or that the way a woman was dressed caused her to be raped best illustrates</p>`,
    choices: [
      "deindividuation.",
      "ingroup bias.",
      "the bystander effect.",
      "the just-world phenomenon."
    ],
    correctAnswer: 3,
    hint: "This belief reflects an assumption that people get what they deserve.",
    explanation: "The just-world phenomenon is the tendency to believe that people deserve what happens to them, often leading to victim-blaming."
  },
  {
    question: `<p>After watching a large number of violent pornographic movies, Tariq will probably be</p>`,
    choices: [
      "less likely to believe that women are seriously harmed by rape.",
      "more likely to favor long prison sentences for convicted rapists.",
      "more likely to believe that such movies should be banned.",
      "less likely to believe that women enjoy aggressive sexual treatment from men."
    ],
    correctAnswer: 0,
    hint: "Repeated exposure can desensitize emotional reactions.",
    explanation: "Frequent exposure to violent media can reduce empathy and sensitivity, making viewers less likely to perceive certain acts as harmful."
  },
  {
    question: `<p>A significant danger of media and video game violence is that impressionable viewers are subsequently more likely to</p>`,
    choices: [
      "be primed for aggressive thoughts and behaviors.",
      "participate in social loafing.",
      "be obedient and conform to social norms.",
      "work on superordinate goals with others."
    ],
    correctAnswer: 0,
    hint: "This type of content can activate hostile responses in the mind.",
    explanation: "Violent media exposure can make aggressive thoughts more accessible and increase the likelihood of violent behavior."
  },
  {
    question: `<p>Our first impressions of people we meet are most likely to be determined by their</p>`,
    choices: [
      "attitudes.",
      "intelligence.",
      "emotional intelligence.",
      "physical appearance."
    ],
    correctAnswer: 3,
    hint: "Initial judgments are often based on visual cues.",
    explanation: "Physical appearance has a strong influence on first impressions, often before a person says anything."
  },
  {
    question: `<p>According to research on the psychology of attraction, Sophia, an extroverted college freshman, just moved into a campus dorm. Due to the mere exposure effect, Sophia is most likely to become friends with</p>`,
    choices: [
      "Mohammed, an introverted student who lives on the next floor and enjoys playing chess.",
      "Bill, her assigned roommate who is majoring in computer science.",
      "James, a quiet sophomore who lives down the hall and is undecided about his major.",
      "Ester, a freshman who sits across the row from her in her first large lecture class."
    ],
    correctAnswer: 1,
    hint: "Proximity often leads to liking.",
    explanation: "The mere exposure effect refers to increased liking for things or people we're frequently exposed to—like a roommate."
  },
  {
    question: `<p>Which of the following is most clearly supported by research on social attraction?</p>`,
    choices: [
      "Birds of a feather flock together.",
      "Absence makes the heart grow fonder.",
      "Opposites attract.",
      "Familiarity breeds contempt."
    ],
    correctAnswer: 0,
    hint: "People often form bonds based on shared traits and interests.",
    explanation: "Research shows that similarity in attitudes and interests is a strong predictor of attraction—hence 'birds of a feather.'"
  },
  {
    question: `<p>Equity and self-disclosure are important to the development of</p>`,
    choices: [
      "groupthink.",
      "companionate love.",
      "deindividuation.",
      "social facilitation."
    ],
    correctAnswer: 1,
    hint: "This kind of love involves mutual sharing and long-term commitment.",
    explanation: "Companionate love is a deep, affectionate attachment that thrives on fairness (equity) and openness (self-disclosure)."
  },
  {
    question: `<p>Following the 9/11 terrorist attack on New York, people across the country donated their time and money to assist the devastated community. This behavior best illustrates</p>`,
    choices: [
      "altruism.",
      "social exchange theory.",
      "deindividuation.",
      "the just-world phenomenon."
    ],
    correctAnswer: 0,
    hint: "Helping others without expecting personal gain is part of this concept.",
    explanation: "Altruism refers to selfless concern for the well-being of others, such as volunteering or donating during crises."
  },
  {
    question: `<p>In an experiment, most university students failed to help a person having an epileptic seizure when they thought there were four other witnesses to the emergency. The students' feeling of limited responsibility and failure to help is best explained in terms of</p>`,
    choices: [
      "ostracism.",
      "self-serving bias.",
      "the bystander effect.",
      "social facilitation."
    ],
    correctAnswer: 2,
    hint: "The presence of others often diffuses personal responsibility.",
    explanation: "The bystander effect refers to reduced likelihood of helping when others are present, due to assumed shared responsibility."
  },
  {
    question: `<p>Jorge regularly donates blood to a nonprofit medical program simply because he believes it's the right thing to do. Jorge's altruism best illustrates the impact of</p>`,
    choices: [
      "the social-responsibility norm.",
      "the reciprocity norm.",
      "the ingroup bias.",
      "the mere exposure effect."
    ],
    correctAnswer: 0,
    hint: "This norm encourages helping those in need, regardless of personal connection.",
    explanation: "The social-responsibility norm refers to the expectation that people should help those who depend on them."
  },
  {
    question: `<p>Two classmates ask you to spend a couple of hours helping them prepare for a chemistry test. According to social exchange theory, you would be most likely to help them if</p>`,
    choices: [
      "your classmates cannot afford to pay for a private tutor.",
      "you know you would feel terribly guilty for refusing their request.",
      "your parents helped you study for tests when you were younger.",
      "your classmates are slow learners who really need your help."
    ],
    correctAnswer: 1,
    hint: "This theory says we weigh benefits and costs in our decisions to help.",
    explanation: "Social exchange theory proposes that helping behavior is based on a cost-benefit analysis; guilt reduction is a benefit."
  },
  {
    question: `<p>The country of Terranova increased the size of its military force because its leaders believed the rival country of Veltrix would do the same. Veltrix then expanded its military in response. This best illustrates the danger of</p>`,
    choices: [
      "the mere exposure effect.",
      "self-fulfilling prophecies.",
      "deindividuation.",
      "social facilitation."
    ],
    correctAnswer: 1,
    hint: "Expectations can shape reality through our actions.",
    explanation: "A self-fulfilling prophecy occurs when a belief or expectation causes actions that make the belief come true."
  },
  {
    question: `<p>After the Rodrigos accepted their neighbor’s invitation to Thanksgiving dinner, they felt obligated to invite the neighbors over for a holiday celebration. This sense of obligation most likely resulted from the</p>`,
    choices: [
      "foot-in-the-door phenomenon.",
      "fundamental attribution error.",
      "reciprocity norm.",
      "ingroup bias."
    ],
    correctAnswer: 2,
    hint: "This norm involves returning favors or kindness.",
    explanation: "The reciprocity norm is the social rule that we should repay those who have helped us."
  },
  {
    question: `<p>Psychologists describe shared goals that override differences among people and require their cooperation as</p>`,
    choices: [
      "implicit.",
      "deindividuated.",
      "superordinate.",
      "altruistic."
    ],
    correctAnswer: 2,
    hint: "These kinds of goals bring people together toward a common cause.",
    explanation: "Superordinate goals are shared objectives that can only be achieved through cooperation, reducing intergroup conflict."
  },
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