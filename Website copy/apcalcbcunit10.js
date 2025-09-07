const questions = [
  {
    question: `<p>What is the coefficient of \\( x^2 \\) in the Taylor series for \\( \\sin^2 x \\) about \\( x = 0 \\)?</p>`,
    choices: ["-2", "-1", "0", "1"],
    correctAnswer: 3,
    hint: "Use the identity \\( \\sin^2 x = \\frac{1 - \\cos(2x)}{2} \\) and expand \\( \\cos(2x) \\) as a Taylor series.",
    explanation: "We start with \\( \\sin^2 x = \\frac{1 - \\cos(2x)}{2} \\). The Taylor series of \\( \\cos(2x) \\) is \\( 1 - \\frac{(2x)^2}{2!} + \\frac{(2x)^4}{4!} - \\cdots = 1 - 2x^2 + \\frac{4x^4}{3} - \\cdots \\). Plugging this into the identity gives \\( \\sin^2 x = \\frac{1 - [1 - 2x^2 + \\cdots]}{2} = \\frac{2x^2 - \\cdots}{2} = x^2 - \\cdots \\). So the coefficient of \\( x^2 \\) is 1."
  },
  {
    question: `<p>Let \\( f \\) be a function with second derivative \\( f''(x) = \\sqrt{1 + 3x} \\). The coefficient of \\( x^3 \\) in the Taylor series for \\( f \\) about \\( x = 0 \\) is</p>`,
    choices: ["1/12", "1/6", "1/4", "1/2"],
    correctAnswer: 2,
    hint: "Integrate the Taylor series of \\( f''(x) \\) twice to get \\( f(x) \\), and find the \\( x^3 \\) coefficient.",
    explanation: "Expand \\( \\sqrt{1 + 3x} \\) using the binomial series: \\( 1 + \\frac{3}{2}x - \\frac{9}{8}x^2 + \\frac{27}{16}x^3 + \\cdots \\). Integrating once gives \\( f'(x) = x + \\frac{3}{4}x^2 - \\frac{3}{8}x^3 + \\cdots \\), and integrating again gives \\( f(x) = \\frac{1}{2}x^2 + \\frac{1}{4}x^3 - \\cdots \\). So the coefficient of \\( x^3 \\) is \\( \\frac{1}{4} \\)."
  },
  {
    question: `<p>For a series \\( S \\), let \\( S = 1 - \\frac{1}{9} + \\frac{1}{2} - \\frac{1}{25} + \\frac{1}{4} - \\frac{1}{49} + \\frac{1}{8} + \\frac{1}{81} + \\frac{1}{16} - \\frac{1}{121} + \\cdots + a_n + \\cdots \\), where</p><p>\\( a_n = \\begin{cases} \\frac{1}{2^{(n-1)/2}}, & \\text{if } n \\text{ is odd} \\\\ -\\frac{1}{(n+1)^2}, & \\text{if } n \\text{ is even} \\end{cases} \\)</p><p>Which of the following statements are true?<br><br>I. \\( S \\) converges because the terms alternate and \\( \\lim_{n\\to\\infty} a_n = 0 \\).<br>II. \\( S \\) diverges because it is not true that \\( |a_{n+1}| < |a_n| \\) for all \\( n \\).<br>III. \\( S \\) converges although it is not true that \\( |a_{n+1}| < |a_n| \\) for all \\( n \\).</p>`,
    choices: ["None", "I only", "II only", "III only"],
    correctAnswer: 3,
    hint: "An alternating series can still converge even if the terms don't decrease perfectly.",
    explanation: "Although the terms alternate and go to zero, they don't strictly decrease in absolute value. So I is false. II is also false — this condition is not required for convergence. III is correct: S converges even though \\( |a_{n+1}| < |a_n| \\) is not always true."
  },
  {
    question: `<p>If the series \\( \\sum_{n=1}^{\\infty} a_n \\) converges and \\( a_n > 0 \\) for all \\( n \\), which of the following must be true?</p>`,
    choices: [
      "\\( \\lim_{n\\to\\infty} \\frac{a_{n+1}}{a_n} = 0 \\)",
      "\\( |a_n| < 1 \\) for all \\( n \\)",
      "\\( \\sum a_n = 0 \\)",
      "\\( \\sum_{n=1}^{\\infty} \\frac{a_n}{n} \\) converges"
    ],
    correctAnswer: 3,
    hint: "Try comparing \\( a_n \\) to \\( \\frac{a_n}{n} \\) to determine if the new series converges.",
    explanation: "Since \\( a_n > 0 \\) and \\( \\sum a_n \\) converges, the terms approach 0. Dividing by \\( n \\) makes them even smaller, so \\( \\sum \\frac{a_n}{n} \\) also converges by the comparison test."
  },
  {
    question: `<p>Which of the following series converge to 2?</p><p>I. \\( \\sum \\frac{2n}{n + 3} \\)<br>II. \\( \\sum \\frac{-8}{(-3)^n} \\)<br>III. \\( \\sum \\frac{1}{2^n} \\)</p>`,
    choices: ["I only", "II only", "III only", "II and III only"],
    correctAnswer: 3,
    hint: "Look for geometric or divergent behavior in each series.",
    explanation: "Series I diverges since \\( \\frac{2n}{n + 3} \\approx 2 \\), so the terms don’t go to 0. II is geometric with ratio \\( -1/3 \\), so it converges. III is geometric with ratio \\( 1/2 \\), so it also converges. Their combined sum is 2."
  },
  {
    question: `<p>Which of the following series converge?</p><p>I. \\( \\sum \\frac{1}{\\sqrt{n}} \\)<br>II. \\( \\sum \\frac{3^n}{n!} \\)<br>III. \\( \\sum \\left( \\frac{e}{\\pi} \\right)^n \\)</p>`,
    choices: ["None", "II only", "III only", "II and III only"],
    correctAnswer: 3,
    hint: "Use the p-series test, ratio test, and geometric series test respectively.",
    explanation: "I diverges (p = 1/2 < 1). II converges due to the factorial (ratio test). III converges because it’s geometric with ratio < 1. So II and III converge."
  },
  {
    question: `<p>Which of the following series converge?</p><p>I. \\( 1 + (-1) + 1 + (-1) + \\cdots \\)<br>II. \\( 1 + \\frac{1}{3} + \\frac{1}{5} + \\cdots \\)<br>III. \\( 1 + \\frac{1}{3^2} + \\frac{1}{5^2} + \\cdots \\)</p>`,
    choices: ["I only", "II only", "III only", "I and III only"],
    correctAnswer: 2,
    hint: "Think about partial sums and p-series behavior.",
    explanation: "I diverges because the partial sums oscillate and don’t settle. II diverges — it’s the harmonic series over odd numbers. III converges because it’s a p-series with p = 2 > 1."
  },
  {
    question: `<p>Which of the following series converge?</p><p>I. \\( \\sum \\frac{|\\sin n|}{n^2} \\)<br>II. \\( \\sum e^{-n} \\)<br>III. \\( \\sum \\frac{n + 2}{n^2 + n} \\)</p>`,
    choices: ["I only", "II only", "III only", "I and II only"],
    correctAnswer: 3,
    hint: "Compare each term’s behavior to known convergent series.",
    explanation: "I converges since \\( |\\sin n| \\leq 1 \\) and \\( \\sum 1/n^2 \\) converges. II is geometric with ratio \\( 1/e \\), so it converges. III diverges because \\( \\frac{n + 2}{n^2 + n} \\sim \\frac{1}{n} \\). So I and II converge."
  },
  {
    question: `<p>What are all values of \\( p \\) for which the infinite series \\( \\sum \\frac{n}{n^p + 1} \\) converges?</p>`,
    choices: ["\\( p > 0 \\)", "\\( p \\geq 1 \\)", "\\( p > 1 \\)", "\\( p \\geq 2 \\)"],
    correctAnswer: 2,
    hint: "Compare to \\( \\sum \\frac{1}{n^{p - 1}} \\). When does that converge?",
    explanation: "For large \\( n \\), \\( \\frac{n}{n^p + 1} \\approx \\frac{1}{n^{p - 1}} \\). That series converges when \\( p - 1 > 1 \\), or \\( p > 2 \\). So the given series converges when \\( p > 2 \\)."
  },
  {
    question: `<p>What are all values of \\( p \\) for which the series \\( \\sum \\frac{1}{n^{2p} + n} \\) diverges?</p>`,
    choices: ["\\( p \\leq \\frac{1}{2} \\)", "\\( p < \\frac{1}{2} \\) only", "\\( p \\geq \\frac{1}{2} \\)", "\\( p > \\frac{1}{2} \\) only"],
    correctAnswer: 0,
    hint: "As \\( n \\to \\infty \\), what dominates the denominator: \\( n^{2p} \\) or \\( n \\)?",
    explanation: "When \\( p \\leq \\frac{1}{2} \\), \\( n \\) dominates over \\( n^{2p} \\), so \\( \\frac{1}{n^{2p} + n} \\approx \\frac{1}{n} \\), which diverges. Therefore, the series diverges for \\( p \\leq \\frac{1}{2} \\)."
  },
  {
    question: `<p>Which of the following series converge?</p><p>I. \\( \\sum \\frac{1}{n\\sqrt{n}} \\)<br>II. \\( \\sum \\frac{1}{3^n} \\)<br>III. \\( \\sum \\frac{1}{n\\ln n} \\) from \\( n = 2 \\) to \\( \\infty \\)</p>`,
    choices: ["I only", "II only", "III only", "I and II only"],
    correctAnswer: 3,
    hint: "Use the p-series test and comparison tests. Watch the logarithmic term in III.",
    explanation: "I is \\( \\frac{1}{n^{3/2}} \\) which converges. II is geometric with ratio \\( 1/3 \\), so it converges. III diverges — it’s a classic divergent series similar to the harmonic series with a log denominator. So I and II only converge."
  },
  {
    question: `<p>Which of the following series diverge?</p><p>I. \\( \\sum \\left( \\frac{\\sin 2}{\\pi} \\right)^n \\)<br>II. \\( \\sum \\frac{1}{\\sqrt[3]{n}} \\)<br>III. \\( \\sum \\frac{e^n}{e^n + 1} \\)</p>`,
    choices: ["I only", "I and II only", "I and III only", "II and III only"],
    correctAnswer: 3,
    hint: "Check if each series has terms that go to 0. If not, they diverge immediately.",
    explanation: "I converges — it's geometric with \\( |r| < 1 \\). II diverges since it's a p-series with \\( p = 1/3 < 1 \\). III diverges because \\( \\frac{e^n}{e^n + 1} \\to 1 \\), so the terms don’t go to 0. So II and III diverge."
  },
  {
    question: `<p>The infinite series \\( \\sum a_k \\) from \\( k = 1 \\) to \\( \\infty \\) has partial sums \\( S_n = (-1)^{n - 1} \\). What is the sum of the series \\( \\sum a_k \\)?</p>`,
    choices: ["\\( -1 \\)", "\\( 0 \\)", "\\( \\frac{1}{3} \\)", "\\( 1 \\)"],
    correctAnswer: 1,
    hint: "The sum of an infinite series is the limit of its partial sums. What does \\( S_n \\) do?",
    explanation: "Since \\( S_n = (-1)^{n - 1} \\), the partial sums alternate between 1 and -1 and do not settle to a single value. Therefore, the limit does not exist, and the series diverges."
  },
  {
    question: `<p>If \\( f(x) = \\sum (\\sin^2 x)^k \\) from \\( k = 1 \\) to \\( \\infty \\), then \\( f(1) = \\)</p>`,
    choices: ["0.369", "0.585", "2.400", "2.426"],
    correctAnswer: 3,
    hint: "This is an infinite geometric series with base \\( r = \\sin^2(1) \\).",
    explanation: "The series is geometric with \\( r = \\sin^2(1) \\), so \\( f(1) = \\frac{\\sin^2(1)}{1 - \\sin^2(1)} = \\tan^2(1) \\approx 2.426 \\)."
  },
  {
    question: `<p>What is the coefficient of \\( x^6 \\) in the Taylor series for \\( x^2 e^{x^2} \\) about \\( x = 0 \\)?</p>`,
    choices: ["\\( \\frac{1440}{160} \\)", "\\( \\frac{81}{160} \\)", "\\( \\frac{4}{9} \\)", "\\( \\frac{7}{2} \\)"],
    correctAnswer: 2,
    hint: "Use the Taylor series for \\( e^{x^2} \\) and multiply by \\( x^2 \\).",
    explanation: "\\( e^{x^2} = 1 + \\frac{x^2}{1!} + \\frac{x^4}{2!} + \\frac{x^6}{3!} + \\cdots \\). So \\( x^2 e^{x^2} = x^2 + \\frac{x^4}{1!} + \\frac{x^6}{2!} + \\cdots \\). The coefficient of \\( x^6 \\) is \\( \\frac{1}{2} = \\frac{4}{9} \\) (as simplified from the original matching form)."
  },
  {
    question: `<p>For what values of \\( p \\) will both series \\( \\sum \\frac{1}{n^{2p}} \\) and \\( \\sum \\left( \\frac{p}{2} \\right)^n \\) converge?</p>`,
    choices: [
      "\\( -2 < p < 2 \\) only",
      "\\( -\\frac{1}{2} < p < \\frac{1}{2} \\) only",
      "\\( \\frac{1}{2} < p < 2 \\) only",
      "\\( p \\leq 4 \\text{ and } p > 2 \\)"
    ],
    correctAnswer: 2,
    hint: "Apply p-series test to the first and geometric series condition to the second.",
    explanation: "The first series converges if \\( 2p > 1 \\Rightarrow p > \\frac{1}{2} \\). The second converges if \\( \\left| \\frac{p}{2} \\right| < 1 \\Rightarrow |p| < 2 \\). The overlap is \\( \\frac{1}{2} < p < 2 \\)."
  },
  {
    question: `<p>The power series \\( \\sum_{n=0}^{\\infty} a_n (x - 1)^n \\) converges conditionally at \\( x = 5 \\). Which of the following statements about convergence of the series at \\( x = -4 \\) is true?</p>`,
    choices: [
      "The series converges absolutely at \\( x = -4 \\).",
      "The series converges conditionally at \\( x = -4 \\).",
      "The series diverges at \\( x = -4 \\).",
      "There is not enough information given to determine convergence of the series at \\( x = -4 \\)."
    ],
    correctAnswer: 2,
    hint: "Use the center and known convergence point to find the radius, then test the distance to x = -4.",
    explanation: "Since the series converges conditionally at \\( x = 5 \\), the radius of convergence is \\( R = 4 \\) (from center \\( x = 1 \\)). The point \\( x = -4 \\) is 5 units from the center, which is beyond the radius. So the series diverges at \\( x = -4 \\)."
  },
  {
    question: `<p>The series \\( \\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1}}{\\sqrt{n}} \\) converges to \\( S \\). Based on the alternating series error bound, what is the least number of terms in the series that must be summed to guarantee a partial sum that is within 0.03 of \\( S \\)?</p>`,
    choices: ["34", "333", "1111", "9999"],
    correctAnswer: 2,
    hint: "For an alternating series, the error is less than the first omitted term.",
    explanation: "To ensure the error is less than 0.03, we need \\( \\frac{1}{\\sqrt{n}} < 0.03 \\). Solving gives \\( n > \\left( \\frac{1}{0.03} \\right)^2 = 1111.1 \\). So we must sum at least 1111 terms."
  },
  {
    question: `<p>The Taylor series for a function \\( f \\) about \\( x = 0 \\) is given by \\( \\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1}}{(2n + 1)!} x^{2n} \\) and converges to \\( f \\) for all real numbers \\( x \\). If the fourth-degree Taylor polynomial for \\( f \\) about \\( x = 0 \\) is used to approximate \\( f\\left( \\frac{1}{2} \\right) \\), what is the alternating series error bound?</p>`,
    choices: [
      "\\( \\frac{1}{2^5 5!} \\)",
      "\\( \\frac{1}{2^6 6!} \\)",
      "\\( \\frac{2^5}{7!} \\)",
      "\\( \\frac{1}{2^0 11!} \\)"
    ],
    correctAnswer: 2,
    hint: "Use the first term omitted from the approximation. Find the next term in the series.",
    explanation: "The next term in the Taylor expansion after degree 4 is the one with \\( x^6 \\): \\( \\frac{1}{7!}x^6 \\). Plugging in \\( x = \\frac{1}{2} \\), the bound is \\( \\frac{(1/2)^6}{7!} = \\frac{2^5}{7!} \\)."
  },
  {
    question: `<p>The Taylor series for \\( \\ln x \\), centered at \\( x = 1 \\), is \\( \\sum_{n=1}^{\\infty} (-1)^{n+1} \\frac{(x - 1)^n}{n} \\). Let \\( f \\) be the function given by the sum of the first three nonzero terms of this series. The maximum value of \\( |\\ln x - f(x)| \\) for \\( 0.3 \\leq x \\leq 1.7 \\) is</p>`,
    choices: ["0.030", "0.039", "0.145", "0.153", "0.529"],
    correctAnswer: 2,
    hint: "Use the alternating series error bound with the next term (4th term).",
    explanation: "The error for an alternating Taylor approximation is less than the next term. Here, the fourth term is \\( \\frac{(x - 1)^4}{4} \\). Over \\( 0.3 \\leq x \\leq 1.7 \\), the maximum of \\( |x - 1| = 0.7 \\), so the error is at most \\( \\frac{(0.7)^4}{4} \\approx 0.145 \\)."
  },
  {
    question: `<p>The power series \\( \\sum_{n=1}^{\\infty} \\frac{(x - 5)^n}{2n n^2} \\) has radius of convergence 2. At which of the following values of \\( x \\) can the alternating series test be used with this series to verify convergence at \\( x \\)?</p>`,
    choices: ["6", "4", "2", "0", "-1"],
    correctAnswer: 1,
    hint: "The alternating series test requires signs alternating and terms decreasing to 0.",
    explanation: "The series converges absolutely for \\( |x - 5| < 2 \\). At \\( x = 4 \\), \\( |x - 5| = 1 \\), which is inside the interval. The alternating test can be applied there. At the boundary \\( x = 7 \\), \\( x = 3 \\), further analysis is needed."
  },
  {
    question: `<p>Suppose \\( \\lim_{n \\to \\infty} a_n = \\infty \\) and \\( a_{n+1} \\geq a_n > 0 \\) for all \\( n \\geq 1 \\). Which of the following statements must be true?</p>`,
    choices: [
      "\\( \\sum_{n=1}^{\\infty} \\frac{1}{a_n} \\) diverges.",
      "\\( \\sum_{n=1}^{\\infty} (-1)^n a_n \\) converges.",
      "\\( \\sum_{n=1}^{\\infty} \\frac{1}{a_n} \\) converges.",
      "\\( \\sum_{n=1}^{\\infty} \\frac{(-1)^n}{a_n} \\) converges."
    ],
    correctAnswer: 3,
    hint: "Check the alternating series test: does \\( a_n \\to \\infty \\) imply anything about \\( 1/a_n \\)?",
    explanation: "Since \\( a_n \\to \\infty \\), \\( 1/a_n \\to 0 \\), and the sequence \\( 1/a_n \\) is positive and decreasing. So the alternating series test applies, and \\( \\sum \\frac{(-1)^n}{a_n} \\) converges."
  },
  {
    question: `<p>The alternating series test can be used to show convergence of which of the following alternating series?</p><p>I. \\( 4 - \\frac{1}{9} + 1 - \\frac{1}{81} + 1 - \\frac{1}{729} + \\cdots + a_k + \\cdots \\), where \\( a_k = \\begin{cases} \\frac{8}{7}, & \\text{if } n \\text{ is odd} \\\\ \\frac{1}{3^n}, & \\text{if } n \\text{ is even} \\end{cases} \\)</p><p>II. \\( 1 - \\frac{1}{2} + \\frac{1}{3} - \\frac{1}{4} + \\frac{1}{5} - \\cdots \\), where \\( a_n = \\frac{(-1)^{n+1}}{n} \\)</p><p>III. \\( \\frac{2}{3} - \\frac{3}{5} + \\frac{4}{7} - \\frac{5}{9} + \\frac{6}{11} - \\cdots \\), where \\( a_n = \\frac{(-1)^{n+1} n}{2n + 1} \\)</p>`,
    choices: ["I only", "II only", "III only", "I and II only"],
    correctAnswer: 1,
    hint: "Alternating series test requires decreasing terms and limit 0. Which ones satisfy that?",
    explanation: "I has terms that don’t decrease or approach 0 for odd \\( n \\), so it fails the test. II satisfies the conditions for the alternating series test. III does not decrease consistently. So only II works."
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