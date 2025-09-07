const questions = [
  {
    question: "What is the part of a line that consists of two points called?",
    choices: [
      "Line",
      "Ray",
      "Line Segment",
      "Strip"
    ],
    correctAnswer: 2,
    hint: "It has a starting point and an ending point — it doesn't go on forever.",
    explanation: "A line segment is a part of a line that includes two endpoints. Unlike a full line, which extends infinitely in both directions, or a ray, which extends infinitely in one direction, a line segment is bounded by its two endpoints."
  },
  {
    question: "Which angles are vertical?",
    choices: [
      "Angles opposite when two lines intersect",
      "Angles that form 90°",
      "Angles on the same side of a transversal",
      "Angles that are next to each other"
    ],
    correctAnswer: 0,
    hint: "Think about the angles that are directly across from each other when two lines intersect.",
    explanation: "Vertical angles are the angles that are opposite each other when two lines intersect. They share a common vertex but do not share a side, and they are always congruent (equal in measure)."
  },
  {
    question: "A point that divides, or bisects a segment into two parts.",
    choices: [
      "Bisector",
      "Vertex",
      "Midpoint",
      "Intersection"
    ],
    correctAnswer: 2,
    hint: "A line segment has two endpoints. It doesn't go on forever like a line.",
    explanation: "A midpoint is a point that divides a line segment into two equal parts. Note: When anything bisects something, both parts will be equal in angle and length."
  },
 {
    question: "An angle with a measure between 90 degrees and 180 degrees.",
    choices: [
      "Acute Angle",
      "Obtuse Angle",
      "Right Angle",
      "Vertical Angle"
    ],
    correctAnswer: 1,
    hint: "A line segment has two endpoints. It doesn't go on forever like a line.",
    explanation: "A line segment is a part of a line with two fixed endpoints."
  },
{
    question: "What is two-dimensional and extends without end, even though the drawing appears to have edges",
    choices: [
      "Line",
      "Line Segment",
      "Ray",
      "Plane"
    ],
    correctAnswer: 3,
    hint: "A line segment has two endpoints. It doesn't go on forever like a line.",
    explanation: "A line segment is a part of a line with two fixed endpoints."
  },
{
    question: "Which of these has no dimension and is represented by a dot?", 
    choices: [
      "Bisecter",
      "Angle",
      "Point",
      "Vertex"
    ],
    correctAnswer: 2,
    hint: "A line segment has two endpoints. It doesn't go on forever like a line.",
    explanation: "A line segment is a part of a line with two fixed endpoints."
  },
];

let current = 0;

window.onload = () => {
  const questionEl = document.querySelector(".quiz h2");
  const imageEl = document.querySelector(".image img");
  const choicesContainer = document.querySelector(".choice-group");
  const checkBtn = document.querySelector(".check");
  const skipBtn = document.querySelector(".skip");
  const footer = document.querySelector(".footer");
  const progressEl = document.getElementById("progress");

  // Feedback & next button
  const feedbackEl = document.createElement("div");
  feedbackEl.id = "feedback";
  feedbackEl.style.marginTop = "20px";
  feedbackEl.style.fontSize = "16px";
  footer.insertAdjacentElement("beforebegin", feedbackEl);

  const nextBtn = document.createElement("button");
  nextBtn.id = "nextBtn";
  nextBtn.textContent = "Next";
  nextBtn.style.display = "none";
  nextBtn.classList.add("check");
  footer.appendChild(nextBtn);

  function loadQuestion(index) {
    const q = questions[index];
    questionEl.textContent = q.question;
    imageEl.src = q.image || "geometry-diagram.png"; // fallback image
    feedbackEl.innerHTML = "";
    nextBtn.style.display = "none";

    progressEl.textContent = ` Question ${index + 1} of ${questions.length}`;
    choicesContainer.innerHTML = "";

    q.choices.forEach((choice, i) => {
      const label = document.createElement("label");
      label.classList.add("choice");
      label.innerHTML = `
        <input type="radio" name="answer" value="${i}" />
        <div class="choice-circle">${String.fromCharCode(65 + i)}</div>
        <div class="choice-text">${choice}</div>
      `;
      choicesContainer.appendChild(label);
    });
  }

  checkBtn.addEventListener("click", () => {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (!selected) {
      feedbackEl.innerHTML = "⚠️ Please select an answer.";
      feedbackEl.style.color = "#d9534f";
      return;
    }

    const selectedIndex = parseInt(selected.value);
    const correctIndex = questions[current].correctAnswer;

    if (selectedIndex === correctIndex) {
      feedbackEl.innerHTML = `✅ Correct!<br><br><strong>Explanation:</strong> ${questions[current].explanation}`;
      feedbackEl.style.color = "#28a745";
      nextBtn.style.display = "inline-block";
    } else {
      feedbackEl.innerHTML = `❌ Incorrect.<br><br><strong>Hint:</strong> ${questions[current].hint}`;
      feedbackEl.style.color = "#d9534f";
    }
  });

  skipBtn.addEventListener("click", () => {
    feedbackEl.innerHTML = `⏭️ Skipped.<br><br><strong>Explanation:</strong> ${questions[current].explanation}`;
    feedbackEl.style.color = "#666";
    nextBtn.style.display = "inline-block";
  });

  nextBtn.addEventListener("click", () => {
    current++;
    if (current < questions.length) {
      loadQuestion(current);
    } else {
      showCompletion();
    }
  });

  function showCompletion() {
    questionEl.textContent = "🎉 You finished the quiz!";
    imageEl.remove();
    choicesContainer.innerHTML = "";
    progressEl.textContent = "";
    feedbackEl.innerHTML = `<p>Great job! You're done ✅</p>`;
    skipBtn.style.display = "none";
    checkBtn.style.display = "none";
    nextBtn.style.display = "none";
  }

  loadQuestion(current);
};

// Toggle dropdown subtopics
const lessonBtns = document.querySelectorAll(".lesson-btn");

lessonBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const subtopics = btn.nextElementSibling;
    const isVisible =
      subtopics.style.display === "block" ||
      getComputedStyle(subtopics).display === "block";

    subtopics.style.display = isVisible ? "none" : "block";
    btn.innerHTML = isVisible
      ? btn.innerHTML.replace("▾", "▸")
      : btn.innerHTML.replace("▸", "▾");
  });
});





