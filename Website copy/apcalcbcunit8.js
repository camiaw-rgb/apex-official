const questions = [

{
  question: `<p>The base of a solid is the region in the first quadrant bounded by the graph of \\( y = \\sin x \\) and the x-axis for \\( 0 \\leq x \\leq \\pi \\). For the solid, each cross section perpendicular to the x-axis is an equilateral triangle. What is the volume of the solid? *calculator required* </p>`,
  choices: [
    "0.680",
    "0.866",
    "1.571",
    "2.000"
  ],
  correctAnswer: 0,
  hint: "Use the volume formula for equilateral triangle cross sections: \\( V = \\int \\frac{\\sqrt{3}}{4}(\\text{side})^2 dx \\).",
  explanation: "Each cross section perpendicular to the x-axis is an equilateral triangle with side length equal to \\( \\sin x \\). The area of an equilateral triangle is \\( A = \\frac{\\sqrt{3}}{4}s^2 \\). So the volume is: \\[ V = \\int_0^\\pi \\frac{\\sqrt{3}}{4}(\\sin x)^2 dx. \\] Using trigonometric identities and integrating gives approximately 0.680."
},
{
  question: `<p>What is the volume of the solid generated when the region in the first quadrant bounded by the graph of \\( y = 4\\sqrt{4 - x^2} \\) and the x- and y-axes is revolved about the y-axis? *calculator required* </p>`,
  choices: [
    "24.609",
    "67.021",
    "268.083",
    "496.100"
  ],
  correctAnswer: 1,
  hint: "This is a volume of revolution using the shell method.",
  explanation: "We use the shell method with \\( x \\in [0, 2] \\), since the curve is part of a circle and ends at \\( x = 2 \\). The height is \\( y = 4\\sqrt{4 - x^2} \\), and the radius is \\( x \\). Shell volume: \\[ V = 2\\pi \\int_0^2 x(4\\sqrt{4 - x^2}) dx. \\] Solving the integral gives approximately 67.021."
},
{
  question: `<p>Let \\( R \\) be the region in the first quadrant bounded by the graph of \\( y = 2\\cos\\left(\\frac{x}{3}\\right) \\), the line \\( y = \\frac{x}{4} \\), and the y-axis. What is the volume of the solid generated when \\( R \\) is revolved about the line \\( y = 4 \\)? *calculator required* </p>`,
  choices: [
    "12.535",
    "18.438",
    "23.636",
    "74.255"
  ],
  correctAnswer: 3,
  hint: "Use the washer method; subtract inner radius from outer radius squared.",
  explanation: "This is a washer method about a horizontal line \\( y = 4 \\). The outer radius is \\( 4 - \\frac{x}{4} \\), the inner radius is \\( 4 - 2\\cos\\left(\\frac{x}{3}\\right) \\). Set up: \\[ V = \\pi \\int_0^a \\left[(4 - \\frac{x}{4})^2 - (4 - 2\\cos(\\frac{x}{3}))^2\\right] dx. \\] Solving numerically gives approximately 74.255."
},
{
  question: `<p>Let \\( R \\) be the region in the first quadrant, bounded by the graph of \\( y = 2\\sec x \\), the line \\( x = \\frac{\\pi}{4} \\), and the x- and y-axes. \\( R \\) is the base of a solid whose cross sections perpendicular to the x-axis are semicircles. What is the volume of the solid?</p>`,
  choices: [
    "\\( \\frac{\\pi}{2} \\)",
    "\\( \\pi \\)",
    "\\( 2\\pi \\)",
    "\\( 4\\pi \\)"
  ],
  correctAnswer: 0,
  hint: "Area of a semicircle is \\( \\frac{\\pi}{8} \\cdot (\text{diameter})^2 \\). Use this inside the integral.",
  explanation: "The diameter of each semicircle is \\( 2\\sec x \\), so the radius is \\( \\sec x \\). The cross-sectional area is \\( A = \\frac{\\pi}{8}(2\\sec x)^2 = \\frac{\\pi}{2}\\sec^2 x \\). Volume: \\[ V = \\int_0^{\\pi/4} \\frac{\\pi}{2} \\sec^2 x dx = \\frac{\\pi}{2} [\\tan x]_0^{\\pi/4} = \\frac{\\pi}{2} \\cdot 1 = \\frac{\\pi}{2}. \\]"
},
{
  question: `<p>Let \\( R \\) be the region bounded by the graphs of \\( y = \\frac{1}{2}x^2 + 2 \\) and \\( y = 2 + 6x - x^2 \\), as shown in the figure above. What is the perimeter of region \\( R \\)? *calculator required* </p><img src="https://i.ibb.co/qX0PZQb/Screen-Shot-2025-06-11-at-3-41-08-AM.png" width="300"/>`,
  choices: [
    "15.427",
    "16.536",
    "20.520",
    "54.140"
  ],
  correctAnswer: 2,
  hint: "To find the perimeter, find the arc length of both curves over their shared interval, then add them together.",
  explanation: "First, determine the bounds of integration by setting \\( \\frac{1}{2}x^2 + 2 = 2 + 6x - x^2 \\), which simplifies to \\( \\frac{3}{2}x^2 - 6x = 0 \\) → \\( x = 0 \\) and \\( x = 4 \\). To find perimeter, calculate the arc length of each curve from \\( x = 0 \\) to \\( x = 4 \\). Use arc length formula: \\( L = \\int_a^b \\sqrt{1 + (f'(x))^2} dx \\) for both functions:  - For \\( y = \\frac{1}{2}x^2 + 2 \\), derivative is \\( x \\).  - For \\( y = 2 + 6x - x^2 \\), derivative is \\( 6 - 2x \\). Arc length becomes:  \\[ L_1 = \\int_0^4 \\sqrt{1 + x^2} dx, \\quad L_2 = \\int_0^4 \\sqrt{1 + (6 - 2x)^2} dx. \\]. Using numerical methods (e.g., trapezoidal or calculator-based integration), this yields approximately 20.520."
},
{
  question: `<p>The base of a solid is the region in the first quadrant bounded by the <i>x</i>- and <i>y</i>-axes and the graph of \\( y = \\frac{3 - x}{x + 1} \\). For the solid, each cross section perpendicular to the <i>x</i>-axis is a rectangle whose height is twice its width in the <i>xy</i>-plane. What is the volume of the solid?</p>`,
  choices: [
    "1.955",
    "3.910",
    "5.090",
    "7.819"
  ],
  correctAnswer: 3,
  hint: "Volume of a solid with known cross-sections is an integral of the area of the shape. Use the base width (from y-value), and apply the given height-width relationship.",
  explanation: `Each cross section is a rectangle with width equal to \\( y = \\frac{3 - x}{x + 1} \\), and height equal to twice the width, so the area of each rectangle is:
  \\[
  A(x) = \\text{width} \\times \\text{height} = y \\times 2y = 2y^2 = 2\\left(\\frac{3 - x}{x + 1}\\right)^2.
  \\]
  To find the volume, integrate this from \\( x = 0 \\) to where the function intersects the x-axis:
  Set \\( \\frac{3 - x}{x + 1} = 0 \\Rightarrow x = 3 \\).  
  So, volume =  
  \\[
  V = \\int_0^3 2\\left(\\frac{3 - x}{x + 1}\\right)^2 dx.
  \\]
  Evaluating this integral gives approximately 7.819.
  `
},
    {
  question: `<p>The base of a solid is the region in the first quadrant bounded by the graph of \\( y = \\cos x \\) and the <i>x</i>- and <i>y</i>-axes for \\( 0 \\leq x \\leq \\frac{\\pi}{2} \\). For the solid, each cross section perpendicular to the <i>x</i>-axis is an equilateral triangle. What is the volume of the solid?</p>`,
  choices: [
    "0.340",
    "0.433",
    "0.785",
    "1.000"
  ],
  correctAnswer: 0,
  hint: "Use the formula for the area of an equilateral triangle in terms of side length and integrate along the x-axis.",
  explanation: `The cross-sectional area of an equilateral triangle with side length \\( s \\) is \\( A = \\frac{\\sqrt{3}}{4}s^2 \\).  
Here, the base of the triangle at each x is \\( s = \\cos x \\), so the area of each cross section is  
\\[
A(x) = \\frac{\\sqrt{3}}{4}(\\cos x)^2.
\\]  
To find the volume, integrate this from \\( x = 0 \\) to \\( \\frac{\\pi}{2} \\):
\\[
V = \\int_0^{\\frac{\\pi}{2}} \\frac{\\sqrt{3}}{4}(\\cos x)^2 \\, dx.
\\]
Use the identity \\( \\cos^2 x = \\frac{1 + \\cos(2x)}{2} \\):
\\[
V = \\frac{\\sqrt{3}}{4} \\int_0^{\\frac{\\pi}{2}} \\frac{1 + \\cos(2x)}{2} dx = \\frac{\\sqrt{3}}{8} \\int_0^{\\frac{\\pi}{2}} (1 + \\cos(2x)) dx.
\\]
Evaluating this gives:
\\[
\\frac{\\sqrt{3}}{8} \\left[ x + \\frac{1}{2} \\sin(2x) \\right]_0^{\\frac{\\pi}{2}} = \\frac{\\sqrt{3}}{8} \\cdot \\frac{\\pi}{2} = 0.340.
\\]
So the volume is approximately 0.340.`
},
{
  question: `<p>What is the volume of the solid generated when the region in the first quadrant bounded by the graph of \\( y = \\sqrt{100 - 4x^2} \\) and the <i>x</i>- and <i>y</i>-axes is revolved about the <i>y</i>-axis?</p>`,
  choices: [
    "359.974",
    "523.599",
    "1047.198",
    "4844.731"
  ],
  correctAnswer: 1,
  hint: "This is a volume of revolution around the y-axis. Consider using the shell method.",
  explanation: `To find the volume of the solid generated by revolving the region about the y-axis, we use the **shell method**. The height of each shell is given by \\( y = \\sqrt{100 - 4x^2} \\), and the radius of each shell is \\( x \\), so:

\\[
V = 2\\pi \\int_0^5 x \\cdot \\sqrt{100 - 4x^2} \\, dx
\\]

We use the substitution \\( u = 100 - 4x^2 \\), so \\( du = -8x \\, dx \\). This gives:

\\[
V = 2\\pi \\int_0^5 x \\sqrt{100 - 4x^2} \\, dx = 2\\pi \\cdot \\left( -\\frac{1}{8} \\int_{100}^{0} \\sqrt{u} \\, du \\right)
\\]

This becomes:

\\[
V = \\frac{\\pi}{4} \\int_0^{100} u^{1/2} \\, du = \\frac{\\pi}{4} \\cdot \\left[ \\frac{2}{3} u^{3/2} \\right]_0^{100}
= \\frac{\\pi}{4} \\cdot \\frac{2}{3} (100)^{3/2} = \\frac{\\pi}{4} \\cdot \\frac{2}{3} \\cdot 1000 = \\frac{500\\pi}{3}
\\]

\\[
V \\approx \\frac{500 \\cdot 3.1416}{3} = 523.599
\\]

So the correct answer is **523.599**.`
},
{
        question: `<p>A function f(x) is defined and continuous on the interval [1, 5]. If ∫₁⁵ f(x) dx = 20, what is the average value of f(x) on this interval?</p>`,
        choices: ["4", "5", "6", "20"],
        correctAnswer: 1,
        hint: "Use the average value formula for definite integrals.",
        explanation: "The average value of a function f(x) on [a, b] is given by (1/(b-a)) ∫ₐᵇ f(x) dx. Here, a=1, b=5, and the integral is 20. So the average is (1/(5-1)) × 20 = 5."
    },
    {
        question: `<p>A particle moves along a line with velocity v(t) = t² - 4t + 3, for 0 ≤ t ≤ 5. What is the total distance traveled by the particle over this interval?</p>`,
        choices: ["3.75", "5.0", "6.25", "7.5"],
        correctAnswer: 3,
        hint: "Remember to take the absolute value of velocity when finding total distance.",
        explanation: "The particle changes direction where v(t) = 0, which occurs at t=1 and t=3. Break the integral into three parts: ∫₀¹ (t² - 4t + 3) dt + ∫₁³ -(t² - 4t + 3) dt + ∫₃⁵ (t² - 4t + 3) dt. Calculate each to find the total distance."
    },
    {
        question:`<p>Let R be the region enclosed between y = x² and y = x on the interval [0, 1]. What is the area of region R?</p>`,
        choices: ["1/6", "1/4", "1/3", "1/2"],
        correctAnswer: 0,
        hint: "Sketch the curves or determine which is above the other to set up the correct integral.",
        explanation: "The area is ∫₀¹ (x - x²) dx = [x²/2 - x³/3]₀¹ = 1/2 - 1/3 = 1/6."
    },
    {
        question: `<p>The base of a solid is the region between y = sin(x) and y = 0 from x = 0 to x = π. If the cross-sections perpendicular to the x-axis are squares, what is the volume of the solid?</p>`,
        choices: ["π/2", "2", "4", "8"],
        correctAnswer: 1,
        hint: "Area of a square is side², and the side length is given by the function.",
        explanation: "The volume is ∫₀^π (sin(x))² dx. Use the identity sin²(x) = (1 - cos(2x))/2, so the integral becomes ∫₀^π (1 - cos(2x))/2 dx = [x/2 - sin(2x)/4]₀^π = π/2."
    },
    {
        question: `<p>Find the volume of the solid generated by rotating the region bounded by y = √x, y = 0, and x = 4 about the x-axis using the disc method.</p>`,
        choices: ["4π", "8π", "16π", "32π"],
        correctAnswer: 1,
        hint: "Use the formula V = π∫ₐᵇ [f(x)]² dx when revolving around the x-axis.",
        explanation: "The volume is π∫₀⁴ (√x)² dx = π∫₀⁴ x dx = π[x²/2]₀⁴ = π(16/2) = 8π."
    },
  {
    question: `<p>A particle moves along a straight line with velocity given by \\( v(t) = 6t - t^2 \\) meters per second for \\( 0 \\leq t \\leq 4 \\). What is the total distance traveled by the particle during this time interval?</p>`,
    choices: [
      "\\( \\int_0^4 |6t - t^2|\\,dt \\)",
      "\\( \\int_0^4 (6t - t^2)\\,dt \\)",
      "\\( \\int_0^4 |t^2 - 6t|\\,dt \\)",
      "\\( \\int_0^4 (t^2 - 6t)\\,dt \\)"
    ],
    correctAnswer: 0,
    hint: "Be careful — total distance means you need to account for changes in direction.",
    explanation: "Total distance requires integrating the absolute value of the velocity function. Since the particle can reverse direction, we take the integral of \\( |6t - t^2| \\) from 0 to 4. This accounts for all movement regardless of direction."
  },

  {
    question: `<p>Let \\( f(x) = x^3 - 3x + 2 \\) on the interval \\( [0, 2] \\). What is the average value of the function on this interval?</p>`,
    choices: [
      "\\( \\frac{1}{2} \\int_0^2 (x^3 - 3x + 2)\\,dx \\)",
      "\\( \\int_0^2 (x^3 - 3x + 2)\\,dx \\)",
      "\\( \\frac{1}{2} \\int_0^2 x^3\\,dx - 3x + 2 \\)",
      "\\( \\frac{1}{2} (x^3 - 3x + 2) \\)"
    ],
    correctAnswer: 0,
    hint: "Remember, average value of a function over \\( [a,b] \\) uses a specific integral formula.",
    explanation: "The average value of a function on \\( [a,b] \\) is given by \\( \\frac{1}{b - a} \\int_a^b f(x)\\,dx \\). Here, that becomes \\( \\frac{1}{2} \\int_0^2 (x^3 - 3x + 2)\\,dx \\)."
  },

  {
question: `<p>Water flows into a tank at a rate of \\( R(t) = 4t \\) liters per minute and leaks out at a rate of \\( L(t) = t^2 \\) liters per minute for \\( 0 \\leq t \\leq 3 \\). If the tank initially contains 10 liters, how much water is in the tank at \\( t = 3 \\)?</p>`,
    choices: [
      "\\( 10 + \\int_0^3 (4t - t^2)\\,dt \\)",
      "\\( \\int_0^3 (4t + t^2)\\,dt \\)",
      "\\( 10 - \\int_0^3 (4t - t^2)\\,dt \\)",
      "\\( 10 + \\int_0^3 (t^2 - 4t)\\,dt \\)"
    ],
    correctAnswer: 0,
    hint: "Use the net rate (inflow minus outflow) and add to the initial amount.",
    explanation: "The net change in water is the integral of \\( R(t) - L(t) = 4t - t^2 \\) from 0 to 3. Since we start with 10 liters, the total is \\( 10 + \\int_0^3 (4t - t^2)\\,dt \\)."
  },

  {
    question: `<p>Let \\( f(x) = \\sin x \\) and \\( g(x) = \\cos x \\). What is the area of the region bounded by these curves from \\( x = 0 \\) to \\( x = \\frac{\\pi}{4} \\)?</p>`,
    choices: [
      "\\( \\int_0^{\\frac{\\pi}{4}} (\\cos x - \\sin x)\\,dx \\)",
      "\\( \\int_0^{\\frac{\\pi}{4}} (\\sin x - \\cos x)\\,dx \\)",
      "\\( \\int_0^{\\frac{\\pi}{4}} (\\cos x + \\sin x)\\,dx \\)",
      "\\( \\int_0^{\\frac{\\pi}{4}} |\\sin x - \\cos x|\\,dx \\)"
    ],
    correctAnswer: 0,
    hint: "Find which function is on top, then subtract bottom from top.",
    explanation: "From \\( x = 0 \\) to \\( \\frac{\\pi}{4} \\), \\( \\cos x > \\sin x \\), so the area between the curves is \\( \\int_0^{\\frac{\\pi}{4}} (\\cos x - \\sin x)\\,dx \\)."
  },

  {
    question: `<p>Find the volume of the solid generated when the region between \\( y = \\sqrt{x} \\), \\( x = 0 \\), and \\( x = 4 \\) is revolved about the x-axis.</p>`,
    choices: [
      "\\( \\pi \\int_0^4 (\\sqrt{x})^2\\,dx \\)",
      "\\( \\pi \\int_0^4 x^2\\,dx \\)",
      "\\( \\pi \\int_0^4 \\sqrt{x}\\,dx \\)",
      "\\( 2\\pi \\int_0^4 \\sqrt{x}\\,dx \\)"
    ],
    correctAnswer: 0,
    hint: "Use the disc method: \\( \\pi \\int_a^b [f(x)]^2 dx \\).",
    explanation: "Revolving around the x-axis uses the disc method. The radius is \\( \\sqrt{x} \\), so the volume is \\( \\pi \\int_0^4 (\\sqrt{x})^2 dx = \\pi \\int_0^4 x\\,dx \\)."
  },
  {
    question: `<p>A region is bounded above by \\( y = x^2 \\) and below by \\( y = x^3 \\) for \\( 0 \\leq x \\leq 1 \\). What is the area of this region?</p>`,
    choices: [
      "\\( \\int_0^1 (x^3 - x^2)\\,dx \\)",
      "\\( \\int_0^1 (x^2 - x^3)\\,dx \\)",
      "\\( \\int_0^1 (x^2 + x^3)\\,dx \\)",
      "\\( \\int_0^1 (x^3)\\,dx - \\int_0^1 (x^2)\\,dx \\)"
    ],
    correctAnswer: "2",
    hint: "Subtract the lower curve from the upper curve to find the area.",
    explanation: "Since \\( x^2 \\geq x^3 \\) on \\( [0,1] \\), the area between the curves is \\( \\int_0^1 (x^2 - x^3)\\,dx \\)."
  },

  {
    question: `<p>The base of a solid is the region bounded by \\( y = \\sqrt{x} \\) and \\( y = x \\), for \\( 0 \\leq x \\leq 1 \\). Cross-sections perpendicular to the x-axis are squares. What is the volume of the solid?</p>`,
    choices: [
      "\\( \\int_0^1 (\\sqrt{x})^2\\,dx \\)",
        "\\( \\int_0^1 (\\sqrt{x} - x)^2\\,dx \\)",
      "\\( \\int_0^1 (x - \\sqrt{x})^2\\,dx \\)",
      "\\( \\int_0^1 (\\sqrt{x} + x)^2\\,dx \\)"
    ],
    correctAnswer: 1,
    hint: "Volume from square cross-sections uses the square of the side length.",
    explanation: "The side length of each square is the vertical distance between the curves: \\( \\sqrt{x} - x \\). So the area of the square is \\( (\\sqrt{x} - x)^2 \\), and the volume is \\( \\int_0^1 (\\sqrt{x} - x)^2 dx \\)."
  },

  {
    question: `<p>A particle moves along a line so that its velocity at time \\( t \\) is given by \\( v(t) = \\cos t \\) for \\( 0 \\leq t \\leq \\pi \\). At time \\( t = 0 \\), the particle is at position \\( s(0) = 4 \\). What is the particle’s position at time \\( t = \\pi \\)?</p>`,
    choices: [
      "\\( \\int_0^{\\pi} \\cos t\\,dt \\)",
      "\\( 4 + \\int_0^{\\pi} |\\cos t|\\,dt \\)",
      "\\( 4 - \\int_0^{\\pi} \\cos t\\,dt \\)",
   "\\( 4 + \\int_0^{\\pi} \\cos t\\,dt \\)"
    ],
    correctAnswer: 3,
    hint: "Use the initial position and integrate the velocity to find displacement.",
    explanation: "The position at \\( t = \\pi \\) is \\( s(\\pi) = s(0) + \\int_0^{\\pi} v(t)\\,dt = 4 + \\int_0^{\\pi} \\cos t\\,dt \\)."
  },

  {
    question: `<p>Let \\( f(x) = x^2 + 1 \\). What is the length of the curve between \\( x = 0 \\) and \\( x = 2 \\)?</p>`,
    choices: [
      "\\( \\int_0^2 \\sqrt{1 + (x^2)^2}\\,dx \\)",
      "\\( \\int_0^2 \\sqrt{1 + (2x + 1)^2}\\,dx \\)",
"\\( \\int_0^2 \\sqrt{1 + (2x)^2}\\,dx \\)",
      "\\( \\int_0^2 \\sqrt{1 + (x^2 + 1)^2}\\,dx \\)"
    ],
    correctAnswer: 2,
    hint: "Use the arc length formula: \\( \\int_a^b \\sqrt{1 + [f'(x)]^2} dx \\).",
    explanation: "Here, \\( f'(x) = 2x \\), so the arc length is \\( \\int_0^2 \\sqrt{1 + (2x)^2}\\,dx \\)."
  },

  {
    question: `<p>A tank is being filled with water at a rate of \\( R(t) = 10 + 2\\sin(t) \\) gallons per minute. How much water is added to the tank between \\( t = 0 \\) and \\( t = 6 \\)?</p>`,
    choices: [
      "\\( \\int_0^6 (10 + 2\\sin(t))\\,dt \\)",
      "\\( 10 + \\int_0^6 2\\sin(t)\\,dt \\)",
      "\\( \\int_0^6 (10 - 2\\sin(t))\\,dt \\)",
      "\\( 6(10 + 2\\sin(6)) \\)"
    ],
    correctAnswer: 0,
    hint: "Accumulation is the integral of the rate over the given time interval.",
    explanation: "To find total water added, integrate the rate function: \\( \\int_0^6 (10 + 2\\sin(t))\\,dt \\)."
  },
  {
    question: `<p>A region is bounded by the curve \\( y = e^{-x^2} \\), the x-axis, and the vertical lines \\( x = 0 \\) and \\( x = 2 \\). What is the volume of the solid formed when this region is revolved about the x-axis?</p>`,
    choices: [
      "\\( \\pi \\int_0^2 (e^{-x^2})^2\\,dx \\)",
      "\\( \\pi \\int_0^2 e^{-x^4}\\,dx \\)",
      "\\( \\pi \\int_0^2 x^2 e^{-x^2}\\,dx \\)",
      "\\( 2\\pi \\int_0^2 e^{-x^2}\\,dx \\)"
    ],
    correctAnswer: 0,
    hint: "Use the disc method since you’re revolving around the x-axis. Don’t forget to square the function.",
    explanation: "The disc method gives volume as \\( \\pi \\int_a^b [f(x)]^2 dx \\). Here, \\( f(x) = e^{-x^2} \\), so the volume is \\( \\pi \\int_0^2 (e^{-x^2})^2 dx = \\pi \\int_0^2 e^{-2x^2} dx \\). The correct setup is \\( \\pi \\int_0^2 (e^{-x^2})^2 dx \\)."
  },

  {
    question: `<p>Find the average value of the function \\( f(x) = \\ln(x) \\) on the interval \\( [1, e] \\).</p>`,
    choices: [
      "\\( \\frac{1}{e} \\int_1^e \\ln(x)\\,dx \\)",
      "\\( \\int_1^e \\ln(x)\\,dx \\)",
      "\\( \\frac{1}{e - 1} (\\ln(e) - \\ln(1)) \\)",
"\\( \\frac{1}{e - 1} \\int_1^e \\ln(x)\\,dx \\)"
    ],
    correctAnswer: 3,
    hint: "Average value is \\( \\frac{1}{b - a} \\int_a^b f(x)\,dx \\). Plug in the correct interval and function.",
    explanation: "Using the average value formula: \\( \\frac{1}{e - 1} \\int_1^e \\ln(x) dx \\), since \\( f(x) = \\ln(x) \\) and the interval is \\( [1, e] \\)."
  },

  {
    question: `<p>The region between \\( y = \\sin(x) \\) and \\( y = \\cos(x) \\) from \\( x = 0 \\) to \\( x = \\frac{\\pi}{2} \\) is revolved about the x-axis. What is the volume of the solid generated?</p>`,
    choices: [
      "\\( \\pi \\int_0^{\\frac{\\pi}{2}} (\\cos^2(x) - \\sin^2(x))\\,dx \\)",
      "\\( \\pi \\int_0^{\\frac{\\pi}{2}} (\\cos(x) - \\sin(x))^2\\,dx \\)",
      "\\( \\pi \\int_0^{\\frac{\\pi}{2}} ((\\cos(x))^2 - (\\sin(x))^2)\\,dx \\)",
      "\\( \\pi \\int_0^{\\frac{\\pi}{2}} ((\\cos(x))^2 - (\\sin(x))^2)\\,dx \\)"
    ],
    correctAnswer: "A",
    hint: "Volume between curves when rotated about the x-axis is \\( \\pi \\int (R^2 - r^2) dx \\), with the upper curve as R.",
    explanation: "Here, the top function is \\( \\cos(x) \\) and the bottom is \\( \\sin(x) \\), so the volume is \\( \\pi \\int_0^{\\frac{\\pi}{2}} (\\cos^2(x) - \\sin^2(x)) dx \\)."
  },

  {
    question: `<p>Let \\( f(x) = x^3 \\) and consider the arc length of the graph from \\( x = 0 \\) to \\( x = 2 \\). What integral gives the arc length?</p>`,
    choices: [
      "\\( \\int_0^2 \\sqrt{1 + (x^3)^2}\\,dx \\)",
  "\\( \\int_0^2 \\sqrt{1 + (3x^2)^2}\\,dx \\)",
      "\\( \\int_0^2 \\sqrt{1 + 9x^4}\\,dx \\)",
      "\\( \\int_0^2 \\sqrt{1 + 6x}\\,dx \\)"
    ],
    correctAnswer: 1,
    hint: "Use \\( f'(x) \\) in the arc length formula: \\( \\int_a^b \\sqrt{1 + [f'(x)]^2} dx \\).",
    explanation: "Since \\( f(x) = x^3 \\), \\( f'(x) = 3x^2 \\). So, the arc length is \\( \\int_0^2 \\sqrt{1 + (3x^2)^2} dx \\)."
  },

  {
    question: `<p>A tank initially has 100 gallons of water. Water flows in at \\( R(t) = 8 + \\cos(t) \\) and flows out at \\( L(t) = 2 \\) for \\( 0 \\leq t \\leq 5 \\). How much water is in the tank at \\( t = 5 \\)?</p>`,
    choices: [
      "\\( 100 + \\int_0^5 (2 - 8 - \\cos(t))\\,dt \\)",
      "\\( 100 - \\int_0^5 (8 + \\cos(t) + 2)\\,dt \\)",
"\\( 100 + \\int_0^5 (8 + \\cos(t) - 2)\\,dt \\)",
      "\\( 100 + \\int_0^5 (8 + \\cos(t) + 2)\\,dt \\)"
    ],
    correctAnswer: 2,
    hint: "Net change = inflow minus outflow. Then add to the initial amount.",
    explanation: "Net rate = \\( 8 + \\cos(t) - 2 \\), so total change = \\( \\int_0^5 (8 + \\cos(t) - 2) dt \\), and final amount = \\( 100 + \\text{that integral} \\)."
  },
  {
    question: `<p>A region is bounded by \\( y = \\sqrt{x} \\), \\( y = 0 \\), and \\( x = 4 \\). This region is rotated about the y-axis. What is the volume of the resulting solid?</p>`,
    choices: [
      "\\( \\pi \\int_0^4 x \\,dx \\)",
      "\\( 2\\pi \\int_0^4 x \\sqrt{x} \\,dx \\)",
      "\\( \\pi \\int_0^2 (\\sqrt{x})^2 \\,dx \\)",
  "\\( 2\\pi \\int_0^2 x \\sqrt{x} \\,dx \\)",
    ],
    correctAnswer: 3,
    hint: "Since the solid is revolved about the y-axis and x is expressed in terms of y, consider the shell method.",
    explanation: "This is a shell method problem: the height of each shell is \\( y = \\sqrt{x} \\), so \\( x = y^2 \\). But staying in x, the radius is \\( x \\), height is \\( \\sqrt{x} \\), and the integral becomes \\( 2\\pi \\int_0^4 x \\sqrt{x} \\,dx \\)."
  },

  {
    question: `<p>A particle has acceleration \\( a(t) = 6t \\), velocity \\( v(0) = 3 \\), and position \\( s(0) = 2 \\). What is the particle's position at time \\( t = 2 \\)?</p>`,
    choices: [
      "\\( 2 + \\int_0^2 \\left(3 + \\int_0^t 6s \\,ds\\right) dt \\)",
      "\\( 2 + \\int_0^2 (3 + 3t^2) \\,dt \\)",
      "\\( 2 + \\int_0^2 (3 + 6t) \\,dt \\)",
      "\\( 2 + \\int_0^2 (3t + 3) \\,dt \\)"
    ],
    correctAnswer: 0,
    hint: "You'll need to integrate acceleration to get velocity, then integrate again to get position.",
    explanation: "First integrate \\( a(t) = 6t \\) to get \\( v(t) = 3 + 3t^2 \\), using \\( v(0) = 3 \\). Then integrate \\( v(t) \\) from 0 to 2 and add the result to \\( s(0) = 2 \\)."
  },

  {
    question: `<p>The region bounded by \\( y = \\ln(x) \\), \\( y = 0 \\), and \\( x = 4 \\) is revolved about the x-axis. What is the volume of the resulting solid?</p>`,
    choices: [
      "\\( 2\\pi \\int_1^4 x \\ln(x) \\,dx \\)",
"\\( \\pi \\int_1^4 (\\ln(x))^2 \\,dx \\)",
      "\\( \\pi \\int_0^4 (\\ln(x))^2 \\,dx \\)",
      "\\( \\pi \\int_0^4 \\ln(x) \\,dx \\)"
    ],
    correctAnswer: 1,
    hint: "Use the disc method and square the function since the region is revolved around the x-axis.",
    explanation: "The volume is found with \\( \\pi \\int (f(x))^2 dx \\). Since \\( f(x) = \\ln(x) \\), and \\( x \\) goes from 1 to 4 (since \\( \ln(x) \\) is undefined at 0), the volume is \\( \\pi \\int_1^4 (\\ln(x))^2 dx \\)."
  },

  {
    question: `<p>Let \\( f(x) = 3x^2 + 2 \\). What is the average value of \\( f \\) on the interval \\( [-1, 2] \\)?</p>`,
    choices: [
      "\\( \\frac{1}{3} \\int_{-1}^{2} (3x^2 + 2) \\,dx \\)",
      "\\( \\int_{-1}^{2} (3x^2 + 2) \\,dx \\)",
      "\\( \\frac{1}{2} \\int_{-1}^{2} (3x^2 + 2) \\,dx \\)",
      "\\( \\frac{1}{2 - (-1)} \\int_{-1}^{2} (3x^2 + 2) \\,dx \\)"
    ],
    correctAnswer: 0,
    hint: "The average value formula is \\( \\frac{1}{b - a} \\int_a^b f(x)\,dx \\).",
    explanation: "Since \\( b - a = 2 - (-1) = 3 \\), the average value is \\( \\frac{1}{3} \\int_{-1}^{2} (3x^2 + 2) dx \\)."
  },

  {
    question: `<p>A particle moves with velocity \\( v(t) = t^2 - 4t + 3 \\). What is the total distance traveled from \\( t = 0 \\) to \\( t = 4 \\)?</p>`,
    choices: [
      "\\( \\int_0^4 (t^2 - 4t + 3) \\,dt \\)",
      "\\( \\int_0^4 (4t - t^2 - 3) \\,dt \\)",
      "\\( \\int_0^4 (t^2 + 4t - 3) \\,dt \\)",
  "\\( \\int_0^4 |t^2 - 4t + 3| \\,dt \\)",
    ],
    correctAnswer: 3,
    hint: "Total distance means you need the absolute value of the velocity function, not just displacement.",
    explanation: "Because the particle changes direction (velocity crosses zero), we must integrate the absolute value of \\( v(t) \\). So the correct answer is \\( \\int_0^4 |t^2 - 4t + 3| dt \\)."
  },
  {
    question: `<p>The region bounded by \\( y = x \\), \\( y = 0 \\), and \\( x = 2 \\) is revolved around the line \\( y = -1 \\). What is the volume of the resulting solid?</p>`,
    choices: [
      "\\( \\pi \\int_0^2 (x + 1)^2 \\,dx \\)",
      "\\( \\pi \\int_0^2 x^2 \\,dx \\)",
      "\\( \\pi \\int_0^2 (x - 1)^2 \\,dx \\)",
      "\\( 2\\pi \\int_0^2 x(x + 1) \\,dx \\)"
    ],
    correctAnswer: 0,
    hint: "Use the washer method; the radius is vertical distance from the curve to \\( y = -1 \\).",
    explanation: "Since the region is rotated about \\( y = -1 \\), the distance from the curve \\( y = x \\) to the axis of rotation is \\( x + 1 \\). The area of each washer is \\( \\pi(x + 1)^2 \\), so the volume is \\( \\pi \\int_0^2 (x + 1)^2 dx \\)."
  },

  {
    question: `<p>A region is bounded by \\( y = x^2 \\) and \\( y = 4 \\). What is the volume when this region is revolved about the x-axis?</p>`,
    choices: [
      "\\( \\pi \\int_0^2 (4^2 - x^4) \\,dx \\)",
      "\\( \\pi \\int_0^2 (4 - x^2)^2 \\,dx \\)",
      "\\( \\pi \\int_0^2 (x^2)^2 \\,dx \\)",
      "\\( \\pi \\int_0^2 (4^2 - (x^2)^2) \\,dx \\)"
    ],
    correctAnswer: 1,
    hint: "This is a washer method setup: outer radius is 4, inner radius is \\( x^2 \\).",
    explanation: "When rotating around the x-axis, the outer radius is 4 and the inner radius is \\( x^2 \\), so volume = \\( \\pi \\int_0^2 [(4)^2 - (x^2)^2] dx = \\pi \\int_0^2 (16 - x^4) dx \\)."
  },

  {
    question: `<p>Let \\( f(x) = \\sin^2(x) \\). What is the average value of \\( f(x) \\) on the interval \\( [0, \\pi] \\)?</p>`,
    choices: [
      "\\( \\frac{1}{\\pi} \\int_0^{\\pi} \\sin^2(x) \\,dx \\)",
      "\\( \\int_0^{\\pi} \\sin(x) \\,dx \\)",
      "\\( \\frac{1}{\\pi} \\int_0^{\\pi} \\cos^2(x) \\,dx \\)",
      "\\( \\frac{1}{\\pi} \\int_0^{\\pi} \\sin(2x) \\,dx \\)"
    ],
    correctAnswer: 0,
    hint: "Use the average value formula and plug in the limits properly.",
    explanation: "Average value is \\( \\frac{1}{b - a} \\int_a^b f(x) dx \\). Since \\( b - a = \\pi \\), the formula becomes \\( \\frac{1}{\\pi} \\int_0^{\\pi} \\sin^2(x) dx \\)."
  },

  {
    question: `<p>A region is bounded by \\( y = \\frac{1}{x} \\), \\( x = 1 \\), and \\( x = 2 \\). Find the arc length of the curve \\( y = \\frac{1}{x} \\) on this interval.</p>`,
    choices: [
      "\\( \\int_1^2 \\sqrt{1 - \\frac{1}{x^4}} \\,dx \\)",
      "\\( \\int_1^2 \\sqrt{1 + \\left( \\frac{1}{x} \\right)^2} \\,dx \\)",
 "\\( \\int_1^2 \\sqrt{1 + \\left( -\\frac{1}{x^2} \\right)^2} \\,dx \\)",
      "\\( \\int_1^2 \\sqrt{1 + x^2} \\,dx \\)"
    ],
    correctAnswer: 2,
    hint: "Use the arc length formula: \\( \\int_a^b \\sqrt{1 + [f'(x)]^2} dx \\).",
    explanation: "For \\( y = \\frac{1}{x} \\), the derivative is \\( f'(x) = -\\frac{1}{x^2} \\). So arc length = \\( \\int_1^2 \\sqrt{1 + \\left( -\\frac{1}{x^2} \\right)^2} dx \\)."
  },

  {
    question: `<p>A particle’s velocity is given by \\( v(t) = \\frac{1}{1 + t^2} \\) on \\( [0, 3] \\). What is the total distance traveled by the particle?</p>`,
    choices: [
      "\\( \\int_0^3 \\frac{1}{1 + t^2} \\,dt \\)",
      "\\( \\int_0^3 \\frac{t}{1 + t^2} \\,dt \\)",
      "\\( \\int_0^3 \\ln(1 + t^2) \\,dt \\)",
      "\\( \\int_0^3 \\left| \\frac{1}{1 + t^2} \\right| \\,dt \\)"
    ],
    correctAnswer: 0,
    hint: "Velocity is always positive, so total distance is just the integral of velocity.",
    explanation: "Since \\( v(t) = \\frac{1}{1 + t^2} \\) is always positive, distance = displacement = \\( \\int_0^3 \\frac{1}{1 + t^2} dt \\), which equals \\( \\tan^{-1}(3) - \\tan^{-1}(0) \\)."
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