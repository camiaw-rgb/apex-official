const questions = [
{
  question: `<p>The table gives characteristics of a trigonometric function \\( f \\) for selected intervals of \\( \\theta \\). Which of the following could define \\( f(\\theta) \\)?</p><img src="https://i.ibb.co/4RkBBdtK/Screen-Shot-2025-06-23-at-9-12-00-PM.png" width="300">`,
  choices: [
    "\\( \\cos \\theta \\) only",
    "\\( \\sin \\theta \\) only",
    "\\( \\cos \\theta \\) or \\( \\sin \\theta \\)",
    "Neither \\( \\cos \\theta \\) nor \\( \\sin \\theta \\)"
  ],
  correctAnswer: 0,
  hint: "Check the sign of \\( \\cos \\theta \\) and \\( \\sin \\theta \\) in the given intervals.",
  explanation: "\\( \\cos \\theta \\) is negative in quadrant III (\\( \\pi &lt; \\theta &lt; \\frac{3\\pi}{2} \\)) and positive in quadrant IV (\\( \\frac{3\\pi}{2} &lt; \\theta &lt; 2\\pi \\))."
},
{
  question: `<p>The periodic function \\( y = g(x) \\) has a period of \\( 6 \\). It is known that \\( g(1) = g(7) = 0 \\), and that \\( g(5) = 3 \\) is a relative maximum of \\( g \\). Which of the following must also be true?</p>`,
  choices: [
    "The function \\( g \\) must be increasing on \\( 0 &lt; x &lt; 5 \\) and decreasing on \\( 5 &lt; x &lt; 7 \\).",
    "\\( g(x) \\geq 0 \\) for all values of \\( x \\).",
    "\\( g(18) \\neq g(4) \\).",
    "\\( g(3) = g(27) \\)."
  ],
  correctAnswer: 3,
  hint: "Use the fact that \\( g \\) is periodic with period 6.",
  explanation: "Because \\( g \\) has period 6, \\( g(27) = g(27 - 24) = g(3) \\), so \\( g(3) = g(27) \\)."
},
{
  question: `<p>The figure shows a circle in the \\( xy \\)-plane with center at the origin, an angle of measure \\( \\theta \\) in standard position, and the intersection point of the terminal ray. What is the value of \\( \\sin \\theta \\)?</p><img src="https://i.ibb.co/8gmxFx4y/Screen-Shot-2025-06-23-at-9-12-39-PM.png" width="300">`,
  choices: [
    "\\( -\\frac{3}{5} \\)",
    "\\( -\\frac{4}{5} \\)",
    "\\( -3 \\)",
    "\\( -4 \\)"
  ],
  correctAnswer: 1,
  hint: "Use the definition of sine on the unit circle: \\( \\sin \\theta = \\frac{y}{r} \\).",
  explanation: "Given point \\( (-3, -4) \\), \\( r = \\sqrt{3^2 + 4^2} = 5 \\). \\( \\sin \\theta = \\frac{-4}{5} \\)."
},
{
  question: `<p>In the \\( xy \\)-plane, the terminal ray of an angle in standard position intersects the unit circle at point \\( P \\). Which of the following is true about the cosine of the angle, as the angle measure increases from \\( 0 \\) to \\( \\pi \\)? *calculator required* </p>`,
  choices: [
    "The cosine of the angle decreases then increases, because the horizontal displacement of \\( P \\) from the \\( y \\)-axis decreases, then increases over the interval.",
    "The cosine of the angle decreases, because the horizontal displacement of \\( P \\) from the \\( y \\)-axis decreases over the entire interval.",
    "The cosine of the angle increases, then decreases, because the vertical displacement of \\( P \\) from the \\( x \\)-axis increases, then decreases over the interval.",
    "The cosine of the angle decreases, because the vertical displacement of \\( P \\) from the \\( x \\)-axis decreases over the entire interval."
  ],
  correctAnswer: 1,
  hint: "Cosine corresponds to the \\( x \\)-coordinate on the unit circle.",
  explanation: "As \\( \\theta \\) increases from \\( 0 \\) to \\( \\pi \\), the \\( x \\)-coordinate (cosine) decreases."
},
{
  question: `<p>In the \\( xy \\)-plane, the terminal ray of an angle of measure \\( \\theta \\) in standard position intersects the unit circle at point \\( P \\). If the \\( x \\)-coordinate of \\( P \\) is \\( 2 \\) times the \\( y \\)-coordinate of \\( P \\), and \\( 0 \\leq \\theta \\leq \\frac{\\pi}{2} \\), what is the value of \\( \\theta \\)?</p>`,
  choices: ["0.464", "0.524", "1.047", "1.107"],
  correctAnswer: 0,
  hint: "Use \\( \\tan \\theta = \\frac{y}{x} \\).",
  explanation: "Given \\( x = 2y \\), so \\( \\tan \\theta = \\frac{y}{2y} = \\frac{1}{2} \\). Thus, \\( \\theta = \\tan^{-1}(\\frac{1}{2}) \\approx 0.464 \\)."
},
{
  question: `<p>The figure shows an angle of measure \\( A \\) in standard position in the \\( xy \\)-plane. At point \\( P \\), the terminal ray of the angle intersects a circle centered at the origin. If angle \\( A \\) measures \\( \\frac{2\\pi}{3} \\) radians, what is the \\( x \\)-coordinate of \\( P \\)?</p><img src="https://i.ibb.co/MxHJjy38/Screen-Shot-2025-06-23-at-9-13-07-PM.png" width="300">`,
  choices: [
    "\\( -\\frac{3\\sqrt{3}}{2} \\)",
    "\\( -\\frac{\\sqrt{3}}{2} \\)",
    "\\( -\\frac{3}{2} \\)",
    "\\( -\\frac{1}{2} \\)"
  ],
  correctAnswer: 2,
  hint: "Use \\( x = r \\cos A \\), where \\( A = \\frac{2\\pi}{3} \\).",
  explanation: "Here, \\( \\cos(\\frac{2\\pi}{3}) = -\\frac{1}{2} \\), and radius \\( r = 3 \\), so \\( x = 3 \\cdot (-\\frac{1}{2}) = -\\frac{3}{2} \\)."
},
{
  question: `<p>The figure shows the terminal ray of an angle in standard position intersecting the unit circle at point \\( P \\) in the \\( xy \\)-plane. Segment \\( PQ \\) is perpendicular to the \\( x \\)-axis. A triangle is formed by the points at the origin, \\( P \\), and \\( Q \\). The function \\( A \\) gives the area of the triangle, \\( A(\\theta) \\), based on the measure of the angle \\( \\theta \\), in radians. What is the value of \\( A(\\frac{\\pi}{3}) \\)? (Note: The area of a triangle with base \\( b \\) and height \\( h \\) is \\( A = \\frac{1}{2} b h \\).)</p><img src="https://i.ibb.co/qLWKHCJW/Screen-Shot-2025-06-23-at-9-13-37-PM.png" width="300">`,
  choices: [
    "\\( \\frac{\\sqrt{3}}{8} \\)",
    "\\( \\frac{\\sqrt{3}}{4} \\)",
    "\\( \\frac{1}{2} \\)",
    "\\( \\frac{\\sqrt{3}}{2} \\)"
  ],
  correctAnswer: 0,
  hint: "Use the coordinates of \\( P \\) on the unit circle at \\( \\theta = \\frac{\\pi}{3} \\).",
  explanation: "At \\( \\theta = \\frac{\\pi}{3} \\), \\( \\cos \\theta = \\frac{1}{2} \\), \\( \\sin \\theta = \\frac{\\sqrt{3}}{2} \\). So area \\( = \\frac{1}{2}(\\frac{1}{2})(\\frac{\\sqrt{3}}{2}) = \\frac{\\sqrt{3}}{8} \\)."
},
{
  question: `<p>The functions \\( f \\) and \\( g \\) are given by \\( f(\\theta) = \\sin \\theta \\) and \\( g(\\theta) = \\sin \\left( \\theta + \\frac{\\pi}{2} \\right) \\). On the interval \\( 0 \\leq \\theta \\leq 2\\pi \\), how many solutions exist to \\( f(\\theta) = g(\\theta) \\)?</p>`,
  choices: ["Zero", "One", "Two", "Infinitely many"],
  correctAnswer: 2,
  hint: "Set the two functions equal and solve for \\( \\theta \\).",
  explanation: "Using identity \\( \\sin \\left( \\theta + \\frac{\\pi}{2} \\right) = \\cos \\theta \\). Then \\( \\sin \\theta = \\cos \\theta \\). Solving gives \\( \\theta = \\frac{\\pi}{4}, \\frac{5\\pi}{4} \\), so two solutions."
},
{
  question: `<p>The function \\( f \\) is given by \\( f(\\theta) = \\cos \\theta \\). If all of the other necessary conditions are met, which of the following could be modeled by \\( f \\)?</p>`,
  choices: [
    "A scenario where the period is \\( \\frac{1}{2\\pi} \\) and the initial value for \\( \\theta = 0 \\) is 0",
    "A scenario where the frequency is \\( \\frac{1}{2\\pi} \\) and the initial value for \\( \\theta = 0 \\) is 0",
    "A scenario where the period is \\( \\frac{1}{2\\pi} \\) and the initial value for \\( \\theta = 0 \\) is 1",
    "A scenario where the frequency is \\( \\frac{1}{2\\pi} \\) and the initial value for \\( \\theta = 0 \\) is 1"
  ],
  correctAnswer: 3,
  hint: "Remember \\( \\cos(0) = 1 \\).",
  explanation: "Since \\( \\cos(0) = 1 \\), the correct choice must have initial value 1 and frequency \\( \\frac{1}{2\\pi} \\)."
},
{
  question: `<p>The functions \\( f \\) and \\( g \\) are given by \\( f(\\theta) = 2 \\cos \\theta \\) and \\( g(\\theta) = 2 \\cos(b \\theta) \\), where \\( b \\) is a constant. If the period of \\( g \\) is half the period of \\( f \\), then solving which of the following equations will give the correct value of \\( b \\)?</p>`,
  choices: [
    "\\( \\frac{2\\pi}{b} = \\frac{1}{2} \\)",
    "\\( \\frac{2\\pi}{b} = \\frac{1}{2}(2\\pi) \\)",
    "\\( \\frac{2\\pi}{b} = 2\\pi \\)",
    "\\( \\frac{2\\pi}{b} = 2(2\\pi) \\)"
  ],
  correctAnswer: 1,
  hint: "Period \\( = \\frac{2\\pi}{b} \\).",
  explanation: "Since \\( g \\)'s period is half of \\( f \\)'s, set \\( \\frac{2\\pi}{b} = \\frac{1}{2}(2\\pi) \\), so \\( b = 2 \\)."
},
{
  question: `<p>The function \\( h \\) is defined by \\( h(\\theta) = a \\cos(b \\theta) \\) for constants \\( a \\) and \\( b \\). If \\( h \\) has a period of \\( \\pi \\) and an amplitude of \\( 4 \\), what are the values of \\( a \\) and \\( b \\)?</p>`,
  choices: [
    "\\( a = 2 \\) and \\( b = \\frac{1}{2} \\)",
    "\\( a = 2 \\) and \\( b = 2 \\)",
    "\\( a = 4 \\) and \\( b = \\frac{1}{2} \\)",
    "\\( a = 4 \\) and \\( b = 2 \\)"
  ],
  correctAnswer: 3,
  hint: "Remember: period \\( = \\frac{2\\pi}{b} \\), amplitude \\( = |a| \\).",
  explanation: "Given amplitude \\( 4 \\), so \\( a = 4 \\). Period \\( \\pi = \\frac{2\\pi}{b} \\), solving gives \\( b = 2 \\)."
},
{
  question: `<p>The depth of water in a bay periodically increases and decreases with a period of \\( 12 \\) hours. The depth of water, in feet, at a point in the bay can be modeled by a sinusoidal function \\( f \\) of time \\( t \\), measured in hours starting at \\( t = 0 \\). The depth of water at the point is \\( 10 \\) feet at time \\( t = 3 \\) hours and \\( 2 \\) feet at time \\( t = 9 \\) hours. If these time-depth pairs represent a maximum value and the first minimum value after the maximum, respectively, which of the following could define \\( f(t) \\)?</p>`,
  choices: [
    "\\( 4 \\cos \\left( \\frac{\\pi}{6} (t - 3) \\right) + 6 \\)",
    "\\( 4 \\cos \\left( \\frac{\\pi}{6} (t + 3) \\right) + 6 \\)",
    "\\( 4 \\sin \\left( \\frac{\\pi}{6} (t - 3) \\right) + 6 \\)",
    "\\( 4 \\sin \\left( \\frac{\\pi}{6} (t + 3) \\right) + 6 \\)"
  ],
  correctAnswer: 0,
  hint: "Match phase shift and amplitude with the maximum at \\( t = 3 \\).",
  explanation: "Amplitude \\( = 4 \\), midline \\( = 6 \\). Since max is at \\( t = 3 \\), phase shift is \\( t - 3 \\), so answer is choice A."
},
{
  question: `<p>The table gives six ordered pairs. A sinusoidal regression \\( y = a \\sin(bx + c) + d \\) is used to model these data with a function \\( f \\). To the nearest tenth, what is the value of \\( f(6) \\) predicted by the sinusoidal function model using all of these data? *calculator required* </p><img src="https://i.ibb.co/YBQJLryD/Screen-Shot-2025-06-23-at-9-14-04-PM.png" width="100">`,
  choices: [
    "\\( -3.9 \\)",
    "\\( -4.0 \\)",
    "\\( -4.1 \\)",
    "\\( -5.2 \\)"
  ],
  correctAnswer: 0,
  hint: "Estimate \\( f(6) \\) from the modeled pattern of the data.",
  explanation: "Based on sinusoidal regression fit to the data, \\( f(6) \\approx -3.9 \\)."
},
{
  question: `<p>The periodic function \\( f \\) has a period of \\( 4 \\). The function is increasing on the input-value interval \\( [0, 4] \\). Which of the following is true?</p>`,
  choices: [
    "\\( f(9) &lt; f(15) \\), because \\( f(9) = f(1), f(3) = f(15), \\) and \\( f(1) &lt; f(3) \\).",
    "\\( f(9) &gt; f(15) \\), because the values are on two different increasing intervals.",
    "\\( f(9) &lt; f(17) \\), because \\( 17 - 9 \\) is a multiple of \\( 4 \\).",
    "\\( f(9) &gt; f(17) \\), because \\( 17 - 9 \\) is a multiple of \\( 4 \\)."
  ],
  correctAnswer: 0,
  hint: "Use periodicity and the interval where \\( f \\) is increasing.",
  explanation: "Since \\( f \\) is increasing on \\( [0,4] \\), and period is 4, \\( f(9) = f(1), f(15) = f(3) \\), and \\( f(1) &lt; f(3) \\)."
},
{
  question: `<p>In the \\( xy \\)-plane, two angles in standard position have measures of \\( \\alpha \\) and \\( \\beta \\). If \\( \\frac{\\pi}{2} &lt; \\alpha &lt; \\beta &lt; \\pi \\), which of the following is true about \\( \\tan \\alpha \\) and \\( \\tan \\beta \\)?</p>`,
  choices: [
    "\\( \\tan \\alpha &gt; \\tan \\beta \\)",
    "\\( \\tan \\alpha &lt; \\tan \\beta \\)",
    "\\( \\tan \\alpha &gt; 0 \\) and \\( \\tan \\beta &gt; 0 \\)",
    "\\( \\tan \\alpha &lt; -1 \\) and \\( \\tan \\beta &lt; -1 \\)"
  ],
  correctAnswer: 1,
  hint: "Think about how tangent behaves in quadrant II.",
  explanation: "In \\( (\\frac{\\pi}{2}, \\pi) \\), tangent increases, so \\( \\tan \\alpha &lt; \\tan \\beta \\)."
},
{
  question: `<p>The functions \\( f \\) and \\( g \\) are given by \\( f(\\theta) = \\cos \\theta \\) and \\( g(\\theta) = \\sin \\theta \\). On which of the following intervals are both \\( f \\) and \\( g \\) increasing?</p>`,
  choices: [
    "\\( 0 &lt; \\theta &lt; \\frac{\\pi}{2} \\)",
    "\\( \\frac{\\pi}{2} &lt; \\theta &lt; \\pi \\)",
    "\\( \\pi &lt; \\theta &lt; \\frac{3\\pi}{2} \\)",
    "\\( \\frac{3\\pi}{2} &lt; \\theta &lt; 2\\pi \\)"
  ],
  correctAnswer: 3,
  hint: "Check the signs of derivatives of \\( \\sin \\theta \\) and \\( \\cos \\theta \\).",
  explanation: "In \\( (\\frac{3\\pi}{2}, 2\\pi) \\), both \\( \\cos \\theta \\) and \\( \\sin \\theta \\) are increasing."
},
{
  question: `<p>A data set of coordinate pairs is modeled by the function \\( f(\\theta) = \\sin \\theta \\). If the model \\( f \\) is consistent with the data set, which of the following should describe the dependent variable values on the interval \\( \\pi &lt; \\theta &lt; \\frac{3\\pi}{2} \\)?</p>`,
  choices: [
    "The values should be decreasing at a decreasing rate on the interval.",
    "The values should be decreasing at an increasing rate on the interval.",
    "The values should be increasing at a decreasing rate on the interval.",
    "The values should be increasing at an increasing rate on the interval."
  ],
  correctAnswer: 1,
  hint: "Think about the concavity of \\( \\sin \\theta \\) in this interval.",
  explanation: "In \\( (\\pi, \\frac{3\\pi}{2}) \\), \\( \\sin \\theta \\) is decreasing and concave down — so decreasing at an increasing rate."
},
{
  question: `<p>The graph of the function \\( h \\) is given. Which of the following could define \\( h(x) \\)?</p><img src="https://i.ibb.co/7dT7FSjg/Screen-Shot-2025-06-23-at-9-14-42-PM.png" width="300">`,
  choices: [
    "\\( 2 \\sin (x - 0.5) + 1 \\)",
    "\\( 2 \\sin (x + 0.5) + 1 \\)",
    "\\( 2 \\sin (\\pi (x - 0.5)) + 1 \\)",
    "\\( 2 \\sin (\\pi (x + 0.5)) + 1 \\)"
  ],
  correctAnswer: 2,
  hint: "Look at the period and phase shift.",
  explanation: "Since period \\( = 2 \\), frequency \\( = \\pi \\). The graph is shifted right by \\( 0.5 \\), so \\( 2 \\sin(\\pi (x - 0.5)) + 1 \\)."
},
{
  question: `<p>A pendulum swings back and forth, toward and away from a point on a wall. The motion of the pendulum is periodic. The distance, in inches, from the point on the wall at time \\( t \\) seconds is modeled by \\( f(t) = 15 \\sin (\\pi t) + 18 \\). What is the least interval of time between the moments when the pendulum is farthest from the point on the wall?</p>`,
  choices: [
    "The least interval of time is the period of the function, which is \\( 1 \\) second, because the coefficient of \\( t \\) is \\( \\pi \\) and the period is \\( \\pi \\) divided by this coefficient.",
    "The least interval of time is the period of the function, which is \\( 2 \\) seconds, because the coefficient of \\( t \\) is \\( \\pi \\) and the period is \\( 2\\pi \\) divided by this coefficient.",
    "The least interval of time is the period of the function, which is \\( \\pi \\) seconds, because the coefficient of \\( t \\) is \\( \\pi \\) and the period is that coefficient.",
    "The least interval of time is the period of the function, which is \\( 2\\pi \\) seconds, because the coefficient of \\( t \\) is \\( \\pi \\) and the period is \\( 2 \\) times that coefficient."
  ],
  correctAnswer: 1,
  hint: "Use the formula period \\( = \\frac{2\\pi}{b} \\).",
  explanation: "Since \\( b = \\pi \\), period \\( = \\frac{2\\pi}{\\pi} = 2 \\) seconds."
},
  {
    question: `<p>In a right triangle, one angle measures \\( 35^\\circ \\) and the side adjacent to this angle is \\( 12 \\) units long. What is the length of the hypotenuse? Round to the nearest tenth.</p>`,
    choices: ["14.7", "20.9", "14.2", "19.5"],
    correctAnswer: 2,
    hint: "Use \\( \\cos(35^\\circ) = \\frac{\\text{adjacent}}{\\text{hypotenuse}} \\).",
    explanation: "\\( \\cos(35^\\circ) = \\frac{12}{h} \\).<br> \\( h = \\frac{12}{\\cos(35^\\circ)} \\approx \\frac{12}{0.8192} \\approx 14.2 \\)."
  },
  {
    question: `<p>The function \\( f(t) = 5 \\sin\\left( \\frac{\\pi}{4} t - \\frac{\\pi}{6} \\right) + 2 \\) models the height of a wheel above the ground in meters at time \\( t \\) seconds. What is the period of the function?</p>`,
    choices: ["8", "4", "2", "6"],
    correctAnswer: 1,
    hint: "Period is \\( \\frac{2\\pi}{\\frac{\\pi}{4}} \\).",
    explanation: "Period = \\( \\frac{2\\pi}{\\frac{\\pi}{4}} = \\frac{2\\pi \\cdot 4}{\\pi} = 8 \\)."
  },
  {
    question: `<p>Solve for \\( x \\) in \\( \\sin(x) = -0.6 \\), where \\( x \\in [0, 2\\pi] \\). Give answers rounded to the nearest hundredth. Calculator required</p>`,
    choices: ["3.77, 5.08", "2.34, 5.08", "3.77, 4.89", "2.34, 4.89"],
    correctAnswer: 0,
    hint: "Use inverse sine and quadrant knowledge.",
    explanation: "\\( \\sin^{-1}(-0.6) \\approx -0.6435 \\).<br> Since \\( \\sin(x) < 0 \\), \\( x \\in (\\pi, 2\\pi) \\).<br> \\( x_1 = \\pi - (-0.6435) = 3.77 \\), \\( x_2 = 2\\pi + (-0.6435) = 5.08 \\)."
  },
  {
    question: `<p>What is the amplitude of \\( y = -3 \\cos(2x + \\pi) + 4 \\)?</p>`,
    choices: ["2", "4", "3", "5"],
    correctAnswer: 2,
    hint: "Amplitude is \\( |A| \\), the coefficient of cosine.",
    explanation: "Amplitude = \\( |-3| = 3 \\)."
  },
  {
    question: `<p>A polar curve is given by \\( r = 2 + 3 \\sin(\\theta) \\). What is the maximum value of \\( r \\)?</p>`,
    choices: ["3", "4", "5", "6"],
    correctAnswer: 3,
    hint: "Max when \\( \\sin(\\theta) = 1 \\).",
    explanation: "Max \\( r = 2 + 3(1) = 5 \\)."
  },
  {
    question: `<p>The point \\( (r, \\theta) = (4, \\frac{\\pi}{3}) \\) is plotted in polar coordinates. What are its rectangular coordinates \\( (x, y) \\)? Round to the nearest tenth.</p>`,
    choices: ["(2.0, 3.5)", "(3.5, 2.0)", "(1.0, 4.0)", "(2.0, 4.0)"],
    correctAnswer: 1,
    hint: "Use \\( x = r \\cos(\\theta), y = r \\sin(\\theta) \\).",
    explanation: "\\( x = 4 \\cos\\left( \\frac{\\pi}{3} \\right) = 4(0.5) = 2.0 \\).<br> \\( y = 4 \\sin\\left( \\frac{\\pi}{3} \\right) = 4(\\frac{\\sqrt{3}}{2}) \\approx 3.5 \\)."
  },
  {
    question: `<p>Solve for \\( \\theta \\in [0, 2\\pi] \\): \\( 2 \\sin(\\theta) - \\sqrt{2} = 0 \\). Calculator required</p>`,
    choices: ["\\( \\frac{\\pi}{3}, \\frac{2\\pi}{3} \\)", "\\( \\frac{\\pi}{4}, \\frac{3\\pi}{4} \\)", "\\( \\frac{5\\pi}{4}, \\frac{7\\pi}{4} \\)", "\\( \\frac{\\pi}{6}, \\frac{5\\pi}{6} \\)"],
    correctAnswer: 1,
    hint: "Solve for \\( \\sin(\\theta) \\) first.",
    explanation: "\\( 2 \\sin(\\theta) = \\sqrt{2} \\Rightarrow \\sin(\\theta) = \\frac{\\sqrt{2}}{2} = \\sin\\left( \\frac{\\pi}{4} \\right) \\).<br> Solutions in Quadrant I and II: \\( \\theta = \\frac{\\pi}{4}, \\frac{3\\pi}{4} \\)."
  },
  {
    question: `<p>The minute hand of a clock is \\( 10 \\) cm long. How far does its tip travel in \\( 20 \\) minutes?</p>`,
    choices: ["10.5 cm", "20.9 cm", "21.8 cm", "25.1 cm"],
    correctAnswer: 2,
    hint: "Find angle in radians, then arc length \\( s = r \\theta \\).",
    explanation: "\\( 20 \\) minutes = \\( \\frac{1}{3} \\) revolution = \\( \\frac{2\\pi}{3} \\) radians.<br> \\( s = 10 \\cdot \\frac{2\\pi}{3} \\approx 21.8 \\) cm."
  },
  {
    question: `<p>Solve \\( \\tan(\\theta) = -\\sqrt{3} \\), \\( \\theta \\in [0, 2\\pi] \\).</p>`,
    choices: [
      "\\( \\frac{5\\pi}{6}, \\frac{11\\pi}{6} \\)",
      "\\( \\frac{2\\pi}{3}, \\frac{5\\pi}{3} \\)",
      "\\( \\frac{5\\pi}{3}, \\frac{2\\pi}{3} \\)",
      "\\( \\frac{7\\pi}{6}, \\frac{11\\pi}{6} \\)"
    ],
    correctAnswer: 3,
    hint: "Think about where \\( \\tan(\\theta) < 0 \\).",
    explanation: "\\( \\tan(\\theta) = -\\sqrt{3} \\Rightarrow \\theta = \\frac{\\pi}{3} \\), in Quadrants II and IV:<br> \\( \\frac{7\\pi}{6}, \\frac{11\\pi}{6} \\)."
  },
  {
    question: `<p>The function \\( r(\\theta) = 5 - 2 \\cos(\\theta) \\) is graphed in polar coordinates. What is the minimum value of \\( r \\)?</p>`,
    choices: ["2", "3", "5", "7"],
    correctAnswer: 0,
    hint: "Min occurs when \\( \\cos(\\theta) = 1 \\).",
    explanation: "Min \\( r = 5 - 2(1) = 3 \\)."
  },
  {
    question: `<p>Convert \\( (r, \\theta) = (6, \\frac{5\\pi}{6}) \\) to rectangular coordinates.</p>`,
    choices: ["(3.0, 5.2)", "(-5.2, 3.0)", "(-3.0, 5.2)", "(-5.2, -3.0)"],
    correctAnswer: 1,
    hint: "Use \\( x = r \\cos(\\theta), y = r \\sin(\\theta) \\).",
    explanation: "\\( \\cos(\\frac{5\\pi}{6}) = -\\frac{\\sqrt{3}}{2} \\approx -0.866 \\), \\( \\sin(\\frac{5\\pi}{6}) = 0.5 \\).<br> \\( x = 6(-0.866) = -5.2 \\), \\( y = 6(0.5) = 3.0 \\)."
  },
  {
    question: `<p>A sinusoidal model is \\( f(t) = A \\sin(\\omega t) + C \\). If the amplitude doubles and the period is halved, what happens to \\( A \\) and \\( \\omega \\)?</p>`,
    choices: [
      "\\( A \\to 2A, \\omega \\to 2\\omega \\)",
      "\\( A \\to \\frac{A}{2}, \\omega \\to \\frac{\\omega}{2} \\)",
      "\\( A \\to 2A, \\omega \\to \\frac{\\omega}{2} \\)",
      "\\( A \\to A, \\omega \\to 2\\omega \\)"
    ],
    correctAnswer: 0,
    hint: "Period \\( T = \\frac{2\\pi}{\\omega} \\).",
    explanation: "If period is halved, \\( \\omega \\) doubles. If amplitude doubles, \\( A \\to 2A \\)."
  },
  {
    question: `<p>Solve \\( \\cos(2x) = 0.5 \\), \\( x \\in [0, 2\\pi] \\). Calculator required</p>`,
    choices: [
      "\\( \\frac{\\pi}{6}, \\frac{5\\pi}{6}, \\frac{7\\pi}{6}, \\frac{11\\pi}{6} \\)",
      "\\( \\frac{\\pi}{4}, \\frac{3\\pi}{4}, \\frac{5\\pi}{4}, \\frac{7\\pi}{4} \\)",
      "\\( \\frac{\\pi}{3}, \\frac{2\\pi}{3}, \\frac{4\\pi}{3}, \\frac{5\\pi}{3} \\)",
      "\\( \\frac{\\pi}{6}, \\frac{5\\pi}{6}, \\frac{4\\pi}{3}, \\frac{5\\pi}{3} \\)"
    ],
    correctAnswer: 0,
    hint: "Solve for \\( 2x \\) first.",
    explanation: "\\( \\cos(2x) = 0.5 \\Rightarrow 2x = \\frac{\\pi}{3}, \\frac{5\\pi}{3}, \\frac{7\\pi}{3}, \\frac{11\\pi}{3} \\).<br> Divide by 2: \\( x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}, \\frac{7\\pi}{6}, \\frac{11\\pi}{6} \\)."
  },
  {
    question: `<p>Describe how \\( \\theta \\) changes as \\( r \\) increases along the polar curve \\( r = 4 \\theta \\).</p>`,
    choices: [
      "Linearly increases.",
      "Quadratically increases.",
      "Decreases exponentially.",
      "Stays constant."
    ],
    correctAnswer: 0,
    hint: "Solve for \\( \\theta \\) in terms of \\( r \\).",
    explanation: "Since \\( r = 4 \\theta \\), \\( \\theta = \\frac{r}{4} \\), so \\( \\theta \\) increases linearly as \\( r \\) increases."
  },
  {
    question: `<p>The radius of a Ferris wheel is \\( 25 \\) meters, and it rotates at a constant rate completing one revolution every \\( 40 \\) seconds. What is the angular speed in radians per second?</p>`,
    choices: ["\\( \\frac{\\pi}{10} \\)", "\\( \\frac{\\pi}{20} \\)", "\\( \\frac{\\pi}{5} \\)", "\\( \\frac{3\\pi}{20} \\)"],
    correctAnswer: 0,
    hint: "Angular speed \\( \\omega = \\frac{2\\pi}{T} \\).",
    explanation: "Period \\( T = 40 \\) s.<br> \\( \\omega = \\frac{2\\pi}{40} = \\frac{\\pi}{20} \\) radians/sec."
  },
  {
    question: `<p>The function \\( f(\\theta) = 3 + 2 \\sin(2\\theta) \\) models a polar graph. What is the range of \\( r \\)?</p>`,
    choices: ["\\( [1, 5] \\)", "\\( [2, 4] \\)", "\\( [0, 6] \\)", "\\( [1, 4] \\)"],
    correctAnswer: 0,
    hint: "Max/min values of sine control \\( r \\).",
    explanation: "Since \\( \\sin(2\\theta) \\in [-1,1] \\),<br> \\( r = 3 + 2(-1) = 1 \\), \\( r = 3 + 2(1) = 5 \\).<br> So \\( [1, 5] \\)."
  },
  {
    question: `<p>Convert \\( \\tan^{-1}(2) \\) to degrees. Round to the nearest degree. Calculator required</p>`,
    choices: ["27°", "63°", "45°", "71°"],
    correctAnswer: 1,
    hint: "Use calculator in degree mode.",
    explanation: "\\( \\tan^{-1}(2) \\approx 63.4° \\Rightarrow 63° \\)."
  },
  {
    question: `<p>Find the period of \\( f(x) = 7 \\cos(3x - \\pi) \\).</p>`,
    choices: ["\\( \\frac{2\\pi}{3} \\)", "\\( \\frac{\\pi}{3} \\)", "\\( 2\\pi \\)", "\\( \\frac{\\pi}{2} \\)"],
    correctAnswer: 0,
    hint: "Period = \\( \\frac{2\\pi}{B} \\), where \\( B = 3 \\).",
    explanation: "Period = \\( \\frac{2\\pi}{3} \\)."
  },
  {
    question: `<p>A sinusoidal function modeling a tide has a maximum of \\( 12 \\) ft and a minimum of \\( 4 \\) ft. What is the amplitude?</p>`,
    choices: ["4 ft", "6 ft", "8 ft", "10 ft"],
    correctAnswer: 1,
    hint: "Amplitude = half the distance between max and min.",
    explanation: "Amplitude = \\( \\frac{12 - 4}{2} = 4 \\) ft."
  },
  {
    question: `<p>Solve for \\( \\theta \\in [0, 2\\pi] \\): \\( \\sec(\\theta) = -2 \\). Calculator required</p>`,
    choices: [
      "\\( \\frac{2\\pi}{3}, \\frac{4\\pi}{3} \\)",
      "\\( \\frac{5\\pi}{6}, \\frac{7\\pi}{6} \\)",
      "\\( \\frac{3\\pi}{4}, \\frac{5\\pi}{4} \\)",
      "\\( \\frac{2\\pi}{3}, \\frac{4\\pi}{3} \\)"
    ],
    correctAnswer: 0,
    hint: "Solve \\( \\cos(\\theta) = -\\frac{1}{2} \\).",
    explanation: "\\( \\sec(\\theta) = -2 \\Rightarrow \\cos(\\theta) = -\\frac{1}{2} \\).<br> Solutions in Quadrants II and III: \\( \\frac{2\\pi}{3}, \\frac{4\\pi}{3} \\)."
  },
  {
    question: `<p>The graph of \\( r(\\theta) = 2 \\cos(\\theta) \\) is a:</p>`,
    choices: ["cardioid", "circle", "lemniscate", "spiral"],
    correctAnswer: 1,
    hint: "Compare to standard polar forms.",
    explanation: "A graph of \\( r = a \\cos(\\theta) \\) is a circle offset horizontally."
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