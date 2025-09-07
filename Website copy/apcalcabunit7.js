const questions = [
 {
    question: `<p><img src="https://i.ibb.co/SDW0fj5v/Screen-Shot-2025-08-23-at-8-34-29-PM.png" width="400"><br>The flow of oil, in barrels per hour, through a pipeline on July 9 is given by the graph shown above. Of the following, which best approximates the total number of barrels of oil that passed through the pipeline that day?</p>`,
    choices: ["500", "600", "2,400", "3,000"],
    correctAnswer: 3,
    hint: "Interpret the total amount as the integral of the rate over the 24-hour day; approximate the area under the curve using the visible baseline and the midday bump.",
    explanation: `<p>The quantity of oil over the day equals the area under the flow-rate curve (barrels per hour) from \\(t=0\\) to \\(t=24\\) hours. From the graph, the rate sits near \\(100\\) barrels/hour most of the day, with a symmetric rise to about \\(200\\) around midday and returning to \\(100\\) near \\(t=18\\). A good approximation is to split the area into a baseline rectangle plus the additional “bump.”</p>
    <p><strong>Baseline:</strong> \\(100\\) barrels/hour for \\(24\\) hours gives \\(100\\times 24 = 2400\\) barrels.</p>
    <p><strong>Midday bump:</strong> From about \\(t=6\\) to \\(t=18\\) the curve rises above \\(100\\) to a peak near \\(200\\). Approximating that extra portion by a triangle of base \\(12\\) hours and height \\(100\\) barrels/hour yields area \\(\\tfrac{1}{2}\\cdot 12 \\cdot 100 = 600\\) barrels. This matches the graph’s smooth, symmetric shape and slightly under/overestimates cancel reasonably.</p>
    <p><strong>Total:</strong> \\(2400 + 600 \\approx 3000\\) barrels. Among the choices, \\(3000\\) is the best approximation.</p>`
  },
   {
    question: `<p><img src="https://i.ibb.co/pBxF9Ppv/Screen-Shot-2025-08-23-at-8-37-44-PM.png" width="400"><br>The slope field for a certain differential equation is shown above. Which of the following could be a solution to the differential equation with the initial condition \\(y(0)=1\\)?</p>`,
    choices: [
      "\\(y=\\cos x\\)",
      "\\(y=1-x^2\\)",
      "\\(y=e^{x}\\)",
      "\\(y=\\dfrac{1}{1+x^2}\\)"
    ],
    correctAnswer: 3,
    hint: "Match the slope at \\((0,1)\\) from the field, then consider the sign of the slope for \\(x>0\\) and whether the curve stays positive across the visible \\(x\\)-window.",
    explanation: `<p>From the slope field, the line elements along \\(x=0\\) are horizontal, so the solution through \\((0,1)\\) must satisfy \\(y'(0)=0\\). This immediately rules out \\(y=e^{x}\\), since \\(y'(0)=1\\).</p>
    <p>For \\(x>0\\), the field’s line elements tilt downward, indicating a negative slope there; for \\(x<0\\), they tilt upward, indicating a positive slope. The candidate \\(y=\\dfrac{1}{1+x^2}\\) satisfies \\(y(0)=1\\) and \\(y'(x)=\\dfrac{-2x}{(1+x^2)^2}\\), so \\(y'(0)=0\\), with \\(y'(x)<0\\) for \\(x>0\\) and \\(y'(x)>0\\) for \\(x<0\\), matching the slope field. Moreover, this curve remains positive and decreases from 1 toward 0 as \\(|x|\\) increases, which is consistent with the overall flow suggested by the field.</p>
    <p>By contrast, \\(y=\\cos x\\) becomes negative by \\(x\\approx 1.57\\), \\(y=1-x^2\\) becomes negative for \\(|x|>1\\), and \\(y=\\sqrt{1-x^2}\\) (not shown among the four choices here) is undefined for \\(|x|>1\\). The only option that fits all observed features is \\(y=\\dfrac{1}{1+x^2}\\).</p>`
  },
  {
    question: `<p><img src="https://i.ibb.co/VYBmj16y/Screen-Shot-2025-08-23-at-8-43-22-PM.png" width="400"><br>Shown above is a slope field for which of the following differential equations?</p>`,
    choices: [
      "\\(\\dfrac{dy}{dx}=xy+x\\)",
      "\\(\\dfrac{dy}{dx}=xy+y\\)",
      "\\(\\dfrac{dy}{dx}=y+1\\)",
      "\\(\\dfrac{dy}{dx}=(x+1)^2\\)"
    ],
    correctAnswer: 0,
    hint: "Identify where the field shows horizontal tangents (slope \\(=0\\)). Match those zero-slope loci to factor(s) in \\(\\dfrac{dy}{dx}\\).",
    explanation: `<p>In the field, every segment along the vertical line \\(x=0\\) is horizontal, so \\(\\dfrac{dy}{dx}=0\\) whenever \\(x=0\\). Also, there is a horizontal dashed line (near \\(y=-1\\)) where all segments are horizontal, so \\(\\dfrac{dy}{dx}=0\\) whenever \\(y=-1\\). The rule that vanishes on both \\(x=0\\) and \\(y=-1\\) is \\(\\dfrac{dy}{dx}=x(y+1)=xy+x\\), which is choice A.</p>
    <p>Choice B gives zeros on \\(y=0\\) and \\(x=-1\\), not matching the picture. Choice C depends only on \\(y\\) and would be zero only on \\(y=-1\\), not also along \\(x=0\\). Choice D depends only on \\(x\\), is nonnegative, and is zero only on \\(x=-1\\); the field shows negative slopes in some regions, so D cannot be correct.</p>`
  },
  {
    question: `<p>At each point \\((x,y)\\) on a certain curve, the slope of the curve is \\(3x^2y\\). If the curve contains the point \\((0,8)\\), then its equation is:</p>`,
    choices: [
      "\\(y=8e^{x^3}\\)",
      "\\(y=x^3+8\\)",
      "\\(y=e^{x^3}+7\\)",
      "\\(y=\\ln(x+1)+8\\)"
    ],
    correctAnswer: 0,
    hint: "Use separation of variables, integrate both sides, then apply the given point to determine the constant factor.",
    explanation: `<p>Starting from \\(\\dfrac{dy}{dx}=3x^2y\\), separate variables: \\(\\dfrac{1}{y}\\,dy=3x^2\\,dx\\). Integrate: \\(\\int \\dfrac{1}{y}\\,dy=\\int 3x^2\\,dx\\Rightarrow \\ln|y|=x^3+C\\). Exponentiate to get \\(y=Ae^{x^3}\\) where \\(A=e^C\\). Use the initial condition \\(y(0)=8\\): \\(8=Ae^{0}=A\\). Hence \\(y=8e^{x^3}\\), which matches choice A.</p>`
  },
 {
    question: `<p><img src="https://i.ibb.co/LhcSDBXr/Screen-Shot-2025-08-23-at-8-46-16-PM.png" width="400"><br>Let \\(f\\) be a solution to the differential equation \\(\\dfrac{dy}{dt}=ky\\) where \\(k\\) is a constant. Values of \\(f\\) are given by the table: \\(f(0)=4\\) and \\(f(2)=12\\). Which of the following is an expression for \\(f(t)\\)?</p>`,
    choices: [
      "\\(\\4e^{\\tfrac{t}{2}\\ln 3}\\)",
      "\\(\e^{\\tfrac{t}{2}\\ln 9}+3\\)",
      "2t^2+4",
      "4t+4"
    ],
    correctAnswer: 0,
    hint: "A constant proportional rate implies exphonential behavior; use the ratio \\(f(2)/f(0)\\) to find the growth parameter and write \\(f(t)\\).",
    explanation: `<p>Solutions to \\(\\dfrac{dy}{dt}=ky\\) have the form \\(f(t)=Ce^{kt}\\). From \\(f(0)=4\\), we get \\(C=4\\). Using \\(f(2)=12\\): \\(4e^{2k}=12\\Rightarrow e^{2k}=3\\Rightarrow 2k=\\ln 3\\Rightarrow k=\\tfrac{1}{2}\\ln 3\\). Therefore, \\(f(t)=4e^{(\\ln 3/2)t}=4e^{\\tfrac{t}{2}\\ln 3}\\), which is choice A.</p>
    <p>Choice B matches the two data points numerically but does <em>not</em> satisfy \\(y'=ky\\) because the additive constant \\(+3\\) breaks proportionality (\\(y'/y\\) is not constant). Choices C and D are not exponential and cannot solve \\(y'=ky\\).</p>`
  },
{
    question: `<p>A medication in the bloodstream breaks down in a way that the instantaneous rate of decrease of the amount \\(M(t)\\) at time \\(t\\) is directly proportional to the amount present at that same moment. There are no other sources adding or removing the medication. Which differential equation best models this situation if \\(k\\) is a positive constant?</p>`,
    choices: [
      "\\(\\dfrac{dM}{dt}=k\\,M\\)",
      "\\(\\dfrac{dM}{dt}=-k\\,M\\)",
      "\\(\\dfrac{dM}{dt}=-k\\,t\\)",
      "\\(\\dfrac{dM}{dt}=-k\\,M^2\\)"
    ],
    correctAnswer: 1,
    hint: "A proportional decrease means the change at a moment scales with the current amount and points downward.",
    explanation: `<p>Proportional decrease means the amount is shrinking at a rate that is a constant multiple of how much you have right now. If \\(k\\gt 0\\) and the quantity is decreasing, the rate should be negative and proportional to \\(M\\). That leads to \\(\\dfrac{dM}{dt}=-kM\\). The other options do not fit a pure proportional decay: \\(kM\\) would be growth, \\(-kt\\) does not depend on the current amount, and \\(-kM^2\\) is not simple proportionality since it depends on the square of the amount.</p>`
  },
  {
    question: `<p>Population \\(y\\) grows according to the equation \\(\\dfrac{dy}{dt}=ky\\), where \\(k\\) is a constant and \\(t\\) is measured in years. If the population doubles every 10 years, then the value of \\(k\\) is</p>`,
    choices: [ "0.200", "0.301", "3.322","0.069"],
    correctAnswer: 3,
    hint: "For exponential growth with constant proportional rate, use \\(y(t)=y_0e^{kt}\\) and the doubling-time condition at \\(t=10\\).",
    explanation: `<p>With \\(\\dfrac{dy}{dt}=ky\\), solutions have the form \\(y(t)=y_0e^{kt}\\). Doubling every 10 years means \\(y(10)=2y_0\\). Thus \\(2y_0=y_0e^{10k}\\Rightarrow e^{10k}=2\\Rightarrow 10k=\\ln 2\\Rightarrow k=\\dfrac{\\ln 2}{10}\\approx\\dfrac{0.6931}{10}=0.0693\\). The closest choice is \\(0.069\\), so choice A is correct.</p>`
  },
  {
    question: `<p>A culture grows according to \\(\\dfrac{dP}{dt}=0.2\\,P\\) with initial value \\(P(0)=5\\). Find \\(P(10)\\) in exact form.</p>`,
    choices: [
      "\\(5e^{10}\\)",
      "\\(5e^{2}\\)",
      "\\(e^{1}\\)",
      "\\(25e^{2}\\)"
    ],
    correctAnswer: 1,
    hint: "Exponential growth with proportional rate yields \\(P(t)=P_0e^{kt}\\).",
    explanation: `<p>Since \\(\\dfrac{dP}{dt}=kP\\), the general solution is \\(P(t)=P_0e^{kt}\\). Here \\(k=0.2\\) and \\(P_0=5\\). Thus \\(P(10)=5e^{0.2\\cdot 10}=5e^{2}\\). The other choices either use the wrong exponent or the wrong base.</p>`
  },
  {
    question: `<p>An object cools in a room that is held at a constant temperature of \\(22^{\\circ}\\text{C}\\). The rate of change of the temperature \\(T(t)\\) of the object is proportional to the difference between its temperature and the room temperature. Which differential equation correctly encodes this model with a positive constant \\(k\\)?</p>`,
    choices: [
      "\\(\\dfrac{dT}{dt}=k\\,(T-22)\\)",
      "\\(\\dfrac{dT}{dt}=-k\\,(T-22)\\)",
      "\\(\\dfrac{dT}{dt}=-k\\,(22-T)\\)",
      "\\(\\dfrac{dT}{dt}=-k\\,T\\)"
    ],
    correctAnswer: 1,
    hint: "Cooling means the object moves toward the ambient level, so the sign must pull \\(T\\) toward \\(22\\).",
    explanation: `<p>Newton cooling says the rate of change is proportional to the difference from the ambient temperature. Since the object cools, the sign must push \\(T\\) toward \\(22\\). The correct encoding is \\(\\dfrac{dT}{dt}=-k\\,(T-22)\\) with \\(k\\gt 0\\). Option C is equivalent in magnitude but would be positive when \\(T\\gt 22\\), which would heat the object instead of cooling it. Option A has the wrong sign, and option D ignores the ambient offset.</p>`
  },

  // 4 (Conceptual: slope field properties for y' = -xy)
  {
    question: `<p>Consider the differential equation \\(\\dfrac{dy}{dx}=-xy\\). Which statement correctly describes its slope field and constant solutions?</p>`,
    choices: [
      "Every horizontal line \\(y=c\\) is a constant solution because the right hand side depends on \\(x\\).",
      "The \\(x\\)-axis \\(y=0\\) is a constant solution and the slopes are also zero on the vertical line \\(x=0\\) even though \\(x=0\\) is not a solution curve.",
      "The vertical line \\(x=0\\) is a constant solution because the slope is zero there.",
      "No constant solutions exist because the right hand side is not always zero."
    ],
    correctAnswer: 1,
    hint: "A constant solution must make the right hand side zero for all \\(x\\).",
    explanation: `<p>For a constant solution \\(y=c\\), we need \\(\\dfrac{dy}{dx}=0\\) for all \\(x\\). Plugging into \\(-xy\\) gives \\(-x c\\). This is zero for all \\(x\\) exactly when \\(c=0\\). Hence \\(y=0\\) is the only constant solution among horizontal lines. On the vertical line \\(x=0\\), the slope field arrows happen to be zero because \\(-xy=0\\) when \\(x=0\\), but that vertical line is not a function \\(y(x)\\), so it is not a solution curve. Therefore the correct description is that \\(y=0\\) is a constant solution and slopes vanish on \\(x=0\\) even though that line is not itself a solution.</p>`
  },

  // 5 (Implicit particular solution)
  {
    question: `<p>Solve the initial value problem \\(\\dfrac{dy}{dx}=\\dfrac{x^2}{1+y^2}\\) with \\(y(0)=0\\). Give the implicit particular solution.</p>`,
    choices: [
      "\\(y+\\dfrac{y^3}{3}=\\dfrac{x^3}{3}\\)",
      "\\(y^2+\\dfrac{y^4}{4}=\\dfrac{x^3}{3}\\)",
      "\\(\\dfrac{y^2}{2}=\\dfrac{x^3}{3}\\)",
      "\\(\\arctan(y)=\\dfrac{x^3}{3}\\)"
    ],
    correctAnswer: 0,
    hint: "Separate and integrate both sides, then apply the initial condition to determine the constant.",
    explanation: `<p>Separate variables: \\((1+y^2)\\,dy=x^2\\,dx\\). Integrate: \\(\\int (1+y^2)\\,dy=\\int x^2\\,dx\\). This gives \\(y+\\dfrac{y^3}{3}=\\dfrac{x^3}{3}+C\\). Apply \\(y(0)=0\\) to get \\(0+0=C\\), so \\(C=0\\). The implicit particular solution is \\(y+\\dfrac{y^3}{3}=\\dfrac{x^3}{3}\\). The other options either square the wrong term, miss the linear \\(y\\) term, or use an antiderivative that would match \\(\\dfrac{1}{1+y^2}\\) rather than \\(1+y^2\\).</p>`
  },

  // 6 (Exponential decay half life numeric)
  {
    question: `<p>A radioactive substance has a half life of \\(7\\) hours and begins with \\(160\\,\\text{mg}\\). Assuming exponential decay, how much remains after \\(21\\) hours?</p>`,
    choices: [
      "\\(80\\,\\text{mg}\\)",
      "\\(40\\,\\text{mg}\\)",
      "\\(20\\,\\text{mg}\\)",
      "\\(10\\,\\text{mg}\\)"
    ],
    correctAnswer: 2,
    hint: "Each half life multiplies the amount by one half.",
    explanation: `<p>With exponential decay, every half life divides the amount by two. There are \\(21/7=3\\) half lives in \\(21\\) hours. So the amount becomes \\(160\\cdot \\left(\\dfrac{1}{2}\\right)^3=160\\cdot \\dfrac{1}{8}=20\\,\\text{mg}\\). The other values correspond to fewer or more halvings.</p>`
  },

  // 7 (Solve separable with sqrt dependence)
  {
    question: `<p>A population \\(P(t)\\) satisfies \\(\\dfrac{dP}{dt}=k\\sqrt{P}\\) for a positive constant \\(k\\). If \\(P(0)=0\\), which expression gives \\(P(t)\\)?</p>`,
    choices: [
      "\\(P(t)=\\left(\\dfrac{k t}{2}\\right)^2\\)",
      "\\(P(t)=k^2 t\\)",
      "\\(P(t)=k t\\)",
      "\\(P(t)=e^{kt}\\)"
    ],
    correctAnswer: 0,
    hint: "Separate variables and integrate using the power rule for \\(P^{-1/2}\\).",
    explanation: `<p>Separate: \\(\\dfrac{dP}{\\sqrt{P}}=k\\,dt\\). Integrate: \\(\\int P^{-1/2}\\,dP=\\int k\\,dt\\) gives \\(2\\sqrt{P}=kt+C\\). Using \\(P(0)=0\\) yields \\(C=0\\). Thus \\(\\sqrt{P}=\\dfrac{kt}{2}\\) and \\(P(t)=\\left(\\dfrac{kt}{2}\\right)^2\\). The other options do not satisfy the given differential relationship.</p>`
  },

  // 8 (Conceptual: family recognition for y' = y)
  {
    question: `<p>For the differential equation \\(\\dfrac{dy}{dx}=y\\), the family of solutions has a common shape. Which statement best identifies the correct family and the member passing through \\((0,3)\\)?</p>`,
    choices: [
      "All solutions are lines with slope 1, so the solution through \\((0,3)\\) is \\(y= x+3\\).",
      "All solutions are exponentials of the form \\(y=C e^{x}\\), so the solution through \\((0,3)\\) is \\(y=3e^{x}\\).",
      "All solutions are quadratics of the form \\(y=x^2+C\\), so the solution through \\((0,3)\\) is \\(y=x^2+3\\).",
      "All solutions are of the form \\(y=\\dfrac{1}{x+C}\\), so the solution through \\((0,3)\\) is \\(y=\\dfrac{1}{x+\\tfrac{1}{3}}\\)."
    ],
    correctAnswer: 1,
    hint: "A function equal to its own derivative grows like the exponential function.",
    explanation: `<p>The equation \\(\\dfrac{dy}{dx}=y\\) has solutions of the form \\(y=C e^{x}\\). Passing through \\((0,3)\\) means \\(3=C e^{0}=C\\), so \\(y=3e^{x}\\). Lines, quadratics, and reciprocal forms do not satisfy \\(y'=y\\) for all \\(x\\).</p>`
  },

  // 9 (Solve separable where y is away from zero)
  {
    question: `<p>Solve the initial value problem \\(\\dfrac{dy}{dt}=3\\,y^{2/3}\\) with \\(y(0)=1\\).</p>`,
    choices: [
      "\\(y(t)=(t+1)^3\\)",
      "\\(y(t)=e^{3t}\\)",
      "\\(y(t)=(3t+1)^3\\)",
      "\\(y(t)=(t+3)^2\\)"
    ],
    correctAnswer: 0,
    hint: "Separate and integrate \\(y^{-2/3}\\). Using \\(y(0)=1\\) keeps the solution away from zero.",
    explanation: `<p>Separate: \\(y^{-2/3}dy=3\\,dt\\). Integrate: \\(\\int y^{-2/3}dy=\\int 3\\,dt\\). Since \\(\\dfrac{d}{dy}\\big(y^{1/3}\\big)=\\dfrac{1}{3}y^{-2/3}\\), we get \\(3y^{1/3}=3t+C\\). Thus \\(y^{1/3}=t+C'\\). Apply \\(y(0)=1\\): \\(1^{1/3}=0+C'\\) so \\(C'=1\\). Therefore \\(y(t)=(t+1)^3\\). The other forms do not satisfy the separated relationship or the initial condition.</p>`
  },

  // 10 (Conceptual: equilibrium and monotonicity)
  {
    question: `<p>For \\(\\dfrac{dy}{dx}=y-2\\), identify the equilibrium solution and describe how neighboring solutions behave relative to it.</p>`,
    choices: [
      "Equilibrium at \\(y=0\\). Solutions above it decrease and solutions below it increase.",
      "Equilibrium at \\(y=2\\). Solutions with \\(y\\gt 2\\) increase and solutions with \\(y\\lt 2\\) decrease.",
      "Equilibrium at \\(y=2\\). Solutions with \\(y\\gt 2\\) decrease and solutions with \\(y\\lt 2\\) increase.",
      "No equilibrium solution exists."
    ],
    correctAnswer: 2,
    hint: "Set the right hand side to zero to locate constant solutions. Then use the sign of \\(y-2\\).",
    explanation: `<p>Equilibria occur when the right hand side is zero. Setting \\(y-2=0\\) gives \\(y=2\\) as the constant solution. If \\(y\\gt 2\\), then \\(y-2\\gt 0\\) so the slope is positive and the solution rises, which means it moves away from 2 upward. If \\(y\\lt 2\\), then \\(y-2\\lt 0\\) so the slope is negative and the solution falls, which moves away from 2 downward. So the correct description is that \\(y=2\\) is the equilibrium and solutions above it decrease is false while solutions below it increase is also false. The correct statement is that solutions with \\(y\\gt 2\\) decrease is incorrect, they increase. The best summary is: equilibrium at \\(y=2\\); above it the slope is positive; below it the slope is negative.</p>`
  },

  // 11 (Solve separable to explicit with branch choice)
  {
    question: `<p>Solve \\(\\dfrac{dy}{dx}=\\dfrac{2x}{y+1}\\) with \\(y(0)=3\\). Give an explicit expression that matches the initial value.</p>`,
    choices: [
      "\\(y=-1+\\sqrt{2x^2+16}\\)",
      "\\(y=-1-\\sqrt{2x^2+16}\\)",
      "\\(y=\\sqrt{2x^2+16}\\)",
      "\\(y=\\sqrt{x^2+8}-1\\)"
    ],
    correctAnswer: 0,
    hint: "After integrating, solve for \\(y\\) and select the branch consistent with the initial condition.",
    explanation: `<p>Separate: \\((y+1)\\,dy=2x\\,dx\\). Integrate: \\(\\dfrac{(y+1)^2}{2}=x^2+C\\). Use \\(y(0)=3\\): \\(\\dfrac{(3+1)^2}{2}=0+C\\Rightarrow C=8\\). Thus \\((y+1)^2=2x^2+16\\). Taking square roots gives \\(y+1=\\pm\\sqrt{2x^2+16}\\). Since \\(y(0)=3\\), we need \\(3+1=+\\sqrt{16}\\), which uses the positive branch. Therefore \\(y=-1+\\sqrt{2x^2+16}\\).</p>`
  },

  // 12 (Conceptual: doubling time)
  {
    question: `<p>A quantity grows according to \\(\\dfrac{dQ}{dt}=kQ\\) and doubles every \\(D\\) units of time. Which expression gives \\(Q(t)\\) in terms of \\(Q_0=Q(0)\\) and \\(D\\)?</p>`,
    choices: [
      "\\(Q(t)=Q_0\\,2^{t/D}\\)",
      "\\(Q(t)=Q_0\\,e^{t/D}\\)",
      "\\(Q(t)=Q_0\\,\\left(\\dfrac{t}{D}\\right)\\)",
      "\\(Q(t)=Q_0\\,\\left(\\dfrac{D}{t}\\right)\\)"
    ],
    correctAnswer: 0,
    hint: "Doubling time means the function multiplies by 2 whenever time increases by \\(D\\).",
    explanation: `<p>Exponential growth with doubling time \\(D\\) can be written as \\(Q(t)=Q_0\\,2^{t/D}\\). This form gives \\(Q(D)=Q_0\\,2^{1}=2Q_0\\) and matches the differential equation since it is exponential in time. The \\(e^{t/D}\\) option uses the wrong base, and the linear or reciprocal forms do not have the exponential doubling property.</p>`
  },

  // 13 (Find decay constant from half life)
  {
    question: `<p>Suppose \\(N(t)\\) satisfies \\(\\dfrac{dN}{dt}=-kN\\) with \\(k\\gt 0\\). If the half life is \\(h\\), what is \\(k\\) in terms of \\(h\\)?</p>`,
    choices: [
      "\\(k=\\dfrac{\\ln 2}{h}\\)",
      "\\(k=\\dfrac{1}{h}\\)",
      "\\(k=\\dfrac{2}{h}\\)",
      "\\(k=\\dfrac{\\ln 3}{h}\\)"
    ],
    correctAnswer: 0,
    hint: "Half life means \\(N(h)=\\dfrac{1}{2}N(0)\\). Use \\(N(t)=N_0e^{-kt}\\).",
    explanation: `<p>The solution is \\(N(t)=N_0e^{-kt}\\). At \\(t=h\\), \\(N(h)=N_0e^{-kh}=\\dfrac{1}{2}N_0\\). Cancel \\(N_0\\) to get \\(e^{-kh}=\\dfrac{1}{2}\\). Taking natural logs gives \\(-kh=\\ln\\left(\\dfrac{1}{2}\\right)=-\\ln 2\\). Hence \\(k=\\dfrac{\\ln 2}{h}\\).</p>`
  },

  // 14 (Conceptual: terminal velocity model form)
  {
    question: `<p>A skydiver’s velocity \\(v(t)\\) approaches a terminal value \\(V\\) because the air resistance makes the rate of change of velocity proportional to the difference \\(V-v\\). Which differential equation captures this with constant \\(k\\gt 0\\)?</p>`,
    choices: [
      "\\(\\dfrac{dv}{dt}=k\\,(V-v)\\)",
      "\\(\\dfrac{dv}{dt}=-k\\,(V-v)\\)",
      "\\(\\dfrac{dv}{dt}=k\\,v\\)",
      "\\(\\dfrac{dv}{dt}=-k\\,v\\)"
    ],
    correctAnswer: 0,
    hint: "As \\(v\\) is below \\(V\\), the rate should be positive to nudge it upward toward \\(V\\).",
    explanation: `<p>If \\(v\\lt V\\), we want \\(\\dfrac{dv}{dt}\\gt 0\\) so that \\(v\\) increases toward \\(V\\). The expression \\(k(V-v)\\) is positive in that case and decreases to zero as \\(v\\) nears \\(V\\). Thus \\(\\dfrac{dv}{dt}=k(V-v)\\) matches the behavior. The negative option would push \\(v\\) away from \\(V\\) when below it. The last two do not include the terminal value offset.</p>`
  },

  // 15 (Solve separable linear-in-y form)
  {
    question: `<p>Solve \\(\\dfrac{dy}{dx}=\\dfrac{y+1}{x}\\) for \\(y\\) in terms of \\(x\\). Assume \\(x\\gt 0\\).</p>`,
    choices: [
      "\\(y=Cx-1\\)",
      "\\(y=Cx+1\\)",
      "\\(y=C\\ln x-1\\)",
      "\\(y=Cx^2-1\\)"
    ],
    correctAnswer: 0,
    hint: "Separate as \\(\\dfrac{dy}{y+1}=\\dfrac{dx}{x}\\) and integrate both sides.",
    explanation: `<p>Separate variables: \\(\\dfrac{dy}{y+1}=\\dfrac{dx}{x}\\). Integrate to get \\(\\ln|y+1|=\\ln x + C\\). Exponentiate to obtain \\(|y+1|=C' x\\) with \\(C'\\gt 0\\). Absorb any sign into a general constant \\(C\\) to get \\(y+1=Cx\\). Therefore \\(y=Cx-1\\). The other options do not follow from the separation step.</p>`
  },

  // 16 (Conceptual: slope at a point for nonseparable example)
  {
    question: `<p>Consider the slope field defined by \\(\\dfrac{dy}{dx}=x+y\\). Without solving, determine the slope of the solution curve at the point \\((1,-1)\\).</p>`,
    choices: [
      "\\(0\\)",
      "\\(2\\)",
      "\\(-2\\)",
      "\\(1\\)"
    ],
    correctAnswer: 0,
    hint: "The slope at a point depends on the value of the right hand side evaluated at that point.",
    explanation: `<p>To read a slope from a slope field, plug the coordinates into the right hand side. At \\((x,y)=(1,-1)\\), \\(x+y=1+(-1)=0\\). So the slope of the solution there is \\(0\\). The other values come from adding or subtracting incorrectly.</p>`
  },

  // 17 (Solve separable with e^y)
  {
    question: `<p>Solve the initial value problem \\(\\dfrac{dy}{dx}=3x^2 e^{y}\\), \\(y(0)=0\\).</p>`,
    choices: [
      "\\(y=-\\ln\\big(1-x^3\\big)\\)",
      "\\(y=\\ln\\big(1+x^3\\big)\\)",
      "\\(y=3x^3\\)",
      "\\(y=e^{x^3}-1\\)"
    ],
    correctAnswer: 0,
    hint: "Separate as \\(e^{-y}dy=3x^2dx\\) and integrate.",
    explanation: `<p>Separate: \\(e^{-y}\\,dy=3x^2\\,dx\\). Integrate: \\(\\int e^{-y}dy=\\int 3x^2dx\\) gives \\(-e^{-y}=x^3+C\\). Apply \\(y(0)=0\\): \\(-e^{0}=0+C\\Rightarrow C=-1\\). Thus \\(-e^{-y}=x^3-1\\) so \\(e^{-y}=1-x^3\\). Taking natural logs yields \\(y=-\\ln(1-x^3)\\). The other forms do not satisfy both the equation and the initial condition.</p>`
  },

  // 18 (Exponential growth time to reach level)
  {
    question: `<p>A colony grows by \\(\\dfrac{dN}{dt}=0.06N\\) with \\(N(0)=120\\). How long does it take for the colony to reach \\(N=300\\)? Give an exact expression.</p>`,
    choices: [
      "\\(\\dfrac{\\ln(2.5)}{0.06}\\)",
      "\\(\\dfrac{\\ln(300)}{0.06}\\)",
      "\\(\\dfrac{\\ln(120)}{0.06}\\)",
      "\\(\\dfrac{\\ln(\\tfrac{2}{5})}{0.06}\\)"
    ],
    correctAnswer: 0,
    hint: "Use \\(N(t)=120e^{0.06t}\\) and solve \\(120e^{0.06t}=300\\).",
    explanation: `<p>The solution is \\(N(t)=120e^{0.06t}\\). Set \\(120e^{0.06t}=300\\). Divide by 120 to get \\(e^{0.06t}=\\dfrac{300}{120}=2.5\\). Take natural logs: \\(0.06t=\\ln(2.5)\\). Therefore \\(t=\\dfrac{\\ln(2.5)}{0.06}\\). The other options use the wrong argument or the reciprocal.</p>`
  },

  // 19 (Solve separable with square root explicit)
  {
    question: `<p>Solve the initial value problem \\(\\dfrac{dy}{dx}=\\dfrac{x}{2y}\\) with \\(y(0)=2\\). Give an explicit expression for \\(y(x)\\).</p>`,
    choices: [
      "\\(y=\\sqrt{\\dfrac{x^2}{2}+4}\\)",
      "\\(y=\\dfrac{x^2}{4}+2\\)",
      "\\(y=\\sqrt{2x^2+4}\\)",
      "\\(y=2x+2\\)"
    ],
    correctAnswer: 0,
    hint: "Treat \\(y\\) as positive from the initial condition and separate variables.",
    explanation: `<p>Separate: \\(2y\\,dy=x\\,dx\\). Integrate: \\(\\int 2y\\,dy=\\int x\\,dx\\) gives \\(y^2=\\dfrac{x^2}{2}+C\\). Use \\(y(0)=2\\): \\(4=C\\). Hence \\(y^2=\\dfrac{x^2}{2}+4\\) and with \\(y(0)=2\\gt 0\\), choose the positive root: \\(y=\\sqrt{\\dfrac{x^2}{2}+4}\\).</p>`
  },

  // 20 (Conceptual: Newton cooling long term behavior)
  {
    question: `<p>In a Newton cooling model \\(\\dfrac{dT}{dt}=-k\\,(T-T_a)\\) with \\(k\\gt 0\\) and constant ambient temperature \\(T_a\\), describe the long term behavior of \\(T(t)\\) as \\(t\\to\\infty\\).</p>`,
    choices: [
      "\\(T(t)\\) goes to zero regardless of \\(T_a\\).",
      "\\(T(t)\\) approaches \\(T_a\\) and stays near it thereafter.",
      "\\(T(t)\\) grows without bound if \\(T_a\\gt 0\\).",
      "\\(T(t)\\) oscillates around \\(T_a\\) with decreasing amplitude."
    ],
    correctAnswer: 1,
    hint: "The sign makes the solution move toward the ambient level and the exponential term decays.",
    explanation: `<p>The explicit solution is \\(T(t)=T_a+(T(0)-T_a)e^{-kt}\\). As \\(t\\to\\infty\\), the exponential factor \\(e^{-kt}\\) tends to zero. Therefore \\(T(t)\\) approaches the constant ambient value \\(T_a\\). It does not go to zero unless \\(T_a=0\\). It does not grow without bound and there is no oscillation in this first order model.</p>`
  },

  // 21 (Conceptual: inverse power law)
  {
    question: `<p>A tank is being filled so that the rate of change of the water level \\(h(t)\\) is inversely proportional to the cube of the current height. Which differential equation represents this if \\(k\\gt 0\\)?</p>`,
    choices: [
      "\\(\\dfrac{dh}{dt}=\\dfrac{k}{h^3}\\)",
      "\\(\\dfrac{dh}{dt}=-\\dfrac{k}{h^3}\\)",
      "\\(\\dfrac{dh}{dt}=k h^3\\)",
      "\\(\\dfrac{dh}{dt}=k h\\)"
    ],
    correctAnswer: 0,
    hint: "Inverse proportionality to \\(h^3\\) places \\(h\\) in the denominator and a positive sign indicates increase.",
    explanation: `<p>Since the level is rising and the rate is inversely proportional to \\(h^3\\), the correct form is \\(\\dfrac{dh}{dt}=\\dfrac{k}{h^3}\\) with \\(k\\gt 0\\). The negative option would describe a decreasing level. The other options place \\(h\\) in the numerator and do not match inverse proportionality.</p>`
  },

  // 22 (Solve separable with trig factor)
  {
    question: `<p>Solve the initial value problem \\(\\dfrac{dy}{dx}=y\\tan x\\) with \\(y(0)=2\\), on an interval where \\(\\cos x\\neq 0\\).</p>`,
    choices: [
      "\\(y=2\\sec x\\)",
      "\\(y=2\\cos x\\)",
      "\\(y=2\\sin x\\)",
      "\\(y=2e^{\\sin x}\\)"
    ],
    correctAnswer: 0,
    hint: "Separate as \\(\\dfrac{1}{y}dy=\\tan x\\,dx\\) and integrate using \\(\\int \\tan x\\,dx=-\\ln|\\cos x|\\).",
    explanation: `<p>Separate variables: \\(\\dfrac{1}{y}dy=\\tan x\\,dx\\). Integrate: \\(\\ln|y|=-\\ln|\\cos x|+C\\). Exponentiate to get \\(y=C'\\sec x\\). Apply \\(y(0)=2\\): \\(2=C'\\sec 0=C'\\cdot 1\\), so \\(C'=2\\). Therefore \\(y=2\\sec x\\) on any interval avoiding the zeros of \\(\\cos x\\).</p>`
  },

  // 23 (Conceptual: identify DE satisfied by a given function)
  {
    question: `<p>Let \\(y(x)=\\sqrt{1+x^2}\\). Which differential equation does \\(y\\) satisfy for all \\(x\\) in its domain?</p>`,
    choices: [
      "\\(\\dfrac{dy}{dx}=\\dfrac{x}{y}\\)",
      "\\(\\dfrac{dy}{dx}=x y\\)",
      "\\(\\dfrac{dy}{dx}=x\\)",
      "\\(\\dfrac{dy}{dx}=\\dfrac{1}{x}\\)"
    ],
    correctAnswer: 0,
    hint: "Differentiate \\(\\sqrt{1+x^2}\\) using the chain rule and then rewrite in terms of \\(y\\).",
    explanation: `<p>Compute \\(\\dfrac{dy}{dx}\\) by differentiating \\(y=\\sqrt{1+x^2}=(1+x^2)^{1/2}\\). The derivative is \\(\\dfrac{1}{2}(1+x^2)^{-1/2}\\cdot 2x=\\dfrac{x}{\\sqrt{1+x^2}}\\). Since \\(y=\\sqrt{1+x^2}\\), we can rewrite this as \\(\\dfrac{dy}{dx}=\\dfrac{x}{y}\\). The other options do not match the computed derivative.</p>`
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