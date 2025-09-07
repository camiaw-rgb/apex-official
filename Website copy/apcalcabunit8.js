const questions = [
  {
    question: `<p><img src="https://i.ibb.co/mZg3Vbf/Screen-Shot-2025-08-23-at-9-14-45-PM.png" width="200"><br>What is the area in the first quadrant enclosed by \\(y=x^3+8\\) and \\(y=x+8\\):</p>`,
    choices: ["\\(\\tfrac{1}{4}\\)", "\\(\\tfrac{1}{2}\\)", "\\(\\tfrac{3}{4}\\)", "1"],
    correctAnswer: 0,
    hint: "Locate the intersection points that lie in the first quadrant and set up \\(\\int (\\text{top} - \\text{bottom})\\,dx\\) over that interval.",
    explanation: `<p>Find intersections: \\(x^3+8=x+8\\Rightarrow x^3=x\\Rightarrow x(x-1)(x+1)=0\\), so \\(x=-1,0,1\\). In the first quadrant we use \\(x\\in[0,1]\\). For \\(0\\le x\\le 1\\), we have \\(x\\le x^3\\) false; in fact \\(x^3\\le x\\), so the top curve is \\(y=x+8\\) and the bottom curve is \\(y=x^3+8\\). The enclosed area is</p>
    <p>\\[ \\int_0^1 \\big[(x+8)-(x^3+8)\\big]dx = \\int_0^1 (x - x^3)\\,dx = \\left[\\tfrac{x^2}{2} - \\tfrac{x^4}{4}\\right]_0^1 = \\tfrac{1}{2}-\\tfrac{1}{4}=\\tfrac{1}{4}. \\]</p>
    <p>Therefore the correct choice is \\(\\tfrac{1}{4}\\).</p>`
  },
  {
    question: `<p>The volume of the solid obtained by revolving the region enclosed by the ellipse \\(x^2+9y^2=9\\) about the \\(x\\)-axis is</p>`,
    choices: ["\\(2\\pi\\)", "\\(4\\pi\\)", "\\(6\\pi\\)", "\\(9\\pi\\)"],
    correctAnswer: 1,
    hint: "Use washers about the \\(x\\)-axis: \\(V=\\pi\\int (\\text{radius})^2\\,dx\\). Solve the ellipse for \\(y^2\\) and integrate from the left to right endpoints.",
    explanation: `<p>Revolving around the \\(x\\)-axis creates circular cross-sections (washers with no hole). At a position \\(x\\), the radius is the distance from the \\(x\\)-axis to the curve, which is \\(|y|\\). So the cross-sectional area is \\(\\pi y^2\\).</p>
    <p>From the ellipse \\(x^2+9y^2=9\\), solve for \\(y^2\\): \\(9y^2=9-x^2\\Rightarrow y^2=\\dfrac{9-x^2}{9}\\).</p>
    <p>The ellipse meets the \\(x\\)-axis where \\(y=0\\): \\(x^2=9\\Rightarrow x=\\pm 3\\). Thus</p>
    <p>\\[
    V=\\pi\\int_{-3}^{3} y^2\\,dx
      =\\pi\\int_{-3}^{3}\\frac{9-x^2}{9}\\,dx
      =\\frac{\\pi}{9}\\int_{-3}^{3} (9-x^2)\\,dx.
    \\]</p>
    <p>Antiderivative: \\(\\int (9-x^2)\\,dx=9x-\\dfrac{x^3}{3}\\). Evaluate from \\(-3\\) to \\(3\\):</p>
    <p>At \\(3\\): \\(9(3)-\\dfrac{3^3}{3}=27-9=18\\).<br>
       At \\(-3\\): \\(9(-3)-\\dfrac{(-3)^3}{3}=-27-(-9)=-18\\).</p>
    <p>Difference: \\(18-(-18)=36\\). Multiply by \\(\\dfrac{\\pi}{9}\\): \\(\\dfrac{\\pi}{9}\\cdot 36=4\\pi\\).</p>
    <p>Therefore the volume is \\(\\boxed{4\\pi}\\), which matches choice B.</p>`
  },
 {
    question: `<p><img src="https://i.ibb.co/Dgzdn8tG/Screen-Shot-2025-08-23-at-9-18-40-PM.png" width="300"><br>Region \\(R\\) in the first quadrant is bounded by \\(y=4\\cos\\!\\left(\\tfrac{\\pi x}{4}\\right)\\) and \\(y=(x-2)^2\\). Cross sections perpendicular to the \\(x\\)-axis are isosceles right triangles whose leg lies in \\(R\\). What is the volume of the resulting solid?</p>`,
    choices: ["1.775", "3.549", "4.800", "5.575"],
    correctAnswer: 0,
    hint: "For an isosceles right triangle with leg length \\(L\\), the cross-sectional area is \\(\\tfrac{1}{2}L^2\\). Over the interval where the cosine curve is above the parabola, use \\(L(x)=\\big[\\text{top}(x)-\\text{bottom}(x)\\big]\\) and integrate the area with respect to \\(x\\).",
    explanation: `<p>First find which curve is on top between their intersections. They meet when \\(4\\cos\\!\\left(\\tfrac{\\pi x}{4}\\right)=(x-2)^2\\). Clearly \\(x=0\\) gives \\(y=4\\) on both and \\(x=2\\) gives \\(y=0\\) on both, matching the endpoints shown. For \\(x\\in(0,2)\\), for example at \\(x=1\\), \\(4\\cos(\\tfrac{\\pi}{4})=4\\cdot \\tfrac{\\sqrt{2}}{2}=2\\sqrt{2}\\approx2.828\\) while \\((1-2)^2=1\\); thus the cosine curve is above the parabola throughout \\([0,2]\\).</p>
    <p>At each \\(x\\), the leg length is the vertical distance between the curves: \\(L(x)=4\\cos\\!\\left(\\tfrac{\\pi x}{4}\\right)-(x-2)^2\\). Since the cross sections are isosceles right triangles with that leg, the cross-sectional area is \\(A(x)=\\tfrac{1}{2}\\big(L(x)\\big)^2\\). Therefore the volume is</p>
    <p>\\[ V=\\int_{0}^{2} \\tfrac{1}{2}\\Big(4\\cos\\!\\left(\\tfrac{\\pi x}{4}\\right)-(x-2)^2\\Big)^{\\!2}\\,dx. \\]</p>
    <p>Evaluating this definite integral (expanding and integrating term-by-term or using a calculator) gives \\(V\\approx1.77456\\ldots\\). Rounded to the options given, \\(V\\approx\\mathbf{1.775}\\). Hence the correct choice is A.</p>`
  },
  {
    question: `<p>On the closed interval \\([0,3]\\), let \\(f(x)=3x^2-6x+4\\). Using the definite integral definition of average value, what is the average value of \\(f\\) on \\([0,3]\\)?</p>`,
    choices: ["\\(3\\)", "\\(4\\)", "\\(\\tfrac{10}{3}\\)", "\\(5\\)"],
    correctAnswer: 1,
    hint: "Average value equals \\(\\dfrac{1}{b-a}\\int_a^b f(x)\\,dx\\).",
    explanation: `<p>Compute \\(\\int_0^3 (3x^2-6x+4)\\,dx = \\big[x^3-3x^2+4x\\big]_0^3 = 27-27+12=12\\). Divide by the length \\(3\\): average value \\(=\\dfrac{12}{3}=4\\).</p>`
  },

  // 2 — Average value (conceptual)
  {
    question: `<p>Suppose \\(f\\) is continuous on \\([a,b]\\). Which statement about the average value \\(f_{\\text{avg}}=\\dfrac{1}{b-a}\\int_a^b f(x)\\,dx\\) is always true?</p>`,
    choices: [
      "There exists \\(c\\in(a,b)\\) with \\(f(c)=f_{\\text{avg}}\\).",
      "It equals \\(\\dfrac{f(a)+f(b)}{2}\\).",
      "It must be the maximum of \\(f\\) on \\([a,b]\\).",
      "It must be the minimum of \\(f\\) on \\([a,b]\\)."
    ],
    correctAnswer: 0,
    hint: "Invoke the Mean Value Theorem for Integrals for continuous functions.",
    explanation: `<p>By the Mean Value Theorem for Integrals, if \\(f\\) is continuous then there exists \\(c\\in(a,b)\\) such that \\(f(c)=\\dfrac{1}{b-a}\\int_a^b f(x)\\,dx\\). The average value need not equal the endpoint average and is neither necessarily a maximum nor a minimum.</p>`
  },

  // 3 — Area between curves (computational)
  {
    question: `<p>Find the exact area of the region enclosed by \\(y=2x+3\\) and \\(y=x^2\\).</p>`,
    choices: ["\\(\\tfrac{32}{3}\\)", "\\(10\\)", "\\(\\tfrac{28}{3}\\)", "\\(\\tfrac{20}{3}\\)"],
    correctAnswer: 0,
    hint: "Solve for intersection points, then integrate \\(\\text{top}-\\text{bottom}\\).",
    explanation: `<p>Intersections solve \\(x^2=2x+3\\Rightarrow (x-3)(x+1)=0\\), so \\(x=-1,3\\). On \\([-1,3]\\), the line is above the parabola, so area \\(=\\int_{-1}^{3}\\big[(2x+3)-x^2\\big]dx\\). Antiderivative: \\(x^2+3x-\\tfrac{x^3}{3}\\). Evaluate: at \\(3\\) gives \\(9+9-9=9\\); at \\(-1\\) gives \\(1-3+\\tfrac{1}{3}=-\\tfrac{5}{3}\\). Difference \\(=9-(-\\tfrac{5}{3})=\\tfrac{32}{3}\\).</p>`
  },

  // 4 — Net change / accumulation (conceptual)
  {
    question: `<p>A tank’s water level \\(A(t)\\) (liters) changes at a known rate \\(r(t)\\) (liters per hour), where inflow is positive and outflow is negative. Over \\([t_1,t_2]\\), which expression equals the <em>net</em> change in water in the tank?</p>`,
    choices: [
      "\\(\\displaystyle \\int_{t_1}^{t_2} |r(t)|\\,dt\\)",
      "\\(A(t_1)-A(t_2)\\)",
      "\\(\\dfrac{A(t_1)+A(t_2)}{2}\\)",
"\\(\\displaystyle \\int_{t_1}^{t_2} r(t)\\,dt\\)"
    ],
    correctAnswer: 3,
    hint: "Use the Net Change Theorem: state change equals integral of the rate.",
    explanation: `<p>The Net Change Theorem gives \\(A(t_2)-A(t_1)=\\int_{t_1}^{t_2} r(t)\\,dt\\). Therefore the net change is the integral of the signed rate. The absolute value integral would give total <em>throughput</em>, not net change.</p>`
  },

  // 5 — Accumulation (computational)
  {
    question: `<p>A reservoir gains water at rate \\(R(t)=2+\\sin\\!\\big(\\tfrac{\\pi t}{12}\\big)\\) liters/hour for \\(0\\le t\\le 24\\). If it initially contains \\(100\\) liters at \\(t=0\\), how much water is in the reservoir at \\(t=24\\)?</p>`,
    choices: ["\\(124\\)", "\\(148\\)", "\\(152\\)", "\\(176\\)"],
    correctAnswer: 1,
    hint: "Integrate the rate over 24 hours and add the initial amount.",
    explanation: `<p>Amount added \\(=\\int_0^{24}[2+\\sin(\\frac{\\pi t}{12})]dt=2\\cdot 24+\\left[-\\tfrac{12}{\\pi}\\cos\\!(\\tfrac{\\pi t}{12})\\right]_0^{24}=48+0=48\\). Final amount \\(=100+48=148\\).</p>`
  },

  // 6 — Particle motion (position from velocity)
  {
    question: `<p>A particle moves on a line with velocity \\(v(t)=t^2-4t+3\\) (m/s) for \\(0\\le t\\le 5\\). If \\(s(0)=2\\) meters, what is \\(s(5)\\)?</p>`,
    choices: ["\\(8\\)", "\\(\\tfrac{26}{3}\\)", "\\(\\tfrac{20}{3}\\)", "\\(\\tfrac{28}{3}\\)"],
    correctAnswer: 1,
    hint: "Displacement is the integral of velocity; then add the initial position.",
    explanation: `<p>Displacement \\(=\\int_0^5 (t^2-4t+3)dt=\\big(\\tfrac{t^3}{3}-2t^2+3t\\big)_0^5=\\tfrac{125}{3}-50+15=\\tfrac{20}{3}\\). So \\(s(5)=2+\\tfrac{20}{3}=\\tfrac{26}{3}\\).</p>`
  },

  // 7 — Particle motion (total distance)
  {
    question: `<p>For the particle in the previous problem with \\(v(t)=(t-1)(t-3)\\) on \\([0,5]\\), what is the total distance traveled?</p>`,
    choices: ["\\(\\tfrac{20}{3}\\)", "\\(\\tfrac{26}{3}\\)", "\\(\\tfrac{28}{3}\\)", "\\(10\\)"],
    correctAnswer: 2,
    hint: "Break the integral at zeros of velocity and sum absolute displacements on each subinterval.",
    explanation: `<p>Zeros at \\(t=1,3\\). Antiderivative \\(A(t)=\\tfrac{t^3}{3}-2t^2+3t\\). Distances: \\([0,1]\\): \\(A(1)-A(0)=\\tfrac{4}{3}\\). \\([1,3]\\): \\(|A(3)-A(1)|=|0-\\tfrac{4}{3}|=\\tfrac{4}{3}\\). \\([3,5]\\): \\(A(5)-A(3)=\\tfrac{20}{3}\\). Total \\(=\\tfrac{4}{3}+\\tfrac{4}{3}+\\tfrac{20}{3}=\\tfrac{28}{3}\\).</p>`
  },

  // 8 — Volume (disc method)
  {
    question: `<p>Let \\(R\\) be the region under \\(y=\\sqrt{x}\\) from \\(x=0\\) to \\(x=4\\). When \\(R\\) is revolved about the \\(x\\)-axis, what is the volume of the solid?</p>`,
    choices: ["\\(4\\pi\\)", "\\(6\\pi\\)", "\\(8\\pi\\)", "\\(12\\pi\\)"],
    correctAnswer: 2,
    hint: "Discs: \\(V=\\pi\\int_0^4 (\\sqrt{x})^2\\,dx\\).",
    explanation: `<p>\\(V=\\pi\\int_0^4 x\\,dx=\\pi\\big[\\tfrac{x^2}{2}\\big]_0^4=\\pi\\cdot 8=8\\pi\\).</p>`
  },

  // 9 — Volume (washer method)
  {
    question: `<p>Let \\(R\\) be the region bounded by \\(y=x\\) and \\(y=2\\) for \\(0\\le x\\le 2\\). Revolve \\(R\\) about the \\(x\\)-axis. What is the volume?</p>`,
    choices: ["\\(\\tfrac{16\\pi}{3}\\)", "\\(8\\pi\\)", "\\(4\\pi\\)", "\\(\\tfrac{8\\pi}{3}\\)"],
    correctAnswer: 0,
    hint: "Washers: outer radius constant 2, inner radius \\(x\\).",
    explanation: `<p>\\(V=\\pi\\int_0^2\\big(2^2-x^2\\big)dx=\\pi\\big[4x-\\tfrac{x^3}{3}\\big]_0^2=\\pi\\big(8-\\tfrac{8}{3}\\big)=\\tfrac{16\\pi}{3}\\).</p>`
  },

  // 10 — Volume (cross-sections as squares)
  {
    question: `<p>On \\([0,2]\\), the region between \\(y=x\\) and \\(y=0\\) is the base of a solid. Cross-sections perpendicular to the \\(x\\)-axis are squares. Find the volume.</p>`,
    choices: ["\\(\\tfrac{4}{3}\\)", "\\(\\tfrac{8}{3}\\)", "\\(2\\)", "\\(3\\)"],
    correctAnswer: 1,
    hint: "Side length equals the vertical distance; area of a square is side squared.",
    explanation: `<p>Side length \\(s(x)=x\\). Area \\(A(x)=x^2\\). Volume \\(V=\\int_0^2 x^2\\,dx=\\big[\\tfrac{x^3}{3}\\big]_0^2=\\tfrac{8}{3}\\).</p>`
  },

  // 11 — Disc vs. washer (conceptual)
  {
    question: `<p>When revolving a planar region about a line, which description correctly distinguishes the disc and washer methods?</p>`,
    choices: [
      "Discs are used when the solid has no hole; washers are used when there is a central hole due to the axis passing through a gap in the region.",
      "Discs are used only for rotation about the \\(y\\)-axis; washers only for the \\(x\\)-axis.",
      "Washers require shells to compute radii, while discs do not.",
      "Discs always give smaller volume than washers."
    ],
    correctAnswer: 0,
    hint: "Think about whether the rotation creates an inner radius.",
    explanation: `<p>Discs have only an outer radius (no hole). Washers appear when rotation leaves a hollow core, so both outer and inner radii are present. The axis of rotation can be any line; the key is whether an inner radius exists.</p>`
  },

  // 12 — Average value bounds (conceptual)
  {
    question: `<p>If \\(f\\) is continuous on \\([a,b]\\) with minimum \\(m\\) and maximum \\(M\\) on the interval, which statement is always true about the average value \\(f_{\\text{avg}}\\)?</p>`,
    choices: [
      "\\(m\\le f_{\\text{avg}}\\le M\\)",
      "\\(f_{\\text{avg}}=\\dfrac{m+M}{2}\\)",
      "\\(f_{\\text{avg}}\\ge M\\)",
      "\\(f_{\\text{avg}}\\le m\\)"
    ],
    correctAnswer: 0,
    hint: "Compare the area under \\(f\\) to rectangles of heights \\(m\\) and \\(M\\).",
    explanation: `<p>Because \\(m\\le f(x)\\le M\\) for all \\(x\\), we have \\(m(b-a)\\le \\int_a^b f(x)dx\\le M(b-a)\\). Dividing by \\(b-a\\) yields \\(m\\le f_{\\text{avg}}\\le M\\).</p>`
  },

  // 13 — Accumulation expression (conceptual)
  {
    question: `<p>A factory produces items at rate \\(P(t)\\) and ships items at rate \\(S(t)\\) (both in items/hour). If the inventory is \\(I(t)\\), which formula gives the net change in inventory over \\([0,T]\\)?</p>`,
    choices: [
      "\\(\\displaystyle \\int_0^T [P(t)-S(t)]\\,dt\\)",
      "\\(\\displaystyle \\int_0^T [P(t)+S(t)]\\,dt\\)",
      "\\(\\displaystyle \\int_0^T |P(t)-S(t)|\\,dt\\)",
      "\\(\\displaystyle P(T)-S(T)\\)"
    ],
    correctAnswer: 0,
    hint: "Inventory increases by production and decreases by shipments.",
    explanation: `<p>Net inventory change is the integral of the net rate: \\(\\int_0^T(P-S)\\,dt\\). The absolute value would overcount, and the final option is not an accumulated change.</p>`
  },

  // 14 — Speed increasing (conceptual)
  {
    question: `<p>For a particle with velocity \\(v(t)\\) and acceleration \\(a(t)\\), on which intervals is the speed increasing?</p>`,
    choices: [
      "Where \\(v\\) and \\(a\\) have the same sign.",
      "Where \\(v\\) and \\(a\\) have opposite signs.",
      "Where \\(a(t)=0\\).",
      "Where \\(v(t)=0\\)."
    ],
    correctAnswer: 0,
    hint: "Speed is \\(|v|\\). Its derivative depends on the sign alignment of \\(v\\) and \\(a\\).",
    explanation: `<p>\\(\\dfrac{d}{dt}|v|=\\dfrac{v}{|v|}a\\) when \\(v\\neq 0\\). Hence speed increases when \\(va>0\\), i.e., \\(v\\) and \\(a\\) share the same sign.</p>`
  },

  // 15 — Area requiring splitting (computational structure)
  {
    question: `<p>Find the correct integral expression for the area between \\(y=x^2\\) and \\(y=2x+1\\) on \\([0,3]\\).</p>`,
    choices: [
      "\\(\\displaystyle \\int_0^3 \\big((2x+1)-x^2\\big)\\,dx\\)",
      "\\(\\displaystyle \\int_0^{1+\\sqrt{2}} \\big((2x+1)-x^2\\big)dx+\\int_{1+\\sqrt{2}}^{3} \\big(x^2-(2x+1)\\big)dx\\)",
      "\\(\\displaystyle \\int_0^{1-\\sqrt{2}} \\big(x^2-(2x+1)\\big)dx\\)",
      "\\(\\displaystyle \\int_{-3}^{0} \\big((2x+1)-x^2\\big)dx\\)"
    ],
    correctAnswer: 1,
    hint: "Determine where the curves intersect on \\([0,3]\\).",
    explanation: `<p>Intersections solve \\(x^2=2x+1\\Rightarrow x=1\\pm \\sqrt{2}\\). On \\([0,1+\\sqrt{2})\\) the line is above; after that the parabola is above. Thus the area requires splitting at \\(x=1+\\sqrt{2}\\) with the indicated top-minus-bottom expressions.</p>`
  },

  // 16 — Washer around a horizontal line (computational)
  {
    question: `<p>The region between \\(y=x\\) and \\(y=0\\) on \\([0,2]\\) is revolved about the horizontal line \\(y=3\\). What is the volume of the resulting solid?</p>`,
    choices: ["\\(\\tfrac{20\\pi}{3}\\)", "\\(\\tfrac{28\\pi}{3}\\)", "\\(8\\pi\\)", "\\(\\tfrac{16\\pi}{3}\\)"],
    correctAnswer: 1,
    hint: "Outer radius from \\(y=3\\) to \\(y=0\\); inner radius from \\(y=3\\) to \\(y=x\\).",
    explanation: `<p>\\(R=3\\), \\(r=3-x\\). Volume \\(=\\pi\\int_0^2 (R^2-r^2)dx=\\pi\\int_0^2\\big(9-(3-x)^2\\big)dx=\\pi\\int_0^2 (6x-x^2)dx\\). Antiderivative: \\(\\pi[3x^2-\\tfrac{x^3}{3}]_0^2=\\pi(12-\\tfrac{8}{3})=\\tfrac{28\\pi}{3}\\).</p>`
  },

  // 17 — Particle motion (conceptual intervals)
  {
    question: `<p>A particle has velocity \\(v(t)=\\cos t\\) on \\([0,2\\pi]\\). On which intervals is the particle moving to the right (increasing position)?</p>`,
    choices: [
      "\\((0,\\tfrac{\\pi}{2})\\cup(\\tfrac{3\\pi}{2},2\\pi)\\)",
      "\\((\\tfrac{\\pi}{2},\\tfrac{3\\pi}{2})\\)",
      "\\((0,\\pi)\\)",
      "\\((\\pi,2\\pi)\\)"
    ],
    correctAnswer: 0,
    hint: "Moving right when \\(v(t)>0\\).",
    explanation: `<p>\\(\\cos t>0\\) in Quadrants I and IV: \\((0,\\tfrac{\\pi}{2})\\) and \\((\\tfrac{3\\pi}{2},2\\pi)\\).</p>`
  },

  // 18 — Average value (trigonometric)
  {
    question: `<p>Find the average value of \\(f(x)=1+2\\cos x\\) on \\([0,2\\pi]\\).</p>`,
    choices: ["\\(0\\)", "\\(1\\)", "\\(2\\)", "\\(\\tfrac{1}{\\pi}\\)"],
    correctAnswer: 1,
    hint: "Integrate and divide by the interval length.",
    explanation: `<p>\\(f_{\\text{avg}}=\\dfrac{1}{2\\pi}\\int_0^{2\\pi} (1+2\\cos x)dx=\\dfrac{1}{2\\pi}\\big[x+2\\sin x\\big]_0^{2\\pi}=\\dfrac{2\\pi}{2\\pi}=1\\).</p>`
  },

  // 19 — Accumulation to infinity (computational)
  {
    question: `<p>A machine completes tasks at rate \\(r(t)=t e^{-t}\\) tasks per hour for \\(t\\ge 0\\). How many tasks are completed in total over \\([0,\\infty)\\)?</p>`,
    choices: ["\\(1\\)", "\\(e\\)", "\\(\\tfrac{1}{e}\\)", "\\(2\\)"],
    correctAnswer: 0,
    hint: "Use \\(\\int_0^{\\infty} t e^{-t}dt\\) (integration by parts or a known gamma integral).",
    explanation: `<p>\\(\\int_0^{\\infty} t e^{-t}dt=1! =1\\) (Gamma function), or integrate by parts to obtain 1.</p>`
  },

  // 20 — Area with respect to y (computational)
  {
    question: `<p>Find the area of the region bounded by \\(x=y^2\\) and \\(x=2y\\).</p>`,
    choices: ["\\(\\tfrac{4}{3}\\)", "\\(2\\)", "\\(\\tfrac{8}{3}\\)", "\\(1\\)"],
    correctAnswer: 0,
    hint: "Integrate right minus left with respect to \\(y\\) between intersections.",
    explanation: `<p>Intersections: \\(y^2=2y\\Rightarrow y=0,2\\). Area \\(=\\int_0^2 \\big(2y-y^2\\big)dy=\\big[y^2-\\tfrac{y^3}{3}\\big]_0^2=4-\\tfrac{8}{3}=\\tfrac{4}{3}\\).</p>`
  },

  // 21 — Volume with respect to y (washer)
  {
    question: `<p>Rotate the region bounded by \\(x=y^2\\) and \\(x=2y\\) about the \\(y\\)-axis. What is the volume?</p>`,
    choices: ["\\(\\tfrac{64\\pi}{15}\\)", "\\(\\tfrac{32\\pi}{15}\\)", "\\(\\tfrac{16\\pi}{3}\\)", "\\(\\tfrac{8\\pi}{3}\\)"],
    correctAnswer: 0,
    hint: "Washers with respect to \\(y\\): outer radius \\(R=2y\\), inner radius \\(r=y^2\\).",
    explanation: `<p>\\(V=\\pi\\int_0^2\\big((2y)^2-(y^2)^2\\big)dy=\\pi\\int_0^2(4y^2-y^4)dy=\\pi\\Big[\\tfrac{4}{3}y^3-\\tfrac{y^5}{5}\\Big]_0^2=\\pi\\Big(\\tfrac{32}{3}-\\tfrac{32}{5}\\Big)=\\tfrac{64\\pi}{15}\\).</p>`
  },

  // 22 — Average value under affine change (conceptual)
  {
    question: `<p>Let \\(g(x)=a\\,f(x)+b\\) on \\([A,B]\\). How is \\(g\\)'s average value related to \\(f\\)'s?</p>`,
    choices: [
      "\\(g_{\\text{avg}}=a\\,f_{\\text{avg}}+b\\)",
      "\\(g_{\\text{avg}}=a\\,f_{\\text{avg}}\\)",
      "\\(g_{\\text{avg}}=f_{\\text{avg}}+b\\)",
      "\\(g_{\\text{avg}}=\\dfrac{f_{\\text{avg}}}{a}+b\\)"
    ],
    correctAnswer: 0,
    hint: "Use linearity of the integral defining average value.",
    explanation: `<p>\\(g_{\\text{avg}}=\\dfrac{1}{B-A}\\int_A^B (a f+b)dx=a\\,\\dfrac{1}{B-A}\\int f\\,dx + b = a\\,f_{\\text{avg}}+b\\).</p>`
  },

  // 23 — Area positivity (conceptual)
  {
    question: `<p>If two continuous curves do not intersect on \\([a,b]\\), which is always true about the area between them?</p>`,
    choices: [
      "It equals \\(\\displaystyle \\int_a^b |f(x)-g(x)|\\,dx\\).",
      "It equals \\(\\displaystyle \\int_a^b (f(x)-g(x))\\,dx\\) regardless of which is on top.",
      "It must be zero.",
      "It equals \\(\\dfrac{f(a)-g(a)+f(b)-g(b)}{2}(b-a)\\)."
    ],
    correctAnswer: 0,
    hint: "Area is nonnegative; ensure you subtract in the correct order.",
    explanation: `<p>The geometric area is \\(\\int |\\text{top}-\\text{bottom}|\\). If you know which function is on top throughout, you can drop the absolute value by ordering appropriately.</p>`
  },

  // 24 — Position from acceleration (computational)
  {
    question: `<p>A particle has acceleration \\(a(t)=6t-6\\). Given \\(v(0)=4\\) and \\(s(0)=1\\), find \\(s(3)\\).</p>`,
    choices: ["\\(10\\)", "\\(12\\)", "\\(13\\)", "\\(15\\)"],
    correctAnswer: 2,
    hint: "Integrate acceleration to velocity, then velocity to position, using the initial conditions each time.",
    explanation: `<p>Integrate: \\(v(t)=3t^2-6t+C\\). With \\(v(0)=4\\) we get \\(C=4\\). Then \\(s(t)=t^3-3t^2+4t+C_2\\). With \\(s(0)=1\\), \\(C_2=1\\). Evaluate: \\(s(3)=27-27+12+1=13\\).</p>`
  },

  // 25 — Accumulation with piecewise rate (computational)
  {
    question: `<p>A tank is filled at \\(5\\) L/hr for \\(0\\le t\\le 4\\) and drained at \\(2\\) L/hr for \\(4\\le t\\le 10\\). If it initially contains \\(100\\) L, how much does it contain at \\(t=10\\)?</p>`,
    choices: ["\\(100\\)", "\\(108\\)", "\\(112\\)", "\\(120\\)"],
    correctAnswer: 1,
    hint: "Compute net change from each phase and add to the initial amount.",
    explanation: `<p>Added over \\([0,4]\\): \\(5\\cdot 4=20\\). Removed over \\([4,10]\\): \\(2\\cdot 6=12\\). Net change \\(+8\\). Final \\(=100+8=108\\).</p>`
  },

  // 26 — Volume with equilateral triangular cross-sections (computational)
  {
    question: `<p>The base is the semicircle \\(y=\\sqrt{4-x^2}\\) above the \\(x\\)-axis on \\([-2,2]\\). Cross-sections perpendicular to the \\(x\\)-axis are equilateral triangles with side length equal to the base’s vertical height. Find the volume.</p>`,
    choices: ["\\(\\tfrac{4\\sqrt{3}}{3}\\)", "\\(\\tfrac{8\\sqrt{3}}{3}\\)", "\\(4\\sqrt{3}\\)", "\\(\\tfrac{16\\sqrt{3}}{3}\\)"],
    correctAnswer: 1,
    hint: "Area of an equilateral triangle with side \\(s\\) is \\(\\tfrac{\\sqrt{3}}{4}s^2\\).",
    explanation: `<p>Side \\(s(x)=\\sqrt{4-x^2}\\). Area \\(=\\tfrac{\\sqrt{3}}{4}(4-x^2)\\). Volume \\(=\\int_{-2}^{2}\\tfrac{\\sqrt{3}}{4}(4-x^2)dx=\\tfrac{\\sqrt{3}}{4}\\big[4x-\\tfrac{x^3}{3}\\big]_{-2}^{2}=\\tfrac{\\sqrt{3}}{4}\\cdot\\tfrac{32}{3}=\\tfrac{8\\sqrt{3}}{3}\\).</p>`
  },

  // 27 — Net displacement vs. total distance (conceptual)
  {
    question: `<p>For differentiable velocity \\(v(t)\\) on \\([a,b]\\), which identities are correct?</p>`,
    choices: [
      "Net displacement \\(=\\displaystyle \\int_a^b v(t)\\,dt\\); total distance \\(=\\displaystyle \\int_a^b |v(t)|\\,dt\\).",
      "Net displacement \\(=\\displaystyle \\int_a^b |v(t)|\\,dt\\); total distance \\(=\\displaystyle \\int_a^b v(t)\\,dt\\).",
      "Both equal \\(\\displaystyle \\int_a^b v(t)\\,dt\\).",
      "Both equal \\(\\displaystyle \\int_a^b |v(t)|\\,dt\\)."
    ],
    correctAnswer: 0,
    hint: "One uses signed velocity; the other uses magnitude of velocity.",
    explanation: `<p>Net displacement accumulates signed changes (the simple integral). Total distance ignores direction (integral of the magnitude).</p>`
  },

  // 28 — Average value (computational IBP)
  {
    question: `<p>Find the average value of \\(f(x)=x e^{x}\\) on \\([0,1]\\).</p>`,
    choices: ["\\(e-1\\)", "\\(\\tfrac{e}{2}\\)", "\\(1\\)", "\\(\\tfrac{e-1}{2}\\)"],
    correctAnswer: 2,
    hint: "Evaluate \\(\\int_0^1 x e^{x}dx\\) (integration by parts) and divide by the interval length.",
    explanation: `<p>\\(\\int x e^x dx=e^x(x-1)+C\\). Evaluate: \\(e^x(x-1)\\big|_0^1= e(1-1) - (1)(0-1)=1\\). Average value \\(=\\dfrac{1}{1-0}\\cdot 1=1\\).</p>`
  },

  // 29 — Area by horizontal slices (computational)
  {
    question: `<p>Compute the area of the region between \\(x=y\\) and \\(x=y^2\\) for \\(0\\le y\\le 1\\).</p>`,
    choices: ["\\(\\tfrac{1}{6}\\)", "\\(\\tfrac{1}{3}\\)", "\\(\\tfrac{1}{2}\\)", "\\(\\tfrac{2}{3}\\)"],
    correctAnswer: 0,
    hint: "Right minus left with respect to \\(y\\).",
    explanation: `<p>Area \\(=\\int_0^1 (y-y^2)dy=\\big[\\tfrac{y^2}{2}-\\tfrac{y^3}{3}\\big]_0^1=\\tfrac{1}{2}-\\tfrac{1}{3}=\\tfrac{1}{6}\\).</p>`
  },

  // 30 — Washer about horizontal line for √x (computational)
  {
    question: `<p>Let \\(R\\) be the region under \\(y=\\sqrt{x}\\) on \\([0,9]\\). Rotate \\(R\\) about \\(y=3\\). What is the volume?</p>`,
    choices: ["\\(54\\pi\\)", "\\(45\\pi\\)", "\\(\\tfrac{81\\pi}{2}\\)", "\\(\\tfrac{135\\pi}{2}\\)"],
    correctAnswer: 3,
    hint: "Use washers: \\(R=3\\), \\(r=3-\\sqrt{x}\\).",
    explanation: `<p>\\(V=\\pi\\int_0^9\\big(9-(3-\\sqrt{x})^2\\big)dx=\\pi\\int_0^9 (6\\sqrt{x}-x)dx=\\pi\\big[4x^{3/2}-\\tfrac{x^2}{2}\\big]_0^9=\\pi(108-40.5)=\\tfrac{135\\pi}{2}\\).</p>`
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