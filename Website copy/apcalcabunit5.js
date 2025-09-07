const questions = [
{
    question: `<p>Let <em>f</em> be the function given by <em>f</em>(<em>x</em>) = 5cos²(π/2) + ln(<em>x</em> + 1) − 3. The derivative of <em>f</em> is given by <em>f</em>′(<em>x</em>) = −5cos(π/2)sin(π/2) + 1 / (<em>x</em> + 1). What value of <em>c</em> satisfies the conclusion of the Mean Value Theorem applied to <em>f</em> on the interval [1, 4]?</p>`,
    choices: [
      "2.132 because f′(2.132) = (f(4) − f(1)) / 3",
      "2.749 because f′(2.749) = (f(4) − f(1)) / 3",
      "3.042 because f′(3.042) = 0",
      "3.252 because f′(3.252) = (f(1) + f(4)) / 2"
    ],
    correctAnswer: 1,
    hint: "The Mean Value Theorem guarantees a c where f′(c) equals the average rate of change on [1, 4].",
    explanation: "The Mean Value Theorem gives f′(c) = (f(4) − f(1)) / 3. Only f′(2.749) satisfies this."
  },
  {
    question: `<p>The derivative of the function <em>f</em> is given by f′(<em>x</em>) = <em>x</em>² − 2 − 3<em>x</em>cos(<em>x</em>). On which of the following intervals in [−4, 3] is <em>f</em> decreasing?</p>`,
    choices: [
      "[−4, −3.444], [−1.806, −0.660], and [1.509, 3]",
      "[−4, −2.805] and [−1.227, 0.637]",
      "[−3.444, −1.806] and [−0.660, 1.509]",
      "[−2.805, −1.227] and [0.637, 3]"
    ],
    correctAnswer: 2,
    hint: "A function is decreasing where its derivative is negative.",
    explanation: "We determine where f′(x) < 0. Those intervals are [−3.444, −1.806] and [−0.660, 1.509]."
  },
  {
    question: `<p>The temperature inside a vehicle is modeled by the function <em>f</em>, where <em>f</em>(<em>t</em>) is measured in degrees Fahrenheit and <em>t</em> is measured in minutes. The first derivative of <em>f</em> is given by f′(<em>t</em>) = <em>t</em>² − 3<em>t</em> + cos(<em>t</em>). At what times <em>t</em>, for 0 &lt; <em>t</em> &lt; 4, does the temperature attain a local minimum?</p>`,
    choices: [
      "0.354 only",
      "1.962",
      "3.299 only",
      "0.354 and 3.299"
    ],
    correctAnswer: 2,
    hint: "Local minimums occur when the derivative changes from negative to positive.",
    explanation: "Using the first derivative test, we find that the function attains a local minimum at t = 3.299."
  },
  {
    question: `<p>Let <em>f</em> be the function given by <em>f</em>(<em>x</em>) = x / ((<em>x</em> − 4)(<em>x</em> + 2)) on the closed interval [−7, 7]. Of the following intervals, on which can the Mean Value Theorem be applied to <em>f</em>?</p>
<ul class="bullet-list">
<li>[1, 3] because <em>f</em> is continuous on [−1, 3] and differentiable on (−1, 3).</li>
<li>[5, 7] because <em>f</em> is continuous on [5, 7] and differentiable on (5, 7).</li>
<li>[1, 5] because <em>f</em> is continuous on [1, 5] and differentiable on (1, 5).</li></ul>`,
    choices: [
      "None",
      "I only",
      "I and II only",
      "I, II, and III"
    ],
    correctAnswer: 2,
    hint: "The Mean Value Theorem applies when the function is both continuous and differentiable.",
    explanation: "The function has discontinuities at x = 4 and x = −2, so only I and II satisfy the conditions."
  },
  {
    question: `<p>Let <em>f</em> be a differentiable function with <em>f</em>(0) = −4 and <em>f</em>(10) = 11. Which of the following must be true for some <em>c</em> in the interval (0, 10)?</p>`,
    choices: [
      "f′(c) = 0, since the Extreme Value Theorem applies.",
      "f′(c) = (11 + (−4)) / 10, since the Mean Value Theorem applies.",
      "f′(c) = (11 − (−4)) / 10, since the Mean Value Theorem applies.",
      "f′(c) = 1.5, since the Intermediate Value Theorem applies."
    ],
    correctAnswer: 2,
    hint: "Apply the Mean Value Theorem to the interval [0, 10] using endpoint values.",
    explanation: "f′(c) = (f(10) − f(0)) / 10 = (11 + 4) / 10 = 1.5, so the theorem guarantees such a c."
  },
  {
    question: `<p>Let <em>f</em> be the function given by <em>f</em>(<em>x</em>) = (x + 4) / ((<em>x</em> − 1)(<em>x</em> + 3)) on the closed interval [−5, 5]. On which of the following closed intervals is the function <em>f</em> guaranteed by the Extreme Value Theorem to have an absolute maximum and an absolute minimum?</p>`,
    choices: [
      "[−5, 5]",
      "[−3, 1]",
      "[−2, 0]",
      "[0, 5]"
    ],
    correctAnswer: 2,
    hint: "The Extreme Value Theorem applies only if the function is continuous on the entire closed interval.",
    explanation: "The function has discontinuities at x = −3 and x = 1. The interval [−2, 0] avoids these, so the theorem applies."
  },
  {
    question: `<p>Let <em>f</em> be the function defined by <em>f</em>(<em>x</em>) = (<em>x</em> + 4) / ((<em>x</em> − 1)(<em>x</em> + 3)) on the closed interval [−5, 5]. The function <em>f</em> has no absolute minimum and no absolute maximum on its domain. Why does this not contradict the Extreme Value Theorem?</p>`,
    choices: [
      "The domain of <em>f</em> is not an open interval.",
      "The domain of <em>f</em> is not a closed and bounded interval.",
      "The function <em>f</em> is not continuous on its domain.",
      "The function <em>f</em> is not differentiable on its domain."
    ],
    correctAnswer: 1,
    hint: "Recall the conditions needed for the Extreme Value Theorem to guarantee max/min.",
    explanation: "The Extreme Value Theorem only applies to functions that are continuous on closed and bounded intervals. The domain here is not closed and bounded."
  },
  {
    question: `<p>Selected values of a continuous function <em>f</em> are given in the table above. Which of the following statements could be false?</p>
    <table><tr><th><em>x</em></th><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><th><em>f</em>(<em>x</em>)</th><td>1</td><td>14</td><td>20</td><td>31</td></tr></table>`,
    choices: [
      "By the Intermediate Value Theorem applied to <em>f</em> on the interval [2, 5], there is a value <em>c</em> such that <em>f</em>(<em>c</em>) = 10.",
      "By the Mean Value Theorem applied to <em>f</em> on the interval [2, 5], there is a value <em>c</em> such that <em>f</em>′(<em>c</em>) = 10.",
      "By the Extreme Value Theorem applied to <em>f</em> on the interval [2, 5], there is a value <em>c</em> such that <em>f</em>(<em>c</em>) ≤ <em>f</em>(<em>x</em>) for all <em>x</em> in [2, 5].",
      "By the Extreme Value Theorem applied to <em>f</em> on the interval [2, 5], there is a value <em>c</em> such that <em>f</em>(<em>c</em>) ≥ <em>f</em>(<em>x</em>) for all <em>x</em> in [2, 5]."
    ],
    correctAnswer: 1,
    hint: "Think about whether a derivative statement can be verified from the given table.",
    explanation: "The Mean Value Theorem requires differentiability. We can't confirm differentiability from the table, so (B) could be false."
  },
  {
    question: `<p>Let <em>f</em> be the function defined by <em>f</em>(<em>x</em>) = <em>x</em>³ − 6<em>x</em>² + 9<em>x</em> + 4 for 0 &lt; <em>x</em> &lt; 3. Which of the following statements is true?</p>`,
    choices: [
      "<em>f</em> is decreasing on the interval (0,1) because <em>f</em>′ &lt; 0 on the interval (0,1).",
      "<em>f</em> is increasing on the interval (0,1) because <em>f</em>′ &lt; 0 on the interval (0,1).",
      "<em>f</em> is decreasing on the interval (0,2) because <em>f</em>″ &lt; 0 on the interval (0,2).",
      "<em>f</em> is decreasing on the interval (1,3) because <em>f</em>′ &lt; 0 on the interval (1,3)."
    ],
    correctAnswer: 3,
    hint: "Analyze the sign of the first derivative in the intervals.",
    explanation: "The derivative is negative on (1, 3), meaning the function is decreasing there."
  },
  {
    question: `<p>Let <em>f</em> be the function defined by <em>f</em>(<em>x</em>) = <em>x</em>ln<em>x</em> for <em>x</em> &gt; 0. On what open interval is <em>f</em> decreasing?</p>`,
    choices: [
      "0 &lt; <em>x</em> &lt; 1/e only",
      "0 &lt; <em>x</em> &lt; 1",
      "<em>x</em> &gt; 1/e",
      "There is no such interval."
    ],
    correctAnswer: 0,
    hint: "Find where the derivative is negative.",
    explanation: "The derivative f′(x) = ln(x) + 1 is negative when x &lt; 1/e, so the function decreases there."
  },
  {
    question: `<p>Let <em>f</em> be a function with first derivative given by f′(<em>x</em>) = <em>x</em>(<em>x</em> − 5)²(<em>x</em> + 1). At what values of <em>x</em> does <em>f</em> have a relative maximum?</p>`,
    choices: [
      "−1 only",
      "0 only",
      "−1 and 5 only",
      "−1, 0, and 5 only"
    ],
    correctAnswer: 0,
    hint: "Use the First Derivative Test and look for sign changes.",
    explanation: "The function has a relative max at x = −1 because f′ changes from positive to negative there."
  },
  {
    question: `<p>The graph of f′, the derivative of the function f, is shown above for 0 &lt; <em>x</em> &lt; 9. Which of the following statements is true?</p>
    <img src='https://i.ibb.co/jvzwxN83/Screen-Shot-2025-05-06-at-1-58-34-AM.png;'  width="300"/>`,
    choices: [
      "f has one relative minimum and two relative maxima.",
      "f has two relative minima and one relative maximum.",
      "f has two relative minima and two relative maxima.",
      "f has three relative minima and two relative maxima."
    ],
    correctAnswer: 0,
    hint: "Look for where f′ changes sign.",
    explanation: "f has one min (f′ goes from − to +) and two maxes (f′ goes from + to −), matching choice A."
  },
 {
    question: `<p>The second derivative of the function <em>f</em> is given by <em>f</em><sup>″</sup>(<em>x</em>) = <em>x</em><sup>2</sup> cos((<em>x</em><sup>2</sup> + 2<em>x</em>)/6). At what values of <em>x</em> in the interval (–4, 3) does the graph of <em>f</em> have a point of inflection?</p>`,
    choices: [
      "2.229 only",
      "0 and 2.229",
      "–2.357 and 0.987",
      "–3.259, 0, and 1.603"
    ],
    correctAnswer: 0,
    hint: "A point of inflection occurs where the second derivative changes sign.",
    explanation: "The only point in the interval (–4, 3) where the second derivative changes sign is at x = 2.229."
  },
  {
    question: `<p>The second derivative of the function <em>f</em> is given by <em>f</em><sup>″</sup>(<em>x</em>) = sin((<em>x</em><sup>2</sup>)/8) – 2 cos <em>x</em>. The function <em>f</em> has many critical points, two of which are at <em>x</em> = 0 and <em>x</em> = 6.949. Which of the following statements is true?</p>`,
    choices: [
      "<em>f</em> has a local minimum at <em>x</em> = 0 and at <em>x</em> = 6.949.",
      "<em>f</em> has a local minimum at <em>x</em> = 0 and a local maximum at <em>x</em> = 6.949.",
      "<em>f</em> has a local maximum at <em>x</em> = 0 and a local minimum at <em>x</em> = 6.949.",
      "<em>f</em> has a local maximum at <em>x</em> = 0 and at <em>x</em> = 6.949."
    ],
    correctAnswer: 3,
    hint: "Check the concavity (via second derivative) at each critical point.",
    explanation: "The second derivative is negative at both points, indicating local maxima at x = 0 and x = 6.949."
  },
  {
    question: `<p>Let <em>f</em> be the function given by <em>f</em>(<em>x</em>) = 2<em>x</em><sup>3</sup> + 3<em>x</em><sup>2</sup> + 1. What is the absolute maximum value of <em>f</em> on the closed interval [–3, 1]?</p>`,
    choices: [
      "1",
      "2",
      "6",
      "26"
    ],
    correctAnswer: 2,
    hint: "Check endpoints and any critical points inside the interval.",
    explanation: "Evaluating the function at endpoints and local extrema gives a maximum value of 6."
  },
  {
    question: `<p>Let <em>f</em> be the function defined by <em>f</em>(<em>x</em>) = sin <em>x</em> + cos <em>x</em>. What is the absolute minimum value of <em>f</em> on the interval [0, 2π]?</p>`,
    choices: [
      "–2",
      "–√2",
      "–1",
      "0"
    ],
    correctAnswer: 1,
    hint: "Use trigonometric identities or calculus to find extrema of sin x + cos x.",
    explanation: "The minimum occurs at x = 5π/4 with value –√2."
  },
  {
    question: `<p>Let <em>g</em> be the function defined by <em>g</em>(<em>x</em>) = (<em>x</em><sup>2</sup> – <em>x</em> + 1)<em>e</em><sup><em>x</em></sup>. What is the absolute maximum value of <em>g</em> on the interval [–4, 1]?</p>`,
    choices: [
      "1",
      "e",
      "3e",
      "21/e<sup>4</sup>"
    ],
    correctAnswer: 1,
    hint: "Multiply values from the quadratic and exponential parts at critical points and endpoints.",
    explanation: "The function reaches its highest value at x = 1, yielding g(1) = e."
  },
  {
    question: `<p>The graph of <em>f</em><sup>′</sup>, the derivative of the function <em>f</em>, is shown above. On which of the following open intervals is the graph of <em>f</em> concave down?</p><img src="https://i.ibb.co/QF9q58RM/Screen-Shot-2025-05-06-at-2-12-03-AM.png;"  width="300">`,
    choices: [
      "(–5, –3) and (1, 6)",
      "(–3, 1) and (6, 8)",
      "(–1, 4)",
      "(4, 8)"
    ],
    correctAnswer: 0,
    hint: "Look for where the derivative graph is decreasing.",
    explanation: "Concavity down means the slope (f′) is decreasing."
  },
  {
    question: `<p>Let <em>f</em> be the function defined by <em>f</em>(<em>x</em>) = <em>x</em><sup>5</sup> – 10<em>x</em><sup>3</sup>. The graph of <em>f</em><sup>′</sup> is shown. On which of the following intervals is the graph of <em>f</em> concave up?</p><img src="https://i.ibb.co/67x9g9TL/Screen-Shot-2025-05-06-at-2-12-56-AM.png;"  width="300">`,
    choices: [
      "x < –√3 and 0 < x < √3",
      "–√3 < x < 0 and x > √3",
      "x < –√6 and x > √6",
      "–√6 < x < √6"
    ],
    correctAnswer: 1,
    hint: "Concave up means f′ is increasing.",
    explanation: "f′ is increasing between –√3 and 0, and also after √3."
  },
  {
    question: `<p>The Second Derivative Test cannot be used to conclude that x = 2 is the location of a relative minimum or relative maximum for which of the following functions?</p>`,
    choices: [
      "f(x) = cos(x – 2), where f′(x) = –sin(x – 2)",
      "f(x) = xe<sup>–x<sup>2</sup></sup>, where f′(x) = e<sup>–x<sup>2</sup></sup> – 2xe<sup>–x<sup>2</sup></sup>",
      "f(x) = x<sup>2</sup> – 4x – 2, where f′(x) = 2x – 4",
      "f(x) = x<sup>3</sup> – 6x<sup>2</sup> + 12x + 1, where f′(x) = 3x<sup>2</sup> – 12x + 12"
    ],
    correctAnswer: 3,
    hint: "If f″(2) = 0, the test fails.",
    explanation: "In choice D, the second derivative is zero at x = 2, so the Second Derivative Test cannot be used."
  },
  {
    question: `<p>The graph of f″ is shown. On this interval, f has only one critical point, which occurs at x = 6. Which of the following statements is true about the function f on [0, 9]?</p><img src="https://i.ibb.co/SDHMc371/Screen-Shot-2025-05-06-at-2-14-14-AM.png;"  width="300">`,
    choices: [
      "f has a relative minimum at x = 6 but not an absolute minimum.",
      "The absolute minimum of f is at x = 6.",
      "f has a relative maximum at x = 6 but not an absolute maximum.",
      "The absolute maximum of f is at x = 6."
    ],
    correctAnswer: 1,
    hint: "If x = 6 is the only critical point and concave up, it’s the absolute minimum.",
    explanation: "Because it's the only critical point and f″ > 0, it’s a minimum—and the only one."
  },
  {
    question: `<p>The graph of f′ is shown. On which intervals is f both decreasing and concave up?</p><img src="https://i.ibb.co/4ZGm549g/Screen-Shot-2025-05-06-at-2-14-50-AM.png;"  width="300">`,
    choices: [
      "(–8, 0) and (4, 7)",
      "(–6, –3) and (4, 6.3) only",
      "(–4, –3) and (4, 6.3) only",
      "(–8, –6), (–3, 0), and (6.3, 7) only"
    ],
    correctAnswer: 3,
    hint: "Decreasing = f′ < 0; Concave up = f′ increasing.",
    explanation: "Check where f′ is negative and increasing. These regions match choice D."
  },
 {
    question: `<p>Let <em>f</em> be a continuous function on the closed interval [2, 10], and suppose that <em>f</em> is differentiable on the open interval (2, 10). Given that <em>f</em>(2) = 5 and <em>f</em>(10) = 21, what value of <em>c</em> must satisfy the conclusion of the Mean Value Theorem for <em>f</em> on the interval [2, 10]?</p>`,
    choices: [
      "A. c = 5 because f'(5) = [f(10) - f(2)] / (10 - 2)",
      "B. c = 6 because f'(6) = [f(2) - f(10)] / (2 - 10)",
      "C. c = 7 because f'(7) = [f(10) - f(2)] / (10 - 2)",
      "D. c = 4 because f'(4) = [f(2) + f(10)] / 2"
    ],
    correctAnswer: 2,
    hint: "Use the Mean Value Theorem: f'(c) = [f(b) - f(a)] / (b - a)",
    explanation: "The Mean Value Theorem states that there exists a number c in (2, 10) such that f'(c) = (f(10) - f(2)) / (10 - 2) = (21 - 5) / 8 = 2. Since f'(7) equals this, the correct value of c is 7."
  },
{
    question: `<p>Let <em>g</em>(<em>x</em>) be a function such that <em>g</em>(<em>x</em>) = <em>x</em><sup>3</sup> - 6<em>x</em><sup>2</sup> + 9<em>x</em> + 1. At which value of <em>x</em> does <em>g</em> attain an absolute minimum on the interval [0, 5]?</p>`,
    choices: [
      "A. x = 0",
      "B. x = 1",
      "C. x = 2",
      "D. x = 5"
    ],
    correctAnswer: 0,
    hint: "Use the Candidates Test: evaluate endpoints and critical points.",
    explanation: "g'(x) = 3x² - 12x + 9. Critical points are x = 1, 3. Evaluate g(0), g(1), g(3), g(5). Minimum occurs at x = 0 and x = 3, both give g(x) = 1."
  },
  {
    question: `<p>Let <em>f</em>(<em>x</em>) be a differentiable function with f '(x) = (x - 2)(x + 1)(x - 4). On which intervals is f decreasing?</p>`,
    choices: [
      "A. (–∞, –1) and (2, 4)",
      "B. (–1, 2) and (4, ∞)",
      "C. (–∞, –1) and (4, ∞)",
      "D. (–1, 2) and (2, 4)"
    ],
    correctAnswer: 1,
    hint: "Use the First Derivative Test: check the sign of f ' between critical points.",
    explanation: "f ' is negative (decreasing) on (–1, 2) and (4, ∞) based on test points between zeros of f '."
  },
  {
    question: `<p>A particle moves along a line so that its position at time t is given by s(t) = t³ – 6t² + 9t + 1. When is the particle at rest?</p>`,
    choices: [
      "A. t = 0",
      "B. t = 1 and t = 3",
      "C. t = 1 and t = 2",
      "D. t = 3 only"
    ],
    correctAnswer: 1,
    hint: "The particle is at rest when velocity s′(t) = 0.",
    explanation: "s′(t) = 3t² – 12t + 9 = 3(t - 1)(t - 3). So t = 1 and t = 3 are times when the particle is at rest."
  },
  {
    question: `<p>Let f(x, y) be defined implicitly by the equation x² + y² = 25. What is dy/dx in terms of x and y?</p>`,
    choices: [
      "A. dy/dx = –x / y",
      "B. dy/dx = –2x / 2y",
      "C. dy/dx = –y / x",
      "D. dy/dx = x / y"
    ],
    correctAnswer: 0,
    hint: "Differentiate both sides implicitly with respect to x.",
    explanation: "Implicit differentiation gives 2x + 2y(dy/dx) = 0 → dy/dx = –x/y."
  },
{
    question: `<p>Let <em>f</em> be a function such that f ''(x) = 6x – 12. Find the x-values where the graph of f has a point of inflection.</p>`,
    choices: [
      "A. x = 2",
      "B. x = –2",
      "C. x = 0 and x = 4",
      "D. x = 1 and x = 3"
    ],
    correctAnswer: 0,
    hint: "Set f ''(x) = 0 and check where concavity changes.",
    explanation: "f ''(x) = 6x – 12 → x = 2. f '' changes sign around x = 2, so this is a point of inflection."
  },
  {
    question: `<p>Let f be defined implicitly by x²y + y² = 10. Find dy/dx at the point (1, 2).</p>`,
    choices: [
      "A. 3",
      "B. –2",
      "C. 0",
      "D. –1"
    ],
    correctAnswer: 3,
    hint: "Use implicit differentiation with product and chain rule.",
    explanation: "Differentiate: 2xy + x²(dy/dx) + 2y(dy/dx) = 0. Plug in (1,2): 2 + 1(dy/dx) + 4(dy/dx) = 0 → dy/dx = –2/5."
  },
  {
    question: `<p>Which of the following must be true if a continuous function f has both a local maximum and a local minimum on an open interval (a, b)?</p>`,
    choices: [
      "A. f is constant on (a, b)",
      "B. f '(x) = 0 for some x in (a, b)",
      "C. f ''(x) > 0 on (a, b)",
      "D. f is not differentiable on (a, b)"
    ],
    correctAnswer: 1,
    hint: "Think of the First Derivative Test.",
    explanation: "By Rolle’s Theorem, if f has both a max and min in (a, b), f '(x) = 0 for some x in (a, b)."
  },
  {
    question: `<p>A farmer wants to build a rectangular pen with one side against a barn wall and 120 meters of fencing for the remaining three sides. What dimensions maximize the area?</p>`,
    choices: [
      "A. 40m by 40m",
      "B. 60m by 30m",
      "C. 30m by 60m",
      "D. 20m by 50m"
    ],
    correctAnswer: 1,
    hint: "Use A = x(120 – 2x).",
    explanation: "Maximize A(x) = x(120 – 2x) = 120x – 2x² → A′(x) = 120 – 4x → x = 30, so dimensions are 60 by 30."
  },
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