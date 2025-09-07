const questions = [
{
    question: `<p>As a freelance photographer constantly traveling alone, Devon began feeling tense and jittery without understanding why. Over time, he developed high blood pressure, frequent trembling, and random episodes of rapid heartbeat.</p>`,
    choices: [
      "dysthymic disorder.",
      "generalized anxiety disorder.",
      "phobia.",
      "obsessive-compulsive disorder."
    ],
    correctAnswer: 1,
    hint: "This disorder involves persistent, unexplained worry accompanied by physical symptoms.",
    explanation: "Generalized anxiety disorder is characterized by chronic, exaggerated worry and tension, even when there's little or nothing to provoke it."
  },
  {
    question: `<p>Marisol refuses to attend family picnics or go near wooded parks because of her overwhelming fear of birds, avoiding any space where she might unexpectedly encounter them.</p>`,
    choices: [
      "bipolar disorder.",
      "dissociative disorder.",
      "phobia.",
      "obsessive-compulsive disorder."
    ],
    correctAnswer: 2,
    hint: "This anxiety disorder involves irrational fear and avoidance of specific objects or situations.",
    explanation: "Phobias are intense fears of specific objects or situations, like animals or heights, that disrupt daily life."
  },
  {
    question: `<p>During a board meeting, Erika suddenly felt like she couldn’t breathe, her heart pounded, and she was overwhelmed with fear despite nothing obvious happening.</p>`,
    choices: [
      "panic attack.",
      "bipolar disorder.",
      "obsessive-compulsive disorder.",
      "dissociative disorder."
    ],
    correctAnswer: 0,
    hint: "This intense episode occurs without warning and mimics physical symptoms of a heart attack.",
    explanation: "Panic attacks involve sudden bouts of intense fear and physiological symptoms such as shortness of breath, chest pain, and dizziness."
  },
  {
    question: `<p>Lena, a paramedic, continues to have intense flashbacks, sleep disruptions, and anxiety two years after surviving a deadly explosion while on duty.</p>`,
    choices: [
      "post-traumatic stress disorder.",
      "somatoform disorder.",
      "dissociative disorder.",
      "bipolar disorder."
    ],
    correctAnswer: 0,
    hint: "This disorder can develop long after a traumatic or life-threatening experience.",
    explanation: "PTSD is a mental health condition triggered by a terrifying event, leading to flashbacks, nightmares, and severe anxiety."
  },
  {
    question: `<p>Since losing her business during a major economic downturn, Carina has struggled to get out of bed, avoids social contact, and constantly feels hopeless.</p>`,
    choices: [
      "schizophrenia.",
      "major depressive disorder.",
      "antisocial personality disorder.",
      "PTSD."
    ],
    correctAnswer: 1,
    hint: "This condition involves persistent sadness and loss of interest.",
    explanation: "Major depressive disorder is marked by prolonged and intense sadness, loss of interest, and withdrawal from daily activities."
  },
  {
    question: `<p>After months of feeling drained and disinterested in life, Ty suddenly became euphoric, talked excessively, and began investing recklessly in random startups.</p>`,
    choices: [
      "bipolar disorder.",
      "agoraphobia.",
      "schizophrenia.",
      "obsessive-compulsive disorder."
    ],
    correctAnswer: 0,
    hint: "This mood disorder includes alternating periods of depression and mania.",
    explanation: "Bipolar disorder is characterized by dramatic shifts in mood, energy, and activity levels, including manic episodes."
  },
  {
    question: `<p>Psychiatrists and psychologists label behavior as disordered when it is</p>`,
    choices: [
      "instinctual, obsessive, and harmful.",
      "deviant, distressful, and dysfunctional.",
      "destructive, dangerous, and deliberate.",
      "selfish, habitual, and avoidable."
    ],
    correctAnswer: 1,
    hint: "These three D's are the core criteria used to define abnormal behavior.",
    explanation: "A disorder is typically identified by behavior that deviates from norms, causes distress, and impairs functioning."
  },
  {
    question: `<p>Ongoing patterns of behavior that are different from those of most other people in your culture are best characterized as</p>`,
    choices: [
      "disinhibiting.",
      "dysfunctional.",
      "deviant.",
      "disorganized."
    ],
    correctAnswer: 2,
    hint: "This term refers to behavior that strays from social norms.",
    explanation: "Deviant behavior differs significantly from the accepted standards of a given culture or society."
  },
  {
    question: `<p>Ongoing patterns of behavior that interfere with normal day-to-day life are best characterized as</p>`,
    choices: [
      "antisocial.",
      "deviant.",
      "atypical.",
      "dysfunctional."
    ],
    correctAnswer: 3,
    hint: "This term relates directly to whether someone can carry out typical daily responsibilities.",
    explanation: "Dysfunctional behavior disrupts normal living and is one of the key indicators of a psychological disorder."
  },
  {
    question: `<p>Anxiety is considered a disorder if it is</p>`,
    choices: [
      "paired with depressive episodes.",
      "persistent and distressing.",
      "a biopsychosocial phenomenon.",
      "genetically influenced."
    ],
    correctAnswer: 1,
    hint: "This becomes problematic when it interferes with daily functioning over time.",
    explanation: "Anxiety disorders are marked by prolonged, excessive worry that negatively affects daily life."
  },
  {
    question: `<p>Ravi brushes his teeth 18 times a day. Each time, he uses exactly 83 strokes up and 83 strokes down. After he eats, he must brush twice with two different brands of toothpaste. Ravi most likely suffers from a(n)</p>`,
    choices: [
      "post-traumatic stress disorder.",
      "obsessive-compulsive disorder.",
      "generalized anxiety disorder.",
      "bipolar disorder."
    ],
    correctAnswer: 1,
    hint: "This disorder involves repetitive thoughts and ritualistic behaviors.",
    explanation: "OCD is marked by persistent, unwanted thoughts (obsessions) and repetitive actions (compulsions)."
  },
  {
    question: `<p>Cancer survivors who develop a fresh delight in their children and savor the joy of each new day best illustrate</p>`,
    choices: [
      "post-traumatic growth.",
      "the medical model.",
      "dissociation.",
      "a biopsychosocial approach."
    ],
    correctAnswer: 0,
    hint: "This refers to positive psychological changes after adversity.",
    explanation: "Post-traumatic growth is when individuals experience positive life changes following trauma."
  },
  {
    question: `<p>Niesha's seven different personalities appear to take turns controlling her behavior. None of her alternate personalities are aware of each other or of each other's experiences or memories. It is likely that Niesha may be diagnosed with ________ disorder.</p>`,
    choices: [
      "somatoform",
      "dissociative",
      "bipolar",
      "schizophrenia"
    ],
    correctAnswer: 1,
    hint: "This disorder involves fragmented identities and memory gaps.",
    explanation: "Dissociative identity disorder involves two or more distinct identities and memory disruptions."
  },
  {
    question: `<p>Midori's therapist suggests that she developed a dissociative identity disorder as a way of protecting herself from an unconscious hatred for her abusive mother. The therapist's suggestion most directly reflects a ________ perspective.</p>`,
    choices: [
      "humanistic",
      "biological",
      "social-cognitive",
      "psychoanalytic"
    ],
    correctAnswer: 3,
    hint: "This perspective emphasizes unresolved childhood conflict and repression.",
    explanation: "The psychoanalytic view sees disorders as stemming from unconscious conflicts and defense mechanisms."
  },
  {
    question: `<p>Major depressive disorder is said to occur when signs of depression last at least</p>`,
    choices: [
      "two weeks.",
      "four months.",
      "one week.",
      "one year."
    ],
    correctAnswer: 0,
    hint: "This time period is the clinical threshold for diagnosis.",
    explanation: "Major depressive disorder requires symptoms to persist for at least two weeks."
  },
  {
    question: `<p>Research regarding depression indicates that</p>`,
    choices: [
      "depression is typically unrelated to stressful life events.",
      "with each new generation, depression is increasing in its prevalence.",
      "men are two times more likely than women to be diagnosed with depression.",
      "depression is unlikely to be overcome without professional help."
    ],
    correctAnswer: 1,
    hint: "This trend is observed in recent decades across industrialized nations.",
    explanation: "Studies show that depression rates are rising among younger generations, suggesting social and cultural influences."
  },
  {
    question: `<p>While attending orientation for her new job at a mental hospital, Mary visits a ward where schizophrenic patients live. Which of the following patients would she most likely NOT see there?</p>`,
    choices: [
      "Mitchell who has 7 personalities, each of whom speak in a different voice.",
      "Wilma who reports hearing voices telling her that she is worthless.",
      "Jeanette who sits in a catatonic state for hours.",
      "Mr. Hunt who believes he is Abraham Lincoln's grandfather."
    ],
    correctAnswer: 0,
    hint: "This symptom involves identity fragmentation, not psychosis.",
    explanation: "Multiple personalities are a feature of dissociative identity disorder, not schizophrenia."
  },
  {
    question: `<p>Research on the causes of schizophrenia strongly suggests that</p>`,
    choices: [
      "there is a correlation between schizophrenia and prenatal exposure to viral infection in the womb.",
      "most patients have experienced an extreme traumatic event.",
      "a permissive parenting style may increase chances.",
      "if adoptive parents have it, children will too."
    ],
    correctAnswer: 0,
    hint: "This medical factor may interfere with brain development in utero.",
    explanation: "Prenatal viral infections are linked to increased risk for schizophrenia, especially if exposure occurs in the second trimester."
  },
  {
    question: `<p>Anthony created a series of lies to swindle his elderly aunt out of her life’s savings. He felt no remorse afterward. His behavior is likely evidence of</p>`,
    choices: [
      "schizophrenia.",
      "bipolar disorder.",
      "a dissociative disorder.",
      "antisocial personality disorder."
    ],
    correctAnswer: 3,
    hint: "This personality disorder includes manipulation and lack of empathy.",
    explanation: "Antisocial personality disorder is characterized by deceitful, exploitative behavior without guilt or concern for others."
  },
  {
    question: `<p>Dr. Byrne is a clinical psychologist who often uses operant conditioning techniques to treat her clients. She also encourages them to modify their thought patterns, and on occasion she interprets their transference behaviors. Dr. Byrne's therapeutic approach would best be described as</p>`,
    choices: [
      "eclectic.",
      "client-centered.",
      "psychoanalytic.",
      "behavioral."
    ],
    correctAnswer: 0,
    hint: "This approach blends elements from various psychological perspectives.",
    explanation: "An eclectic therapist uses techniques from multiple approaches depending on the client's needs."
  },
  {
    question: `<p>Mr. Choi's therapist wants to help him become aware of his conflicting childhood feelings of love and hate for his parents. The therapist's goal best reflects a primary aim of</p>`,
    choices: [
      "systematic desensitization.",
      "psychoanalysis.",
      "operant conditioning techniques.",
      "client-centered therapy."
    ],
    correctAnswer: 1,
    hint: "This therapy seeks to uncover unconscious conflicts, especially from childhood.",
    explanation: "Psychoanalysis focuses on bringing repressed feelings and conflicts into conscious awareness."
  },
  {
    question: `<p>Psychological therapy known as psychoanalysis was introduced by</p>`,
    choices: [
      "Aaron Beck.",
      "Carl Rogers.",
      "Albert Ellis.",
      "Sigmund Freud."
    ],
    correctAnswer: 3,
    hint: "This historical figure is widely considered the founder of psychoanalysis.",
    explanation: "Sigmund Freud developed psychoanalysis to explore unconscious motives and early experiences."
  },
  {
    question: `<p>Sheena's therapist tells her to relax, close her eyes, and state aloud whatever comes to mind no matter how trivial or absurd. The therapist is using a free association technique that is central to</p>`,
    choices: [
      "client-centered therapy.",
      "systematic desensitization.",
      "cognitive therapy.",
      "psychoanalysis."
    ],
    correctAnswer: 3,
    hint: "This approach uses free-flowing dialogue to access the unconscious.",
    explanation: "Free association is a fundamental psychoanalytic method used to uncover hidden thoughts and feelings."
  },
  {
    question: `<p>Psychoanalytic techniques are designed primarily to help patients</p>`,
    choices: [
      "gain insight concerning their repressed conflicts and impulses.",
      "focus on their immediate conscious feelings.",
      "overcome negative conditioned behaviors.",
      "develop greater self-esteem."
    ],
    correctAnswer: 0,
    hint: "This goal involves bringing the unconscious into awareness.",
    explanation: "Psychoanalysis aims to help clients understand and resolve unconscious conflicts from past experiences."
  },
  {
    question: `<p>Which of the following is NOT commonly associated with psychoanalysis?</p>`,
    choices: [
      "brief treatment involving only 2-3 sessions",
      "transference",
      "dream analysis",
      "resistance"
    ],
    correctAnswer: 0,
    hint: "This choice is inconsistent with the traditionally long-term nature of psychoanalysis.",
    explanation: "Psychoanalysis is a long-term treatment involving deep exploration; brief therapy is not typical."
  },
  {
    question: `<p>Instead of focusing on the cure of psychological disorders, ________ therapies seek to promote personal growth and self-fulfillment.</p>`,
    choices: [
      "biomedical",
      "humanistic",
      "psychodynamic",
      "behavior"
    ],
    correctAnswer: 1,
    hint: "This type of therapy emphasizes self-actualization and a positive self-concept.",
    explanation: "Humanistic therapies focus on helping individuals grow psychologically and achieve their full potential."
  },
{
    question: `<p>Sasha’s recurring issues with her teammates, her college mentor, and her band manager have been characterized by patterns of emotional detachment and passive-aggressive behavior. Helping Sasha gain insight into these repeating dynamics would be of greatest concern to a</p>`,
    choices: [
      "psychopharmacologist.",
      "psychodynamic therapist.",
      "behavior therapist.",
      "cognitive therapist."
    ],
    correctAnswer: 1,
    hint: "This type of therapy focuses on unconscious themes and relational patterns.",
    explanation: "Psychodynamic therapists work to uncover and resolve unconscious conflicts, often reflected in repeated relationship struggles."
  },
  {
    question: `<p>During a conflict resolution workshop for startup co-founders, the mediator suggests to the business partners that they paraphrase each other's feedback before offering their own. The mediator was asking the partners to use a technique known as</p>`,
    choices: [
      "psychoanalysis.",
      "active listening.",
      "systematic desensitization.",
      "cognitive-behavioral therapy."
    ],
    correctAnswer: 1,
    hint: "This technique builds trust and clarity by requiring participants to show understanding before responding.",
    explanation: "Active listening encourages empathy and mutual respect in communication, fostering better problem-solving."
  },
  {
    question: `<p>Leo is anxious about presenting his app demo to a panel of investors. His therapist first has him relax and imagine standing at the podium and introducing his product. Once comfortable, Leo practices pitching in front of a small mock panel, building up to presenting at a live tech competition. This method best illustrates</p>`,
    choices: [
      "aversive conditioning.",
      "systematic desensitization.",
      "interpersonal therapy.",
      "free association."
    ],
    correctAnswer: 1,
    hint: "This method gradually exposes individuals to anxiety-triggering situations in a controlled, step-by-step process.",
    explanation: "Systematic desensitization uses relaxation and gradual exposure to help reduce anxiety responses to phobic situations."
  },
{
    question: `<p>In the humanistic approach, which technique emphasizes the importance of therapists providing patients with unconditional positive regard so that the patients are open to self-reflection?</p>`,
    choices: [
      "cognitive therapy",
      "psychoanalysis",
      "client-centered therapy",
      "systematic desensitization"
    ],
    correctAnswer: 2,
    hint: "This approach focuses on acceptance and nonjudgmental listening.",
    explanation: "Client-centered therapy, developed by Carl Rogers, emphasizes unconditional positive regard and empathy."
  },
  {
    question: `<p>Cindy's previous therapist suggested that her nail biting might be a symptom of unconscious resentment toward her parents. However, her new therapist said, “No, Cindy, your problem isn't unconscious hostility; your problem is nail biting, and you can learn not to do it.” Cindy's new therapist sounds most like a ________ therapist.</p>`,
    choices: [
      "behavior",
      "psychoanalytic",
      "insight",
      "humanistic"
    ],
    correctAnswer: 0,
    hint: "This type of therapist focuses directly on modifying behaviors.",
    explanation: "Behavioral therapists aim to change specific unwanted behaviors through learning principles like conditioning."
  },
  {
    question: `<p>In a treatment for nighttime bed-wetting, a child sleeps on a moisture-sensitive pad that triggers a buzzer when wet. This conditioning process is a form of</p>`,
    choices: [
      "behavior therapy.",
      "humanistic therapy.",
      "psychodynamic therapy.",
      "cognitive therapy."
    ],
    correctAnswer: 0,
    hint: "This therapy approach modifies responses using reinforcement or association.",
    explanation: "Behavior therapy helps eliminate unwanted behaviors using conditioning techniques, such as alarms for bedwetting."
  },
{
    question: `<p>To help Liam, a socially withdrawn high school student on the autism spectrum, become more engaged with his classmates, his support team gives him digital tokens each time he initiates a conversation. He can later redeem these tokens for extra game time or music room access. The team is using which behavioral therapy technique?</p>`,
    choices: [
      "systematic desensitization.",
      "free association.",
      "a token economy.",
      "classical conditioning."
    ],
    correctAnswer: 2,
    hint: "This technique reinforces desired behavior by offering tradeable rewards.",
    explanation: "A token economy is a system where individuals earn secondary reinforcers (like tokens) that can be exchanged for privileges or items, promoting positive behavior."
  },
{
    question: `<p>To help Jamie, a remote tech worker with severe agoraphobia, feel comfortable leaving his apartment again, Dr. Lopez incorporates virtual exposure sessions alongside medication. Which of the following antianxiety drugs is Dr. Lopez most likely to prescribe?</p>`,
    choices: [
      "lithium",
      "Clozaril",
      "Xanax",
      "Thorazine"
    ],
    correctAnswer: 2,
    hint: "This medication is a common short-term treatment for panic and anxiety symptoms.",
    explanation: "Xanax is a benzodiazepine that is frequently prescribed for short-term relief of acute anxiety symptoms, including agoraphobia."
  },
  {
    question: `<p>Which of the following individuals is most likely to benefit from Prozac?</p> <p>Sasha has lost motivation to complete her art projects, isolates herself from friends, and expresses hopelessness about the future. Her therapist suspects she may be struggling with major depressive disorder.</p>`,
    choices: [
      "Jack, who has lost his sense of identity and wandered from home",
      "Andrea, who hears imaginary voices predicting danger",
      "Tami, who is addicted to cigarettes",
      "Shannon, who is depressed and feels helpless and apathetic"
    ],
    correctAnswer: 3,
    hint: "This medication is a selective serotonin reuptake inhibitor (SSRI) commonly used for mood-related disorders.",
    explanation: "Prozac is an SSRI often prescribed to treat depression, improving mood, energy, and interest in daily living."
  },
  {
    question: `<p>Brandon's extreme mood swings alternate between days of energetic overconfidence and sleepless excitement, followed by weeks of fatigue, sadness, and self-blame. His psychiatrist is most likely to prescribe</p>`,
    choices: [
      "Valium",
      "Xanax",
      "Paxil",
      "lithium"
    ],
    correctAnswer: 3,
    hint: "This drug is a mood stabilizer used especially for bipolar disorder.",
    explanation: "Lithium is a mood stabilizer commonly prescribed for individuals experiencing manic and depressive episodes of bipolar disorder."
  },
  {
    question: `<p>Even after therapy and several trials of antidepressants, Maria's severe depression has worsened to the point of suicidal ideation. Her treatment team recommends a procedure that may rapidly relieve her symptoms. Which option are they most likely considering?</p>`,
    choices: [
      "drug therapy",
      "electroconvulsive therapy",
      "systematic desensitization",
      "psychoanalysis"
    ],
    correctAnswer: 1,
    hint: "This treatment involves brief electrical stimulation of the brain and is used for severe, treatment-resistant depression.",
    explanation: "Electroconvulsive therapy (ECT) is used when other treatments have failed, particularly for severe depression and suicidal risk."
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