const questions = [
  {
    question: `<p>The endocrine system is slower than the nervous system because it relies on glands to secrete chemical messengers directly into __ to stimulate the body's response.</p>`,
    choices: [
      "dendrites",
      "sensory neurons",
      "the bloodstream",
      "interneurons"
    ],
    correctAnswer: 2,
    hint: "Think about where hormones travel in the body.",
    explanation: "The endocrine system releases hormones into the bloodstream to regulate bodily functions."
  },
  {
    question: `<p>As Kevin walked toward the court to take the final free throw shot of the championship game, his heartbeat accelerated, his blood pressure rose, and he began to sweat. Kevin’s state of arousal was activated by what part of the autonomic nervous system?</p>`,
    choices: [
      "Central",
      "Peripheral",
      "Sympathetic",
      "Parasympathetic"
    ],
    correctAnswer: 2,
    hint: "Which system is responsible for the fight-or-flight response?",
    explanation: "The correct answer is (C). The sympathetic nervous system (SNS) is part of the autonomic nervous system. The SNS activates the body's 'fight-or-flight' response, causing an increase in heart rate, blood pressure, and sweating to prepare for a challenge."
  },
  {
    question: `<p>Professor Chang suggested that a cautious attitude toward sexual encounters has proven to be more reproductively advantageous to women than to men because the birth process is time-consuming. This suggestion best illustrates the logic of a(n) ________ theory of sexual behavior.</p>`,
    choices: [
      "Freudian",
      "humanistic",
      "behaviorist",
      "evolutionary"
    ],
    correctAnswer: 3,
    hint: "Which theory focuses on survival and reproductive advantages?",
    explanation: "Evolutionary psychology explains behavior through adaptation and natural selection."
  },
  {
    question: `<p>The reproductive advantage enjoyed by organisms best suited to a particular environment is known as</p>`,
    choices: [
      "natural selection",
      "behavior genetics",
      "nurture",
      "self-regulation"
    ],
    correctAnswer: 0,
    hint: "Think Darwin.",
    explanation: "Natural selection is the process through which traits that improve survival and reproduction are passed on."
  },
  {
    question: `<p>Due to a cycling accident, Lucas had damage to the left cerebral hemisphere and is most likely unable to</p>`,
    choices: [
      "breathe on his own",
      "draw shapes",
      "recognize faces",
      "speak fluently"
    ],
    correctAnswer: 3,
    hint: "The left hemisphere is important for language.",
    explanation: "Damage to the left hemisphere often affects speech and language abilities."
  },
  {
    question: `<p>Alzheimer's disease is most closely linked to the deterioration of neurons that produce</p>`,
    choices: [
      "epinephrine",
      "dopamine",
      "glutamate",
      "acetylcholine (ACh)"
    ],
    correctAnswer: 3,
    hint: "Think about the neurotransmitter most involved in memory.",
    explanation: "Alzheimer’s disease is associated with reduced levels of acetylcholine, critical for memory and learning."
  },
{
    question: `<p>Dr. Naum is studying the function of the temporal lobe of the brain by examining the case study of J.S., an individual who incurred damage in this area during a motor vehicle accident. Dr. Naum administers a battery of tasks multiple times over the course of several weeks to assess J.S.’s cognitive abilities. The graph below shows J.S.’s performance on three different tasks. The bar on the left shows his accuracy forming new memories in a lab context, the middle bar shows his accuracy on a driving course, and the bar on the right shows his accuracy on a third task.</p><img src="https://i.ibb.co/4whgcNm4/Screen-Shot-2025-04-28-at-1-18-23-AM.png" alt="Graph showing performance" class="question-image"><p>Based on the scores on the three tasks, Task 3 most likely involves</p>`,
    choices: [
      "recalling the names of all his cousins",
      "matching photos of his aunts and uncles with their siblings",
      "remembering events that occurred shortly before his accident",
      "holding a random string of numbers in memory for several seconds"
    ],
    correctAnswer: 2,
    hint: "What is often impaired after temporal lobe damage?",
    explanation: "Patients with temporal lobe damage often have difficulty forming new memories and remembering recent events before the injury."
  },
{
    question: `<p>Migraine headaches are most closely linked with an</p>`,
    choices: [
      "oversupply of glutamate",
      "oversupply of GABA",
      "undersupply of acetylcholine",
      "undersupply of serotonin"
    ],
    correctAnswer: 0,
    hint: "Glutamate is an excitatory neurotransmitter.",
    explanation: "An oversupply of glutamate can overstimulate the brain, leading to migraines."
  },
  {
    question: `<p>Which of the following is NOT a component of the peripheral nervous system?</p>`,
    choices: [
      "somatic nervous system",
      "autonomic nervous system",
      "sympathetic nervous system",
      "central nervous system"
    ],
    correctAnswer: 3,
    hint: "Peripheral and central are separate parts.",
    explanation: "The central nervous system (CNS) is not part of the peripheral nervous system."
  },
  {
    question: `<p>To demonstrate that brain stimulation can make a ferret violently aggressive, a neuroscientist should electrically stimulate the rat's</p>`,
    choices: [
      "reticular formation",
      "thalamus",
      "medulla",
      "amygdala"
    ],
    correctAnswer: 3,
    hint: "The amygdala controls aggression and fear.",
    explanation: "Stimulating the amygdala can trigger aggressive behavior."
  },
  {
    question: `<p>If a genetic predisposition to fear loud noises contributes to reproductive success, that trait will likely be passed on to subsequent generations. This best illustrates</p>`,
    choices: [
      "self-regulation",
      "natural selection",
      "nurture",
      "molecular genetics"
    ],
    correctAnswer: 1,
    hint: "Think about survival and inherited traits.",
    explanation: "Traits that increase survival chances are more likely to be passed on through natural selection."
  },
  {
    question: `<p>The slowdown of neural communication in multiple sclerosis involves a degeneration of the</p>`,
    choices: [
      "thresholds",
      "endocrine gland",
      "dendrites",
      "myelin sheath"
    ],
    correctAnswer: 3,
    hint: "Think about the protective coating around axons.",
    explanation: "Multiple sclerosis involves the destruction of the myelin sheath, which slows neural communication."
  },
  {
    question: `<p>How do evolutionary psychologists explain why pregnant women from cultures across the world tend to avoid bitter, strongly flavored foods?</p>`,
    choices: [
      "Women and men have genetic differences in taste preferences.",
      "Most cultures educate women about the dangers of certain foods on a developing fetus.",
      "Bitter tastes can be an indication of foods toxic toward a developing baby, so this preference developed through natural selection.",
      "Historical preferences toward or against certain tastes tend to change as cultures change."
    ],
    correctAnswer: 2,
    hint: "Think about survival of offspring.",
    explanation: "Avoidance of bitter foods likely developed to protect developing babies from toxins."
  },
  {
    question: `<p>To identify which specific brain areas are most active during solving a complex math problem, researchers would be most likely to make use of a(n) __ to observe which areas of the brain are receiving increased bloodflow.</p>`,
    choices: [
      "CT scan",
      "PET scan",
      "CAT scan",
      "fMRI"
    ],
    correctAnswer: 3,
    hint: "Which scan measures blood flow activity in real time?",
    explanation: "fMRI allows scientists to see which areas of the brain are active by measuring blood flow."
  },
  {
    question: `<p>Your life would be most immediately threatened if you suffered destruction of the</p>`,
    choices: [
      "medulla",
      "hippocampus",
      "corpus callosum",
      "angular gyrus"
    ],
    correctAnswer: 0,
    hint: "This part controls heartbeat and breathing.",
    explanation: "The medulla controls basic life functions like breathing and heartbeat."
  },
  {
    question: `<p>At the age of 18, Mr. Lopez was less than 4 feet tall. His short stature was probably influenced by the lack of a growth hormone produced by the __, the master gland of the endocrine system.</p>`,
    choices: [
      "myelin",
      "pituitary gland",
      "pancreas",
      "thyroid"
    ],
    correctAnswer: 1,
    hint: "Known as the master gland.",
    explanation: "The pituitary gland controls growth and many other hormonal functions."
  },
{
    question: `<p>Stimulation of the left visual cortex would be most likely to result in the conscious experience of</p>`,
    choices: [
      "flashes of light",
      "music sounds",
      "memory recall",
      "muscle twitching"
    ],
    correctAnswer: 0,
    hint: "Which sense is processed in the visual cortex?",
    explanation: "Stimulating the visual cortex results in seeing flashes or patterns of light."
  },
  {
    question: `<p>Damage to the left cerebral hemisphere is most likely to reduce people's ability to</p>`,
    choices: [
      "solve arithmetic problems",
      "recognize faces",
      "copy drawings",
      "perceive emotions"
    ],
    correctAnswer: 0,
    hint: "Think about analytical skills like math and language.",
    explanation: "The left hemisphere specializes in logical reasoning, mathematics, and language."
  },
  {
    question: `<p>Which brain structure relays information from the eyes to the visual cortex?</p>`,
    choices: [
      "thalamus",
      "amygdala",
      "medulla",
      "cerebellum"
    ],
    correctAnswer: 0,
    hint: "Think 'sensory switchboard.'",
    explanation: "The thalamus directs sensory messages, including from the eyes, to appropriate areas."
  },
  {
    question: `<p>Information is carried from the central nervous system to the body's tissues by __ neurons.</p>`,
    choices: [
      "interneurons",
      "afferent",
      "motor",
      "sensory"
    ],
    correctAnswer: 2,
    hint: "Think 'movement' from CNS to muscles.",
    explanation: "Motor neurons carry instructions from the brain and spinal cord out to muscles."
  },
  {
    question: `<p>After an accident, Tim experienced brain damage that left him unable to recognize familiar faces. This condition is known as</p>`,
    choices: [
      "prosopagnosia",
      "aphasia",
      "agnosia",
      "apraxia"
    ],
    correctAnswer: 0,
    hint: "Which disorder affects face recognition?",
    explanation: "Prosopagnosia is the inability to recognize familiar faces."
  },
  {
    question: `<p>To demonstrate that the brainstem controls breathing, a scientist would destroy a cat's</p>`,
    choices: [
      "medulla",
      "cerebellum",
      "hypothalamus",
      "hippocampus"
    ],
    correctAnswer: 0,
    hint: "This part regulates heartbeat and breathing.",
    explanation: "The medulla controls vital autonomic functions like breathing and heart rate."
  },
  {
    question: `<p>Split-brain patients have had their __ surgically cut.</p>`,
    choices: [
      "hippocampus",
      "corpus callosum",
      "hypothalamus",
      "thalamus"
    ],
    correctAnswer: 1,
    hint: "This structure connects the two hemispheres.",
    explanation: "Cutting the corpus callosum isolates the brain’s hemispheres to control seizures."
  },
{
    question: `<p>Which of the following studies is from an evolutionary perspective?</p>`,
    choices: [
      "A study to see if people who had a more congruent view of their real self and their ideal self were happier",
      "A study to see if women were more attracted to men who liked children than men who did not like children",
      "A study looking at how biological, psychological, and social factors affect development",
      "A study looking at how quickly a variable-ratio schedule of reinforcement leads to extinction resistant behaviors"
    ],
    correctAnswer: 1,
    hint: "Which study focuses on mating preferences and reproduction?",
    explanation: "Evolutionary psychology studies how traits related to reproduction and survival are passed down. The attraction to child-friendly men relates to evolutionary strategies."
  },
  {
    question: `<p>Neurogenesis refers to the</p>`,
    choices: [
      "formation of new neurons",
      "reorganization of existing neurons",
      "degeneration of old neurons",
      "pruning of unused neurons"
    ],
    correctAnswer: 0,
    hint: "Think about brain cell birth.",
    explanation: "Neurogenesis is the process of generating new neurons."
  },
  {
    question: `<p>After Paul's serious motorcycle accident, doctors detected damage to his cerebellum. Paul is most likely to have difficulty</p>`,
    choices: [
      "playing his guitar",
      "experiencing emotions",
      "understanding language",
      "remembering his birthday"
    ],
    correctAnswer: 0,
    hint: "Think about balance and coordination.",
    explanation: "The cerebellum controls coordination, balance, and precise motor movements."
  },
  {
    question: `<p>Which brain area is primarily involved with controlling speech?</p>`,
    choices: [
      "amygdala",
      "Broca's area",
      "Wernicke's area",
      "hypothalamus"
    ],
    correctAnswer: 1,
    hint: "Think about speaking, not understanding.",
    explanation: "Broca's area controls speech production."
  },
{
    question: `<p>In order to monitor the electrical activity in the brain that is triggered by specific stimuli, researchers would make use of a(n)</p>`,
    choices: [
      "MRI",
      "EEG",
      "CT scan",
      "PET scan"
    ],
    correctAnswer: 1,
    hint: "Which measures brain waves?",
    explanation: "An EEG records the brain's electrical activity through electrodes on the scalp."
  },
  {
    question: `<p>Damage to the hippocampus would most likely interfere with a person's ability to</p>`,
    choices: [
      "regulate emotions",
      "understand language",
      "form new memories",
      "make decisions"
    ],
    correctAnswer: 2,
    hint: "Think about memory formation.",
    explanation: "The hippocampus is involved in forming new long-term memories."
  },
  {
    question: `<p>Which division of the autonomic nervous system calms a person down after a stressful event?</p>`,
    choices: [
      "central nervous system",
      "somatic nervous system",
      "sympathetic nervous system",
      "parasympathetic nervous system"
    ],
    correctAnswer: 3,
    hint: "Think 'peace'.",
    explanation: "The parasympathetic nervous system restores the body to a calm state."
  },
  {
    question: `<p>Which division of the nervous system is most immediately activated by suddenly seeing a dog charging toward you?</p>`,
    choices: [
      "sympathetic nervous system",
      "parasympathetic nervous system",
      "central nervous system",
      "somatic nervous system"
    ],
    correctAnswer: 0,
    hint: "Think fight-or-flight!",
    explanation: "The sympathetic nervous system triggers the fight-or-flight response."
  },
  {
    question: `<p>Following a head injury, a person has ongoing difficulties staying awake. Most likely, the damage occurred to the</p>`,
    choices: [
      "hippocampus",
      "reticular formation",
      "corpus callosum",
      "thalamus"
    ],
    correctAnswer: 1,
    hint: "Think about arousal and alertness.",
    explanation: "The reticular formation controls wakefulness and alertness."
  },
  {
    question: `<p>Which brain structure would most likely be disrupted in a football player who has difficulty maintaining balance after being tackled?</p>`,
    choices: [
      "amygdala",
      "cerebellum",
      "thalamus",
      "medulla"
    ],
    correctAnswer: 1,
    hint: "Think balance and coordination.",
    explanation: "The cerebellum coordinates movement and balance."
  },
  {
    question: `<p>Sarah, a participant in a memory study, is asked to memorize a list of 30 words. Later, she is asked to recall as many as possible. This is a __ task.</p>`,
    choices: [
      "recall",
      "recognition",
      "relearning",
      "encoding"
    ],
    correctAnswer: 0,
    hint: "Think about retrieving information without cues.",
    explanation: "A recall task requires retrieving information without the help of cues."
  },
 {
    question: `<p>A stroke patient is shown a picture of a crowded sports stadium, which he describes as “man... hat... ball... loud... team... cheers.” This patient is most likely suffering from which of the following conditions?</p>`,
    choices: [
      "Damage to their medulla",
      "Broca’s aphasia",
      "A severed corpus callosum",
      "Multiple sclerosis"
    ],
    correctAnswer: 1,
    hint: "Which condition causes broken, halting speech?",
    explanation: "The correct answer is (B). Patients with Broca’s aphasia can convey content, but their speech is halted and fragmented. Broca’s aphasia typically leads to omission of connecting words like 'the' and 'a.'"
  },
  {
    question: `<p>Dr. Copeland is studying how diet impacts the nervous system activity of professional soccer players. She randomly assigns players to either a protein-rich diet or a carbohydrate-rich diet. After three weeks on each food plan, she measures the function of specific parts of the brain and nervous systems while they are playing.</p><p>Which of the following is most relevant to digesting carbohydrate-rich meals and resting after intense games?</p>`,
    choices: [
      "Reticular activating system",
      "Somatic nervous system",
      "Parasympathetic nervous system",
      "Sympathetic nervous system"
    ],
    correctAnswer: 2,
    hint: "Which part calms the body after stress?",
    explanation: "The parasympathetic nervous system helps calm the body and promotes digestion after periods of activity."
  },
  {
    question: `<p>The visual cortex is located in the __ lobe of the brain.</p>`,
    choices: [
      "frontal",
      "parietal",
      "temporal",
      "occipital"
    ],
    correctAnswer: 3,
    hint: "Think about vision.",
    explanation: "The occipital lobe processes visual information."
  },
  {
    question: `<p>Which area of the brain is primarily involved in understanding language?</p>`,
    choices: [
      "Broca's area",
      "Wernicke's area",
      "thalamus",
      "hypothalamus"
    ],
    correctAnswer: 1,
    hint: "Not speaking, but understanding.",
    explanation: "Wernicke's area is critical for language comprehension."
  },
  {
    question: `<p>Plasticity refers to the brain's capacity to</p>`,
    choices: [
      "grow new neurons",
      "adapt to damage by reorganizing itself",
      "produce neurotransmitters",
      "regulate heartbeat and breathing"
    ],
    correctAnswer: 1,
    hint: "Think about brain rewiring.",
    explanation: "Plasticity allows the brain to reorganize and adapt, especially after damage."
  },
  {
    question: `<p>Opiate drugs occupy the same receptor sites as</p>`,
    choices: [
      "serotonin",
      "dopamine",
      "endorphins",
      "epinephrine"
    ],
    correctAnswer: 2,
    hint: "Think 'natural painkillers.'",
    explanation: "Opiates mimic endorphins, the body's natural pain relievers."
  },
  {
    question: `<p>The part of the brainstem that controls heartbeat and breathing is the</p>`,
    choices: [
      "thalamus",
      "cerebellum",
      "medulla",
      "reticular formation"
    ],
    correctAnswer: 2,
    hint: "Essential life functions.",
    explanation: "The medulla controls vital autonomic functions like heartbeat and breathing."
  },
 {
    question: `<p>Researchers at a local children's hospital wanted to explore the impact of traumatic brain injuries on students' ability to sleep. Which of the following would the researchers use if they wanted to see the brain activity in a particular area of the brain as the students were sleeping?</p>`,
    choices: [
      "EEG",
      "Survey",
      "fMRI",
      "Lesioning"
    ],
    correctAnswer: 2,
    hint: "Which technique measures brain activity and blood flow?",
    explanation: "An fMRI shows detailed images of brain activity by tracking changes associated with blood flow, allowing researchers to see which parts of the brain are active."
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