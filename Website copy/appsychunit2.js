const questions = [
  {
    question: `<p>The numbers 1, 1, 1, 2, 6, 7, 7, 8 are presented. Jill remembers them by rearranging them to 1776 and 1812. This provides an illustration of</p>`,
    choices: [
      "the spacing effect.",
      "automatic processing.",
      "chunking.",
      "the 'peg-word' system."
    ],
    correctAnswer: 2,
    hint: "What method helps group information into meaningful units?",
    explanation: "Chunking helps organize information into manageable parts, making it easier to remember."
  },
  {
    question: `<p>Peterson and Peterson asked people to count aloud backward after they were presented with three consonants. This study found that ________ memories have a limited duration without active processing and rehearsal.</p>`,
    choices: [
      "long-term",
      "mood-congruent",
      "short-term",
      "echoic"
    ],
    correctAnswer: 2,
    hint: "Which type of memory has a short duration if not rehearsed?",
    explanation: "Short-term memories typically last only for a brief period without active rehearsal or processing."
  },
  {
    question: `<p>The smell of freshly baked bread awakened vivid memories in Mr. Hutz's mind of his childhood. The aroma apparently acted as a powerful ________.</p>`,
    choices: [
      "spacing effect.",
      "implicit memory.",
      "retrieval cue.",
      "mnemonic."
    ],
    correctAnswer: 2,
    hint: "What can trigger a specific memory when we encounter a familiar smell or sound?",
    explanation: "Retrieval cues help bring memories to the surface when we encounter certain triggers, like smells."
  },
  {
    question: `<p>After learning the combination for his new locker at school, Milton struggles to remember the old combination. This is an example of ________ interference.</p>`,
    choices: [
      "automatic processing.",
      "retroactive interference.",
      "proactive interference.",
      "source amnesia."
    ],
    correctAnswer: 1,
    hint: "What type of interference happens when newer information disrupts the recall of older information?",
    explanation: "Retroactive interference occurs when new information makes it harder to recall older information."
  },
{
    question: `<p><img src="https://i.ibb.co/hRvTfqSy/Screen-Shot-2025-04-28-at-12-12-36-PM.png" alt="Memory Model" class="question-image"/><br>The figure represents which model of memory?</p>`,
    choices: [
      "The multi-store model of memory",
      "The working memory model",
      "The levels of processing model of memory",
      "The sensory memory model of memory"
    ],
    correctAnswer: 0,
    hint: "Which model includes sensory memory, short-term memory, and long-term memory as separate stages?",
    explanation: "The multi-store model of memory, developed by Atkinson and Shiffrin, proposes that memory flows through distinct stages: sensory, short-term, and long-term memory."
  },
  {
    question: `<p>Because she believes that boys are naughtier than girls, Mrs. Zinnia, a second-grade teacher, watches boys more closely for signs of misbehavior. This best illustrates ________.</p>`,
    choices: [
      "functional fixedness.",
      "the framing effect.",
      "trial and error.",
      "confirmation bias."
    ],
    correctAnswer: 3,
    hint: "What bias leads us to interpret new information in a way that confirms our preexisting beliefs?",
    explanation: "Confirmation bias occurs when we focus on information that confirms our existing beliefs while ignoring contradictory evidence."
  },
  {
    question: `<p>Rephrasing text material in your own words is an effective way of facilitating ________.</p>`,
    choices: [
      "proactive interference.",
      "implicit memory.",
      "mood-congruent memory.",
      "semantic encoding."
    ],
    correctAnswer: 3,
    hint: "What type of encoding focuses on the meaning of the information rather than its surface details?",
    explanation: "Semantic encoding involves processing the meaning of information, which leads to better retention."
  },
  {
    question: `<p>Participants in an experiment were told entirely fabricated stories of having been lost in a shopping mall during childhood. Many participants later falsely recalled vivid details of the experience. This experiment best illustrates ________.</p>`,
    choices: [
      "proactive interference.",
      "echoic memory.",
      "the spacing effect.",
      "the misinformation effect."
    ],
    correctAnswer: 3,
    hint: "What effect happens when exposure to misleading information distorts memory?",
    explanation: "The misinformation effect occurs when memories are altered by misleading information, causing false recollections."
  },
{
    question: `<p>Professor Stanley wants to help his students memorize formulas for physics. Which of the following techniques will best help his students?</p>`,
    choices: [
      "Teaching them a rhyme for each formula",
      "Asking them questions about the meaning of each formula",
      "Writing the formulas in different colors",
      "Having them create sentences where each formula starts with a common letter"
    ],
    correctAnswer: 1,
    hint: "What encoding strategy focuses on understanding meaning rather than surface features?",
    explanation: "Elaborative encoding, where students think about the meaning of information, is the most effective technique for memory, as found by Craik and Tulving."
  },
  {
    question: `<p><img src="https://i.ibb.co/gZk5h3y6/Screen-Shot-2025-04-28-at-12-16-16-PM.png" alt="Long Term Memory Study" class="question-image"/><br>Mr. Flores is attempting to get his students to encode the information into which system of memory?</p>`,
    choices: [
      "Short-term memory",
      "Echoic memory",
      "Long-term memory",
      "Iconic memory"
    ],
correctAnswer: 2,
    hint: "What type of memory stores information relatively permanently and has unlimited capacity?",
    explanation: "The goal of Mr. Flores's study is to demonstrate how information is best encoded into long-term memory, which stores information for extended periods."
  },
  {
    question: `<p>James took special classes to learn Spanish in elementary school and later served in the Peace Corps in Guatemala. He quickly remembered his early Spanish training, which illustrates ________.</p>`,
    choices: [
      "the speed of relearning confirms that information is stored and accessible.",
      "source amnesia does not influence learning that occurs before a person is 8 years old.",
      "priming causes us to forget specific memories from a web of associations.",
      "retroactive interference does not affect the recall of childhood memories."
    ],
    correctAnswer: 0,
    hint: "What demonstrates that previously learned information can be easily accessed after some time?",
    explanation: "Relearning shows that information is stored and accessible, as demonstrated by quick recall after a period of forgetting."},
  {
    question: `<p>Tim, a third-grader, learns the sentence “George Eats Old Gray Rats And Paints Houses Yellow” to help him remember the spelling of “geography.” Tim is using ________.</p>`,
    choices: [
      "a mnemonic device.",
      "the spacing effect.",
      "priming.",
      "the serial position effect."
    ],
    correctAnswer: 0,
    hint: "What technique involves creating a memorable phrase to help remember information?",
    explanation: "A mnemonic device is a memory aid that uses a memorable phrase or pattern to help recall information."
  },
  {
    question: `<p>Odessa sold many more raffle tickets when she told potential buyers they had a 10% chance of winning a prize than when she told them they had a 90% chance of not winning. This best illustrates ________.</p>`,
    choices: [
      "the availability heuristic.",
      "confirmation bias.",
      "the framing effect.",
      "the belief perseverance phenomenon."
    ],
    correctAnswer: 2,
    hint: "What effect happens when different presentations of the same information influence decisions?",
    explanation: "The framing effect occurs when the way information is presented affects decisions and judgments."
  },
  {
    question: `<p>The relatively permanent and limitless storehouse of the memory system is called ________ memory.</p>`,
    choices: [
      "implicit",
      "long-term",
      "state-dependent",
      "flashbulb"
    ],
    correctAnswer: 1,
    hint: "What type of memory holds information for a long duration and potentially forever?",
    explanation: "Long-term memory stores vast amounts of information for extended periods, even for a lifetime."
  },
  {
    question: `<p>In an effort to remember how to spell “rhinoceros,” Samantha spells the word aloud 30 times. She is using a technique known as ________.</p>`,
    choices: [
      "priming.",
      "rehearsal.",
      "the peg-word system.",
      "chunking."
    ],
    correctAnswer: 1,
    hint: "What technique involves repeating information to reinforce memory?",
    explanation: "Rehearsal is the process of repeating information to help commit it to memory."
  },
  {
    question: `<p>Repression of sexual abuse and motivated forgetting of gambling losses most clearly involve a failure in ________.</p>`,
    choices: [
      "storage.",
      "encoding.",
      "long-term potentiation.",
      "retrieval."
    ],
    correctAnswer: 3,
    hint: "What process involves the failure to access stored memories?",
    explanation: "Repression and motivated forgetting occur due to a failure in the retrieval process, where memories cannot be accessed."
  },
  {
    question: `<p>Scientists are trained to carefully observe and record any research outcomes that are inconsistent with their hypotheses. This practice most directly serves to reduce ________.</p>`,
    choices: [
      "confirmation bias.",
      "the framing effect.",
      "algorithms.",
      "functional fixedness."
    ],
    correctAnswer: 0,
    hint: "What bias involves only seeking information that supports a pre-existing belief?",
    explanation: "Confirmation bias leads scientists to focus on supporting evidence, but careful observation reduces this bias."
  },
  {
    question: `<p>When Bryan's girlfriend broke up with him, he felt very down. As he sat in his bedroom, he thought about all of the other times his heart had been broken. Bryan’s experience provides an example of ________.</p>`,
    choices: [
      "retroactive interference.",
      "iconic memory.",
      "implicit memory.",
      "mood-congruent memory."
    ],
    correctAnswer: 3,
    hint: "What type of memory is influenced by current emotional states, making related memories more accessible?",
    explanation: "Mood-congruent memory refers to the tendency to recall memories that match our current mood or emotional state."
  },
  {
    question: `<p>A chess-playing computer program that routinely calculates all possible outcomes of all possible game moves best illustrates problem solving by means of ________.</p>`,
    choices: [
      "the availability heuristic.",
      "trial and error.",
      "an algorithm.",
      "functional fixedness."
    ],
    correctAnswer: 2,
    hint: "What strategy involves following a specific step-by-step procedure to reach a solution?",
    explanation: "An algorithm is a problem-solving strategy that guarantees a solution by following a set series of steps."
  },
  {
    question: `<p>Group 1 is asked to write down the names of the seven dwarfs. Group 2 is asked to look at a list of possible names of the dwarfs and circle the correct seven. Why might Group 2 be more likely to recall more names?</p>`,
    choices: [
      "Implicit memories are easier to recall than explicit memories are.",
      "Group 2’s list provides more retrieval cues, making this recognition task easier for them than the recall task assigned to Group 1.",
      "Source amnesia may interfere with Group 1’s ability to recall the names of the dwarfs.",
      "Proactive interference is less likely to affect childhood learning."
    ],
    correctAnswer: 1,
    hint: "Why does providing extra information or cues help memory recall?",
    explanation: "The availability of more retrieval cues makes it easier to recognize information than to recall it from memory."
  },
  {
    question: `<p>When an eyewitness to an auto accident is asked to describe what happened, which test of memory is being used?</p>`,
    choices: [
      "reconstruction.",
      "recognition.",
      "rehearsal.",
      "recall."
    ],
    correctAnswer: 3,
    hint: "What type of memory test requires retrieving information from memory without specific cues?",
    explanation: "Recall requires retrieving information from memory without external prompts, such as a description of an event."
  },
  {
    question: `<p>Cognitive psychologists are most directly concerned with the study of ________.</p>`,
    choices: [
      "brain chemistry.",
      "genetics.",
      "the unconscious.",
      "thinking."
    ],
    correctAnswer: 3,
    hint: "Which area of psychology focuses on mental processes such as perception, memory, and problem-solving?",
    explanation: "Cognitive psychology focuses on studying mental processes involved in thinking, problem-solving, and memory."
  },
{
    question: `<p>Storage decay that causes us to forget information is illustrated by the famous Ebbinghaus forgetting curve that shows how well we remember information depends on</p>`,
    choices: [
      "how long ago we learned that information.",
      "whether the information was acoustically or visually encoded.",
      "whether the information is part of our implicit or explicit memory.",
      "whether proactive interference occurred."
    ],
    correctAnswer: 0,
    hint: "Think about what the forgetting curve focuses on: time.",
    explanation: "Ebbinghaus showed that forgetting is rapid at first and then levels off over time, depending on how long ago information was learned."
  },
  {
    question: `<p>By shrinking the hippocampus, prolonged stress is most likely to corrode neural connections and interfere with the process of</p>`,
    choices: [
      "repressing childhood memories.",
      "processing implicit memories.",
      "forming long-term explicit memories.",
      "retrieving memories stored in the amygdala."
    ],
    correctAnswer: 2,
    hint: "The hippocampus is crucial for a certain type of memory formation.",
    explanation: "Damage to the hippocampus from stress disrupts the formation of new long-term explicit memories."
  },
  {
    question: `<p>Which of the following best illustrates psychology's current understanding of the relationship between thinking and language?</p>`,
    choices: [
      "Thinking influences language, which in turn influences thinking.",
      "All thinking must be language-based.",
      "Cognition and language are processed in the same brain regions.",
      "Language is the only factor in cognitive processing."
    ],
    correctAnswer: 0,
    hint: "Think about the interactive relationship between the two.",
    explanation: "Contemporary research suggests that thinking and language influence each other reciprocally rather than one solely controlling the other."
  },
  {
    question: `<p>After learning that her two best friends had lost their jobs, Megan began to grossly overestimate the national unemployment rate. Megan's reaction best illustrates the consequences of</p>`,
    choices: [
      "insight.",
      "using algorithms.",
      "the framing effect.",
      "the availability heuristic."
    ],
    correctAnswer: 3,
    hint: "What bias causes us to overestimate the likelihood of vivid, recent events?",
    explanation: "The availability heuristic leads people to judge the frequency of events based on how easily examples come to mind."
  },
  {
    question: `<p>As he attempted to spell the word “perceive,” Tom reminded himself “i before e except after c.” Tom’s self-reminder best illustrates the use of</p>`,
    choices: [
      "insight.",
      "trial and error.",
      "confirmation bias.",
      "a heuristic."
    ],
    correctAnswer: 3,
    hint: "What kind of mental shortcut or rule of thumb is this?",
    explanation: "A heuristic is a simple thinking strategy that allows us to make judgments and solve problems efficiently."
  },
  {
    question: `<p>The inability to remember how Lincoln’s head appears on a penny is most likely due to a failure in</p>`,
    choices: [
      "storage.",
      "implicit memory.",
      "iconic memory.",
      "encoding."
    ],
    correctAnswer: 3,
    hint: "What happens when information was never fully processed in the first place?",
    explanation: "Encoding failure occurs when information is never processed into long-term memory."
  },
  {
    question: `<p>Dr. Bright's patient was complaining of feeling worthless and uninterested. Dr. Bright quickly diagnosed the patient with depression after matching just a few symptoms without considering other possibilities. Dr. Bright's potential misdiagnosis is most likely due to</p>`,
    choices: [
      "the availability heuristic.",
      "functional fixedness.",
      "the representativeness heuristic.",
      "algorithms."
    ],
    correctAnswer: 2,
    hint: "Which heuristic involves judging based on similarity to a prototype?",
    explanation: "The representativeness heuristic leads people to judge the likelihood of things based on how well they seem to match particular prototypes, sometimes ignoring other relevant information."
  },
  {
    question: `<p>Visually associating five grocery items with mental images of a bun, a shoe, a tree, a door, and a hive best illustrates the use of</p>`,
    choices: [
      "the peg-word system.",
      "rosy retrospection.",
      "the spacing effect.",
      "implicit memory."
    ],
    correctAnswer: 0,
    hint: "What mnemonic strategy links items to familiar objects in a set sequence?",
    explanation: "The peg-word system uses familiar associations to aid memory by linking new information to known pegs."
  },
  {
    question: `<p>An eyewitness to a grocery store robbery is asked to identify the suspects in a police lineup. Which test of memory is being utilized?</p>`,
    choices: [
      "reconstruction",
      "misinformation",
      "recognition",
      "recall"
    ],
    correctAnswer: 2,
    hint: "Is the eyewitness selecting from provided options or generating answers from scratch?",
    explanation: "Recognition memory involves identifying items previously learned, such as choosing a suspect from a lineup."
  },
  {
    question: `<p>Austin can't remember Jack Smith's name because he wasn't paying attention when Jack was introduced. Austin's poor memory is best explained in terms of</p>`,
    choices: [
      "storage decay.",
      "retroactive interference.",
      "proactive interference.",
      "encoding failure."
    ],
    correctAnswer: 3,
    hint: "Was the information ever processed properly in the first place?",
    explanation: "Encoding failure occurs when information never enters long-term memory because it was never properly attended to."
  },
  {
    question: `<p>The finding that people who sleep after learning a list of nonsense syllables forget less than those who stay awake provides evidence that forgetting may involve</p>`,
    choices: [
      "motivated forgetting.",
      "repression.",
      "implicit memory loss.",
      "interference."
    ],
    correctAnswer: 3,
    hint: "Think about what happens when new information gets in the way of previously learned material.",
    explanation: "Interference is reduced when sleeping prevents new interfering memories from forming."
  },
  {
    question: `<p>When John applied for a driver’s license, he was embarrassed by a momentary inability to remember his address. John's memory difficulty most likely resulted from a(n) ________ failure.</p>`,
    choices: [
      "retrieval",
      "encoding",
      "automatic processing",
      "storage"
    ],
    correctAnswer: 0,
    hint: "He knew the information but couldn’t bring it to mind temporarily.",
    explanation: "A retrieval failure occurs when information is retained in memory but cannot be accessed."
  },
  {
    question: `<p>The address for obtaining tickets to a popular quiz show flashes on the TV screen, but the image disappears before Sergei can write it down. However, he retains a brief mental image of the address. This experience best illustrates ________ memory.</p>`,
    choices: [
      "implicit",
      "iconic",
      "flashbulb",
      "state-dependent"
    ],
    correctAnswer: 1,
    hint: "Which type of sensory memory is specifically visual?",
    explanation: "Iconic memory is a fleeting photographic memory lasting only a few tenths of a second."
  },
  {
    question: `<p>Which of the following best illustrates confirmation bias?</p>`,
    choices: [
      "Liam researches climate change and only reads articles that support his existing views.",
      "Sophia loses her house keys but refuses to check her jacket pocket again.",
      "Jacob sees an ad emphasizing positive stats and ignores the risks.",
      "Olivia develops a fear of sharks after seeing a shark attack on the news."
    ],
    correctAnswer: 0,
    hint: "What bias involves only seeking evidence that supports your pre-existing beliefs?",
    explanation: "Confirmation bias is the tendency to search for, interpret, and remember information that confirms one’s beliefs."
  },
  {
    question: `<p>Miss James is quiet, neat, and enjoys reading. She belongs to a club with librarians, real estate agents, and reporters. Concluding she is a librarian illustrates the powerful influence of</p>`,
    choices: [
      "intuition.",
      "linguistic determination.",
      "the framing effect.",
      "the representativeness heuristic."
    ],
    correctAnswer: 3,
    hint: "What heuristic involves judging likelihood based on resemblance to a prototype?",
    explanation: "The representativeness heuristic leads people to judge the likelihood of something based on how well it matches a typical case."
  },
{
    question: `<p>After recovering from a sports injury, Marcus finds that while he remembers events from before the accident, he struggles to form new memories. Marcus’s memory problem most clearly illustrates:</p>`,
    choices: [
      "Repression",
      "Retroactive interference",
      "Source amnesia",
      "Intentional forgetting"
    ],
    correctAnswer: 4, // Anterograde amnesia
    hint: "Think about what condition prevents new memory formation after an injury.",
    explanation: "Anterograde amnesia is a disruption in brain processes that prevents the ability to form new long-term memories after an event like a brain injury."
  },
  {
    question: `<p>At her first choir practice, Lily meets twelve new members. Later, she can recall only the names of the first two and last two members. Her experience illustrates which psychological concept?</p>`,
    choices: [
      "Overwhelmed encoding",
      "Source amnesia",
      "The spacing effect",
      "The next-in-line effect"
    ],
    correctAnswer: 4, // Serial position effect
    hint: "Which effect deals with remembering items at the beginning and end better than those in the middle?",
    explanation: "The serial position effect refers to the tendency to recall the first and last items in a series more easily than the middle items."
  },
  {
    question: `<p>When choosing where to dine, Ethan assumes that the most expensive restaurants must offer the best food quality. Ethan’s belief illustrates the use of:</p>`,
    choices: [
      "An algorithm",
      "Cognitive dissonance",
      "A heuristic",
      "The framing effect"
    ],
    correctAnswer: 2,
    hint: "What mental shortcut helps in quick decision-making, sometimes inaccurately?",
    explanation: "A heuristic is a mental shortcut that allows quick judgments and decisions but can sometimes lead to errors or biases, like assuming price equals quality."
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