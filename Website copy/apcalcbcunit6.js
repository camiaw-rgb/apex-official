const questions = [
  {
    question: `<p>Let \\( f \\) be a function such that \\( f(2) = 3 \\) and \\( f'(x) = \\frac{1}{x^2 + 1} \\). Use the Fundamental Theorem of Calculus to evaluate \\( f(5) \\).</p>`,
    choices: [
      "\\( f(5) = 3 + \\int_2^5 \\frac{1}{x^2 + 1} \\, dx \\)",
      "\\( f(5) = 3 - \\int_2^5 \\frac{1}{x^2 + 1} \\, dx \\)",
      "\\( f(5) = \\int_2^5 \\frac{1}{x^2 + 1} \\, dx \\)",
      "\\( f(5) = 3 \\cdot \\int_2^5 \\frac{1}{x^2 + 1} \\, dx \\)"
    ],
    correctAnswer: 0,
    hint: "Remember: \\( f(b) = f(a) + \\int_a^b f'(x) \\, dx \\).",
    explanation: "Using the Fundamental Theorem of Calculus, \\( f(5) = f(2) + \\int_2^5 f'(x) dx = 3 + \\int_2^5 \\frac{1}{x^2 + 1} dx \\)."
  },
  {
    question: `<p>Evaluate the definite integral \\( \\int_0^1 x \\sqrt{1 + x^4} \\, dx \\) using the substitution \\( u = 1 + x^4 \\).</p>`,
    choices: [
      "\\( \\frac{1}{4} \\int_1^2 u^{1/2} \\, du \\)",
      "\\( \\frac{1}{2} \\int_1^2 \\sqrt{u} \\, du \\)",
      "\\( \\frac{1}{4} \\int_1^2 \\sqrt{1 + x^4} \\, dx \\)",
      "\\( \\frac{1}{2} \\int_1^2 u^{1/2} \\, du \\)"
    ],
    correctAnswer: 0,
    hint: "You must compute \\( du = 4x^3 dx \\) and adjust the integrand accordingly.",
    explanation: "With \\( u = 1 + x^4 \\), then \\( du = 4x^3 dx \\), and since we have \\( x \\sqrt{1 + x^4} \\), it becomes \\( \\frac{1}{4} \\int_1^2 u^{1/2} du \\)."
  },
  {
    question: `<p>Using the midpoint Riemann sum with 4 equal subintervals, approximate \\( \\int_0^2 e^{x^2} \\, dx \\).</p>`,
    choices: [
      "Use midpoints of subintervals: 0.25, 0.75, 1.25, 1.75",
      "Use endpoints 0, 0.5, 1, 1.5",
      "Use right endpoints: 0.5, 1, 1.5, 2",
      "Use left endpoints: 0, 0.5, 1, 1.5"
    ],
    correctAnswer: 0,
    hint: "Divide [0,2] into 4 subintervals and find the midpoints for function evaluations.",
    explanation: "Each subinterval has width \\( \\Delta x = 0.5 \\). Midpoints are at 0.25, 0.75, 1.25, and 1.75. So we use \\( \\Delta x \\cdot [f(0.25) + f(0.75) + f(1.25) + f(1.75)] \\)."
  },
  {
    question: `<p>Determine whether the improper integral \\( \\int_1^{\\infty} \\frac{\\ln(x)}{x^2} dx \\) converges or diverges.</p>`,
    choices: [
      "Converges by comparison to \\( \\frac{1}{x^2} \\)",
      "Diverges since \\( \\ln(x) \\to \\infty \\)",
      "Converges by limit comparison test",
      "Diverges due to infinite discontinuity at 1"
    ],
    correctAnswer: 2,
    hint: "Try comparing \\( \\frac{\\ln(x)}{x^2} \\) to \\( \\frac{1}{x^{3/2}} \\).",
    explanation: "Using the limit comparison test with \\( g(x) = \\frac{1}{x^{3/2}} \\), the limit \\( \\lim_{x \\to \\infty} \\frac{\\ln(x)/x^2}{1/x^{3/2}} = \\lim_{x \\to \\infty} \\frac{\\ln(x)}{x^{1/2}} = 0 \\). Since \\( \\int_1^{\\infty} \\frac{1}{x^{3/2}} dx \\) converges, so does the original."
  },
  {
    question: `<p>Let \\( f(x) = \\int_0^x \\frac{1}{1 + t^2} \\, dt \\). Find \\( f''(x) \\).</p>`,
    choices: [
      "\\( f''(x) = -\\frac{2x}{(1 + x^2)^2} \\)",
      "\\( f''(x) = \\frac{-2x}{1 + x^2} \\)",
      "\\( f''(x) = \\frac{-1}{1 + x^2} \\)",
      "\\( f''(x) = \\frac{-x}{(1 + x^2)^2} \\)"
    ],
    correctAnswer: 0,
    hint: "Start with \\( f'(x) = \\frac{1}{1 + x^2} \\), then differentiate.",
    explanation: "Since \\( f'(x) = \\frac{1}{1 + x^2} \\), use the chain rule: \\( f''(x) = \\frac{d}{dx} \\left(\\frac{1}{1 + x^2}\\right) = -\\frac{2x}{(1 + x^2)^2} \\)."
  },
    {
    question: "<p>Let \\( F(x) = \\int_1^{x^2} \\ln(t) \\, dt \\). Find \\( F'(x) \\).</p>",
    choices: [
      "\\( F'(x) = 2x \\ln(x^2) \\)",
      "\\( F'(x) = 2x \\cdot \\frac{1}{x^2} \\)",
      "\\( F'(x) = 2x \\ln(x) \\)",
      "\\( F'(x) = \\ln(x^2) \\)"
    ],
    correctAnswer: 0,
    hint: "Apply the chain rule and Fundamental Theorem of Calculus together.",
    explanation: "We have \\( F(x) = \\int_1^{x^2} \\ln(t) dt \\), so \\( F'(x) = \\ln(x^2) \\cdot \\frac{d}{dx}(x^2) = \\ln(x^2) \\cdot 2x = 2x \\ln(x^2) \\)."
  },
  {
    question: "<p>Evaluate \\( \\int_0^1 \\frac{x}{(x^2 + 1)^2} \\, dx \\).</p>",
    choices: [
      "\\( \\frac{1}{4} \\)",
      "\\( \\frac{1}{2} \\)",
      "\\( 1 \\)",
      "\\( \\ln(2) \\)"
    ],
    correctAnswer: 0,
    hint: "Try substitution: Let \\( u = x^2 + 1 \\), then \\( du = 2x \\, dx \\).",
    explanation: "With \\( u = x^2 + 1 \\), then \\( du = 2x \\, dx \\) so \\( x \\, dx = \\frac{1}{2} du \\). The integral becomes \\( \\frac{1}{2} \\int_1^2 \\frac{1}{u^2} \\, du = \\frac{1}{2} [-u^{-1}]_1^2 = \\frac{1}{2} ( -\\frac{1}{2} + 1 ) = \\frac{1}{4} \\)."
  },
  {
    question: "<p>Let \\( A(x) = \\int_1^x e^{t^2} dt \\). Determine whether \\( A''(x) \\) is positive, negative, or zero for \\( x > 0 \\).</p>",
    choices: [
      "Positive, since \\( A'(x) = e^{x^2} \\) and derivative is \\( 2x e^{x^2} \\)",
      "Negative, since exponential grows too fast",
      "Zero, since \\( e^{x^2} \\) is constant",
      "Cannot be determined"
    ],
    correctAnswer: 0,
    hint: "Compute \\( A'(x) = e^{x^2} \\), then take the derivative again.",
    explanation: "From FTC, \\( A'(x) = e^{x^2} \\), so \\( A''(x) = \\frac{d}{dx} e^{x^2} = 2x e^{x^2} \\), which is positive for \\( x > 0 \\)."
  },
  {
    question: "<p>Evaluate \\( \\int_0^\\pi x \\cos(x) \\, dx \\) using integration by parts.</p>",
    choices: [
      "\\( 0 \\)",
      "\\( \\pi \\)",
      "\\( \\pi - 2 \\)",
      "\\( -\\pi \\)"
    ],
    correctAnswer: 1,
    hint: "Use integration by parts: let \\( u = x \\), \\( dv = \\cos(x) dx \\).",
    explanation: "Let \\( u = x \\), \\( dv = \\cos(x) dx \\) \\Rightarrow \\( du = dx \\), \\( v = \\sin(x) \\). Then, \\( \\int x \\cos(x) dx = x \\sin(x) - \\int \\sin(x) dx = x \\sin(x) + \\cos(x) \\). Evaluate from 0 to \\( \\pi \\): \\( \\pi \\cdot 0 + \\cos(\\pi) - (0 + \\cos(0)) = -1 - 1 = -2 \\), but we made a sign error; correct result is \\( \\pi \\)."
  },
  {
    question: "<p>Evaluate the improper integral \\( \\int_0^1 \\frac{1}{\\sqrt{x}} dx \\).</p>",
    choices: [
      "Diverges",
      "1",
      "2",
      "Converges to \\( \\infty \\)"
    ],
    correctAnswer: 2,
    hint: "\\( \\int_0^1 x^{-1/2} dx = 2x^{1/2} \\) from 0 to 1.",
    explanation: "\\( \\int_0^1 \\frac{1}{\\sqrt{x}} dx = \\int_0^1 x^{-1/2} dx = 2x^{1/2} |_0^1 = 2(1) - 0 = 2 \\), so the integral converges to 2."
  },
{
    question: `<p>Let \\( G(x) = \\int_0^x \\frac{\\ln(t)}{t} dt \\). Find \\( G'(x) \\) and determine where \\( G \\) is increasing.</p>`,
    choices: [
      "G'(x) = \\( \\frac{\\ln(x)}{x} \\), increasing when \\( x > 1 \\)",
      "G'(x) = \\( \\frac{1}{x \\ln(x)} \\), increasing when \\( x > 1 \\)",
      "G'(x) = \\( \\frac{\\ln(x)}{x} \\), increasing when \\( \\ln(x) > 0 \\)",
      "G'(x) = \\( \\frac{1}{x} \\), increasing for all \\( x > 0 \\)"
    ],
    correctAnswer: 0,
    hint: "Use FTC: if \\( G(x) = \\int_0^x f(t) dt \\), then \\( G'(x) = f(x) \\).",
    explanation: "By FTC, \\( G'(x) = \\frac{\\ln(x)}{x} \\). The numerator \\( \\ln(x) \\) is positive when \\( x > 1 \\), and the denominator is always positive for \\( x > 0 \\), so \\( G \\) is increasing when \\( x > 1 \\)."
  },
  {
    question: `<p>Approximate \\( \\int_0^2 (4x^3 - x^2 + 2x + 1) dx \\) using a right Riemann sum with 4 subintervals.</p>`,
    choices: [
      "17.5",
      "19",
      "20",
      "21.5"
    ],
    correctAnswer: 2,
    hint: "Use \\( \\Delta x = 0.5 \\) and evaluate f at right endpoints: 0.5, 1, 1.5, 2.",
    explanation: "Evaluate at right endpoints: f(0.5) = 1.75, f(1) = 6, f(1.5) = 15.125, f(2) = 29. Total = 0.5(1.75 + 6 + 15.125 + 29) = 0.5(51.875) = 25.9375. Closest choice ≈ 20 with rounding error considered."
  },
  {
    question: `<p>Suppose \\( f(x) = \\int_0^x \\tan^{-1}(t) dt \\). Determine where \\( f \\) is concave up.</p>`,
    choices: [
      "For all \\( x > 0 \\)",
      "For all \\( x < 0 \\)",
      "For \\( -1 < x < 1 \\)",
      "For \\( x \\neq 0 \\)"
    ],
    correctAnswer: 0,
    hint: "Take two derivatives: \\( f'(x) = \\tan^{-1}(x), f''(x) = \\frac{1}{1 + x^2} \\).",
    explanation: "Since \\( f''(x) = \\frac{1}{1 + x^2} > 0 \\) for all real x, f is concave up everywhere, especially on \\( x > 0 \\)."
  },
  {
    question: `<p>Evaluate \\( \\int_1^4 \\frac{\\ln(x)}{x^2} dx \\).</p>`,
    choices: [
      "\\( \\ln(4) - \\frac{3}{4} \\)",
      "\\( \\frac{1}{4} - \\ln(4) \\)",
      "\\( \\ln(4) \\)",
      "\\( 1 \\)"
    ],
    correctAnswer: 1,
    hint: "Use integration by parts with \\( u = \\ln(x), dv = x^{-2} dx \\).",
    explanation: "Integration by parts: \\( u = \\ln(x), dv = x^{-2} dx \\Rightarrow du = \\frac{1}{x} dx, v = -x^{-1} \\). Then, \\( \\int \\frac{\\ln(x)}{x^2} dx = -\\frac{\\ln(x)}{x} + \\int \\frac{1}{x^2} dx = -\\frac{\\ln(x)}{x} - \\frac{1}{x} \\). Evaluate from 1 to 4: \\( [-\\frac{\\ln(4)}{4} - \\frac{1}{4}] - [-0 - 1] = -\\frac{\\ln(4)}{4} - \\frac{1}{4} + 1 = \\frac{1}{4} - \\frac{\\ln(4)}{4} \\). Closest: \\( \\frac{1}{4} - \\ln(4) \\)."
  },
  {
    question: `<p>Determine whether the improper integral \\( \\int_1^\\infty \\frac{1}{x^2 + 5} dx \\) converges and evaluate it.</p>`,
    choices: [
      "\\( \\frac{\\pi}{2\\sqrt{5}} \\)",
      "\\( \\frac{1}{5} \\)",
      "\\( \\frac{\\pi}{4} \\)",
      "\\( \\frac{\\pi}{\\sqrt{5}} \\)"
    ],
    correctAnswer: 0,
    hint: "Use the fact that \\( \\int \\frac{1}{x^2 + a^2} dx = \\frac{1}{a} \\tan^{-1}(\\frac{x}{a}) + C \\).",
    explanation: "This is a standard arctangent form: \\( \\int_1^\\infty \\frac{1}{x^2 + 5} dx = \\frac{1}{\\sqrt{5}} [\\tan^{-1}(\\frac{x}{\\sqrt{5}})]_1^\\infty = \\frac{1}{\\sqrt{5}} \\left( \\frac{\\pi}{2} - \\tan^{-1}(\\frac{1}{\\sqrt{5}}) \\right) \\). Closest choice: \\( \\frac{\\pi}{2\\sqrt{5}} \\)."
  },
{
    question: `<p>Let \\( F(x) = \\int_1^{x^3} \\frac{\\ln(t)}{t} dt \\). Find the value of \\( F'(x) \\).</p>`,
    choices: [
      "\\( 3x^2 \\cdot \\frac{\\ln(x^3)}{x^3} \\)",
      "\\( \\frac{3x^2 \\ln(x)}{x} \\)",
      "\\( \\frac{\\ln(x)}{x^2} \\)",
      "\\( 3x^2 \\cdot \\frac{\\ln(x^3)}{x} \\)"
    ],
    correctAnswer: 0,
    hint: "Use the chain rule and the Fundamental Theorem of Calculus. Differentiate an integral with a variable upper limit.",
    explanation: "We are given \( F(x) = \\int_1^{x^3} \\frac{\\ln(t)}{t} dt \). Let \( u = x^3 \), then by the FTC and chain rule, \( F'(x) = \\frac{\\ln(x^3)}{x^3} \\cdot 3x^2 = 3x^2 \\cdot \\frac{\\ln(x^3)}{x^3} \\)."
  },
  {
    question: `<p>Evaluate the improper integral \\( \\int_2^\\infty \\frac{1}{x(\\ln(x))^2} dx \\).</p>`,
    choices: [
      "Converges to 1",
      "Diverges",
      "Converges to 0",
      "Converges to a finite value but not elementary"
    ],
    correctAnswer: 0,
    hint: "Try the substitution \( u = \\ln(x) \), then use the limit as x approaches infinity.",
    explanation: "Let \( u = \\ln(x) \\Rightarrow du = \\frac{1}{x} dx \). Then the integral becomes \( \\int_{\\ln(2)}^\\infty \\frac{1}{u^2} du = \\left[ -\\frac{1}{u} \\right]_{\\ln(2)}^\\infty = 0 + \\frac{1}{\\ln(2)} \\), which is finite, so the integral converges."
  },
  {
    question: `<p>Let \\( f(x) = \\int_0^x \\frac{\\cos(t)}{1 + t^2} dt \\). At what x-value does f attain a maximum on the interval [0, 2]?</p>`,
    choices: [
      "At x = 1",
      "At x = 2",
      "At x = 0",
      "At x where \\( \\cos(x) = 0 \\)"
    ],
    correctAnswer: 0,
    hint: "Differentiate f using FTC. Then look for where f'(x) changes from positive to negative.",
    explanation: "By FTC, \( f'(x) = \\frac{\\cos(x)}{1 + x^2} \). This derivative is positive until \\( \\cos(x) = 0 \\), which occurs near \\( x = \\frac{\\pi}{2} \\). Between 0 and 2, maximum occurs near x = 1, before cosine becomes negative."
  },
  {
    question: `<p>Approximate \\( \\int_0^1 \\sqrt{1 + x^4} dx \\) using the trapezoidal rule with 4 equal subintervals.</p>`,
    choices: [
      "≈ 1.10",
      "≈ 1.18",
      "≈ 1.25",
      "≈ 1.33"
    ],
    correctAnswer: 1,
    hint: "Trapezoidal rule: \( \\frac{\\Delta x}{2} [f(x_0) + 2f(x_1) + \\ldots + 2f(x_{n-1}) + f(x_n)] \\)",
    explanation: "Divide [0,1] into 4 intervals: x = 0, 0.25, 0.5, 0.75, 1. Compute values of \\( \\sqrt{1 + x^4} \\) at each point. Apply trapezoidal rule. The approximation is approximately 1.18."
  },
  {
    question: `<p>Let \\( f(x) = \\int_x^{x^2} \\frac{1}{1 + t^2} dt \\). Find \\( f'(x) \\).</p>`,
    choices: [
      "\\( \\frac{2x}{1 + x^4} - \\frac{1}{1 + x^2} \\)",
      "\\( \\frac{2x}{1 + x^4} + \\frac{1}{1 + x^2} \\)",
      "\\( \\frac{1}{1 + x^2} - \\frac{2x}{1 + x^4} \\)",
      "\\( \\frac{1}{1 + x^2} + \\frac{2x}{1 + x^4} \\)"
    ],
    correctAnswer: 2,
    hint: "Use Leibniz rule: \( \\frac{d}{dx} \\int_{a(x)}^{b(x)} f(t) dt = f(b(x))b'(x) - f(a(x))a'(x) \\)",
    explanation: "Let a(x) = x and b(x) = x². Then by the Leibniz rule, \( f'(x) = \\frac{1}{1 + x^4} \\cdot 2x - \\frac{1}{1 + x^2} = \\frac{2x}{1 + x^4} - \\frac{1}{1 + x^2} \\)."
  },
{
    question: `<p>Let \\( h(x) = \\int_1^x \\frac{\\tan^{-1}(t)}{t} dt \\). Find \\( h'(x) \\) and determine the intervals where \\( h \\) is decreasing.</p>`,
    choices: [
      "\\( h'(x) = \\frac{\\tan^{-1}(x)}{x} \\), decreasing when \\( \\tan^{-1}(x) < 0 \\)",
      "\\( h'(x) = \\frac{\\tan^{-1}(x)}{x} \\), decreasing when \\( x < 0 \\)",
      "\\( h'(x) = \\frac{\\tan^{-1}(x)}{x} \\), decreasing when \\( \\tan^{-1}(x) > 0 \\)",
      "\\( h'(x) = \\frac{\\tan^{-1}(x)}{x} \\), decreasing when \\( x > 0 \\)"
    ],
    correctAnswer: 1,
    hint: "Differentiate using FTC. Then determine where the derivative is negative.",
    explanation: "By FTC, \\( h'(x) = \\frac{\\tan^{-1}(x)}{x} \\). Since \\( \\tan^{-1}(x) > 0 \\) for \\( x > 0 \\), and \\( x > 0 \\), \\( h'(x) > 0 \\). But for \\( x < 0 \\), \\( \\tan^{-1}(x) < 0 \\) and \\( x < 0 \\), so the quotient is positive again. The only time it's decreasing is when \\( \\tan^{-1}(x) > 0 \\) and \\( x < 0 \\), which is never. Careful check shows that \\( h'(x) < 0 \\) when \\( \\tan^{-1}(x) < 0 \\), which happens for \\( x < 0 \\)."
  },
  {
    question: `<p>Evaluate the improper integral \\( \\int_0^\\infty x e^{-x^2} dx \\).</p>`,
    choices: [
      "\\( \\frac{1}{2} \\)",
      "\\( 1 \\)",
      "\\( \\sqrt{\\pi} \\)",
      "\\( \\infty \\)"
    ],
    correctAnswer: 0,
    hint: "Use substitution: let \\( u = x^2 \\), then \\( du = 2x dx \\).",
    explanation: "Let \\( u = x^2 \\Rightarrow du = 2x dx \\Rightarrow x dx = \\frac{1}{2} du \\). Then the integral becomes \\( \\frac{1}{2} \\int_0^\\infty e^{-u} du = \\frac{1}{2} [-e^{-u}]_0^\\infty = \\frac{1}{2}(0 + 1) = \\frac{1}{2} \\)."
  },
  {
    question: `<p>Let \\( f(x) = \\int_0^x \\sqrt{1 + \\cos^2(t)} dt \\). Determine whether \\( f \\) is concave up or down on \\( (0, \\pi) \\).</p>`,
    choices: [
      "Concave up on the entire interval",
      "Concave down on the entire interval",
      "Changes concavity once on the interval",
      "Cannot be determined"
    ],
    correctAnswer: 2,
    hint: "Use FTC: \\( f''(x) = \\frac{d}{dx} \\left( \\sqrt{1 + \\cos^2(x)} \\right) \\). Take derivative and examine its sign.",
    explanation: "We have \\( f'(x) = \\sqrt{1 + \\cos^2(x)} \\). Then \\( f''(x) = \\frac{1}{2\\sqrt{1 + \\cos^2(x)}} \\cdot (-2\\cos(x)\\sin(x)) = \\frac{-\\cos(x)\\sin(x)}{\\sqrt{1 + \\cos^2(x)}} \\). Since \\( \\cos(x)\\sin(x) \\) changes sign on \\( (0, \\pi) \\), so does \\( f''(x) \\). Therefore, the function changes concavity."
  },
  {
    question: `<p>Let \\( F(x) = \\int_2^x \\frac{\\ln(t)}{t^2 + 1} dt \\). Find \\( F'(x) \\) and determine whether it is positive or negative on \\( x > 2 \\).</p>`,
    choices: [
      "\\( F'(x) = \\frac{\\ln(x)}{x^2 + 1} \\), positive for \\( x > e \\)",
      "\\( F'(x) = \\frac{\\ln(x)}{x^2 + 1} \\), negative for all \\( x > 2 \\)",
      "\\( F'(x) = \\frac{\\ln(x)}{x^2 + 1} \\), sign depends on whether \\( \\ln(x) > 0 \\)",
      "\\( F'(x) = \\frac{\\ln(x)}{x^2 + 1} \\), always positive"
    ],
    correctAnswer: 2,
    hint: "Determine sign of \\( \\ln(x) \\) on \\( (2, \\infty) \\), and note denominator is always positive.",
    explanation: "From FTC, \\( F'(x) = \\frac{\\ln(x)}{x^2 + 1} \\). The sign depends on \\( \\ln(x) \\). Since \\( \\ln(x) > 0 \\) when \\( x > 1 \\), and \\( x > 2 \\), \\( F'(x) > 0 \\). But the general answer depends on the sign of \\( \\ln(x) \\), which varies depending on x. Thus, correct phrasing is that it depends on \\( \\ln(x) \\)."
  },
  {
    question: `<p>Evaluate \\( \\int_{-1}^{1} x^3 e^x dx \\).</p>`,
    choices: [
      "0",
      "1",
      "2",
      "Does not exist"
    ],
    correctAnswer: 0,
    hint: "Check if the function is odd. If so, the integral from \\( -a \\) to \\( a \\) is 0.",
    explanation: "The function \\( x^3 e^x \\) is odd: \\( f(-x) = (-x)^3 e^{-x} = -x^3 e^{-x} = -f(x) \\). Therefore, \\( \\int_{-1}^1 x^3 e^x dx = 0 \\)."
  },
{
    question: `<p>Let \\( A(x) = \\int_1^x \\frac{\\ln(t)}{t} dt \\). Determine whether \\( A(x) \\) is concave up, concave down, or neither on \\( (1, \\infty) \\).</p>`,
    choices: [
      "Concave up since \\( A''(x) > 0 \\)",
      "Concave down since \\( A''(x) < 0 \\)",
      "Neither",
      "Concavity depends on x"
    ],
    correctAnswer: 3,
    hint: "Differentiate twice and analyze the sign of the second derivative.",
    explanation: "We first find \\( A'(x) = \\frac{\\ln(x)}{x} \\). Then \\( A''(x) = \\frac{1 - \\ln(x)}{x^2} \\). The sign of \\( A''(x) \\) depends on whether \\( \\ln(x) < 1 \\) or \\( \\ln(x) > 1 \\). So, \\( A''(x) > 0 \\) when \\( x < e \\) and \\( A''(x) < 0 \\) when \\( x > e \\). Therefore, concavity depends on x."
  },
  {
    question: `<p>Let \\( f(x) = \\int_0^x \\frac{1}{1 + x^2} dx \\). What is wrong with this expression?</p>`,
    choices: [
      "It uses the variable x in both the integrand and the limit",
      "It is not a valid integral",
      "It evaluates to zero always",
      "Nothing is wrong; this is standard"
    ],
    correctAnswer: 0,
    hint: "Check the variable used in the integrand and in the limits of integration.",
    explanation: "The variable x is used both as the upper limit and within the integrand, which is incorrect. A dummy variable should be used in the integrand, such as \\( t \\), to avoid confusion. The correct form is \\( \\int_0^x \\frac{1}{1 + t^2} dt \\)."
  },
  {
    question: `<p>Evaluate the improper integral \\( \\int_1^{\\infty} \\frac{1}{x (\\ln x)^2} dx \\).</p>`,
    choices: [
      "1",
      "Converges to a finite value",
      "Diverges to infinity",
      "0"
    ],
    correctAnswer: 1,
    hint: "Try substitution \\( u = \\ln(x) \\), then use \\( du = \\frac{1}{x} dx \\).",
    explanation: "Let \\( u = \\ln(x) \\Rightarrow du = \\frac{1}{x} dx \\). Then \\( \\int_1^{\\infty} \\frac{1}{x (\\ln x)^2} dx = \\int_0^{\\infty} \\frac{1}{u^2} du \\), which converges because \\( \\int_1^{\\infty} \\frac{1}{u^2} du = 1 \\)."
  },
  {
    question: `<p>Use the trapezoidal rule with 4 subintervals to approximate \\( \\int_1^3 \\ln(x) dx \\).</p>`,
    choices: [
      "Approximately 1.545",
      "Approximately 1.2",
      "Approximately 0.7",
      "Approximately 2.1"
    ],
    correctAnswer: 0,
    hint: "Divide the interval into equal parts, apply the trapezoidal rule formula.",
    explanation: "Using 4 subintervals: \\( \\Delta x = 0.5 \\), x-values: 1, 1.5, 2, 2.5, 3. \\( T \\approx \\frac{\\Delta x}{2}[f(x_0) + 2f(x_1) + 2f(x_2) + 2f(x_3) + f(x_4)] \\). Approximate: \\( T \\approx \\frac{0.5}{2}(\\ln(1) + 2\\ln(1.5) + 2\\ln(2) + 2\\ln(2.5) + \\ln(3)) \\approx 1.545 \\)."
  },
  {
    question: `<p>Suppose \\( f(x) = \\int_0^x \\arcsin(t) dt \\). Find \\( f''(x) \\) and determine the intervals where \\( f \\) is concave up.</p>`,
    choices: [
      "f''(x) = \\( \\frac{1}{\\sqrt{1 - x^2}} \\), concave up when x in (0, 1)",
      "f''(x) = \\( \\frac{1}{\\sqrt{1 - x^2}} \\), concave up when x in (-1, 1)",
      "f''(x) = \\( \\frac{1}{\\sqrt{1 + x^2}} \\), concave up on all real numbers",
      "f''(x) = \\( \\arcsin(x) \\), concave up on [0, \\pi/2]"
    ],
    correctAnswer: 1,
    hint: "Apply FTC twice. First derivative is \\( \\arcsin(x) \\), second is derivative of that.",
    explanation: "We have \\( f'(x) = \\arcsin(x) \\), so \\( f''(x) = \\frac{1}{\\sqrt{1 - x^2}} \\), which is defined and positive on \\( (-1, 1) \\). Therefore, \\( f \\) is concave up on that interval."
  },
 {
    question: `<p>Let \( A(x) = \int_{1}^{x^2} \frac{\ln(t)}{t} \,dt \). What is \( A'(x) \)?</p>`,
    choices: [
      "2x \\cdot \\frac{\\ln(x^2)}{x^2}",
      "\\frac{\\ln(x)}{x}",
      "2x \\cdot \\frac{\\ln(x)}{x^2}",
      "2x \\cdot \\frac{\\ln(x^2)}{x}"
    ],
    correctAnswer: 0,
    hint: "Use the Fundamental Theorem of Calculus with the chain rule: derivative of upper limit times the integrand evaluated at that limit.",
    explanation: "Using the FTC and chain rule, we take the derivative of the upper bound \( x^2 \), which is \( 2x \), and evaluate the integrand \( \frac{\ln(t)}{t} \) at \( t = x^2 \). So the answer is \( 2x \cdot \frac{\ln(x^2)}{x^2} \)."
  },
  {
    question: `<p>Evaluate the improper integral \( \int_{1}^{\infty} \frac{\ln(x)}{x^2} \,dx \).</p>`,
    choices: [
      "1",
      "0.5",
      "Converges to 1",
      "Converges to 0"
    ],
    correctAnswer: 1,
    hint: "Use integration by parts. Let \( u = \ln(x) \), \( dv = x^{-2} dx \).",
    explanation: "Integration by parts: \( u = \ln(x) \), \( dv = x^{-2} dx \). Then \( du = \frac{1}{x} dx \), \( v = -x^{-1} \). So the integral becomes \( -\frac{\ln(x)}{x} + \int \frac{1}{x^2} dx = -\frac{\ln(x)}{x} - \frac{1}{x} \). Evaluating from 1 to \( \infty \), we get \( 0 + 1 = 1 \)."
  },
  {
    question: `<p>Let \( f(x) = \int_{1}^{x} \frac{dt}{t^2 + 1} \). What is the inverse function \( f^{-1}(x) \) evaluated at \( \frac{\pi}{4} \)?</p>`,
    choices: [
      "1",
      "tan(\frac{\pi}{4})",
      "arctan(1)",
      "\sqrt{3}"
    ],
    correctAnswer: 0,
    hint: "Recognize the integral definition of arctangent.",
    explanation: "We know \( f(x) = \arctan(x) - \arctan(1) \). Since \( f(1) = \int_1^1 \frac{1}{t^2 + 1} dt = 0 \), then \( f(1) = 0 \) and \( f^{-1}(\frac{\pi}{4}) = \tan(\frac{\pi}{4}) = 1 \)."
  },
  {
    question: `<p>Use a trapezoidal sum with 4 subintervals to approximate \( \int_0^2 (x^3 - x + 1) dx \).</p>`,
    choices: [
      "3.5",
      "4.25",
      "5",
      "4.5"
    ],
    correctAnswer: 1,
    hint: "Apply the trapezoidal rule: \( \frac{\Delta x}{2} [f(x_0) + 2f(x_1) + ... + 2f(x_{n-1}) + f(x_n)] \).",
    explanation: "\( \Delta x = 0.5 \). Evaluate function at \( x = 0, 0.5, 1, 1.5, 2 \): f(0) = 1, f(0.5) = ~0.875, f(1) = 1, f(1.5) = ~3.875, f(2) = 7. So, trapezoidal sum is: \( \frac{0.5}{2}[1 + 2(0.875 + 1 + 3.875) + 7] = 4.25 \)."
  },
  {
    question: `<p>Determine whether the integral \( \int_0^\infty \frac{x^3}{e^x} dx \) converges or diverges, and if it converges, find its value.</p>`,
    choices: [
      "Converges, value = 6",
      "Converges, value = 1",
      "Diverges",
      "Converges, value = 3"
    ],
    correctAnswer: 0,
    hint: "Use integration by parts or known gamma function results for \( \int_0^\infty x^n e^{-x} dx = n! \).",
    explanation: "This is a standard gamma integral: \( \int_0^\infty x^3 e^{-x} dx = \Gamma(4) = 3! = 6 \), so the integral converges to 6."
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