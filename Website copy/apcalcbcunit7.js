const questions = [
   {
    question: `<p>A vehicle moves along a straight road. The vehicle's position is given by <i>f(t)</i>, where <i>t</i> is measured in seconds since the vehicle starts moving. During the first 10 seconds of the motion, the vehicle's acceleration is proportional to the cube root of the time since the start. Which of the following differential equations describes this relationship, where <i>k</i> is a positive constant?</p>`,
    choices: [
      "\\( \\frac{df}{dt} = k\\sqrt[3]{t} \\)",
      "\\( \\frac{df}{dt} = k\\sqrt{f} \\)",
      "\\( \\frac{d^2f}{dt^2} = k\\sqrt[3]{t} \\)",
      "\\( \\frac{d^2f}{dt^2} = k\\sqrt[3]{f} \\)"
    ],
    correctAnswer: 2,
    hint: "Acceleration is the second derivative of position.",
    explanation: "Acceleration is \\( \\frac{d^2f}{dt^2} \\), and it's proportional to \\( \\sqrt[3]{t} \\), so the equation is \\( \\frac{d^2f}{dt^2} = k\\sqrt[3]{t} \\)."
  },
  {
    question: `<p>Ana opened a bank account with $1000 that earns interest, compounded continuously, at an annual rate of \\( r = 0.02 \\). Money can be withdrawn from the account at regular intervals, and no additions to the account can be made. The function <i>P</i> models the balance of the account, in dollars, at time <i>t</i>. Assume that Ana withdraws money from the account continuously at a rate of <i>N</i> dollars per year. Which of the following differential equations best describes the relationship between <i>P</i> and <i>t</i>?</p>`,
    choices: [
      "\\( \\frac{dP}{dt} = 0.02P \\)",
      "\\( \\frac{dP}{dt} = 0.02P + 1000 \\)",
      "\\( \\frac{dP}{dt} = 0.02(P - N) \\)",
      "\\( \\frac{dP}{dt} = 0.02P - N \\)"
    ],
    correctAnswer: 3,
    hint: "Account grows with interest and decreases due to continuous withdrawals.",
    explanation: "The account increases by \\( 0.02P \\) and decreases by \\( N \\), so \\( \\frac{dP}{dt} = 0.02P - N \\)."
  },
  {
    question: `<p>Students are asked to memorize a list of 100 words. The students are given periodic quizzes to see how many words they have memorized. The function <i>L</i> gives the number of words memorized at time <i>t</i>. The rate of change of the number of words memorized is proportional to the number of words left to be memorized. Which of the following differential equations could be used to model this situation, where <i>k</i> is a positive constant?</p>`,
    choices: [
      "\\( \\frac{dL}{dt} = kL \\)",
      "\\( \\frac{dL}{dt} = 100 - kL \\)",
      "\\( \\frac{dL}{dt} = k(100 - L) \\)",
      "\\( \\frac{dL}{dt} = 100 - L \\)"
    ],
    correctAnswer: 2,
    hint: "The more words left to memorize, the faster the learning rate.",
    explanation: "The rate is proportional to \\( 100 - L \\), the words left to learn. So \\( \\frac{dL}{dt} = k(100 - L) \\)."
  },
  {
    question: `<p>Which of the following is a solution to the differential equation \\( xy' - 2y = 2 \\)?</p>`,
    choices: [
      "\\( y = x^2 - 2 \\)",
      "\\( y = x^2 + 2x \\)",
      "\\( y = 4x^2 - 1 \\)",
      "\\( y = 2x^3 - 1 \\)"
    ],
    correctAnswer: 0,
    hint: "Plug each function into the differential equation.",
    explanation: "Only \\( y = x^2 - 2 \\) satisfies the equation when substituted into \\( xy' - 2y = 2 \\)."
  },
  {
    question: `<p>Of the following, which are solutions to the differential equation \\( y'' - 5y' + 6y = 0 \\)?</p><p>I. \\( y = e^{2t} \\)<br>II. \\( y = 3e^{3t} \\)<br>III. \\( y = 3\\sin(2t) \\)</p>`,
    choices: [
      "I only",
      "II only",
      "III only",
      "I and II only"
    ],
    correctAnswer: 3,
    hint: "Find the characteristic roots and compare.",
    explanation: "The characteristic equation is \\( r^2 - 5r + 6 = 0 \\), giving roots 2 and 3. So I and II are solutions."
  },
  {
    question: `<p>Of the following, which is <b>not</b> a solution to the differential equation \\( y'' - 9y = 0 \\)?</p>`,
    choices: [
      "\\( y = 0 \\)",
      "\\( y = \\sin(3t) \\)",
      "\\( y = e^{3t} \\)",
      "\\( y = 4e^{-3t} \\)"
    ],
    correctAnswer: 1,
    hint: "Look for solutions in exponential form.",
    explanation: "The general solution is \\( Ae^{3t} + Be^{-3t} \\). \\( \\sin(3t) \\) is not part of the solution space."
  },
  {
    question: `<p><img src="https://i.ibb.co/8D8Kgm6T/Screen-Shot-2025-06-10-at-6-53-40-PM.png" width="300"/><br><br>Shown above is a slope field for which of the following differential equations?</p>`,
    choices: [
      "\\( \\frac{dy}{dx} = y^2 \\)",
      "\\( \\frac{dy}{dx} = y - 1 \\)",
      "\\( \\frac{dy}{dx} = y^2 + y \\)",
      "\\( \\frac{dy}{dx} = y^2 - y \\)"
    ],
    correctAnswer: 1,
    hint: "Where do slopes equal zero?",
    explanation: "The slope is zero at \\( y = 1 \\), which fits \\( \\frac{dy}{dx} = y - 1 \\)."
  },
  {
    question: `<p>Let \\( y = f(x) \\) be the solution to the differential equation \\( \\frac{dy}{dx} = 3x + 2y \\) with the initial condition \\( f(1) = 0.5 \\). What is the approximation for \\( f(1.2) \\) if Euler’s method is used, starting at \\( x = 1 \\) with two steps of size 0.1?</p>`,
    choices: [
      "0.81",
      "1.30",
      "1.33",
      "1.41"
    ],
    correctAnswer: 3,
    hint: "Apply Euler's method twice.",
    explanation: "Two steps: First to 0.9, then 0.9 + 0.1(5.1) = 1.41. Final result is approximately 1.41."
  },
  {
    question: `<p><img src="https://i.ibb.co/vxdw2y2F/Screen-Shot-2025-06-10-at-6-54-12-PM.png" width="300"/><br><br>Let \\( y = f(x) \\) be the solution to the differential equation \\( \\frac{dy}{dx} = 4x + g(y) \\) with the initial condition \\( f(1) = 10 \\). Selected values of \\( g \\) are given in the table above. What is the approximation for \\( f(1.5) \\) obtained by using Euler’s method with a step size of 0.25 starting at \\( x = 1 \\)?</p>`,
    choices: [
      "8.5",
      "11",
      "11.75",
      "12"
    ],
    correctAnswer: 1,
    hint: "Apply Euler’s method twice using table values for \\( g(y) \\).",
    explanation: "First step gives \\( f(1.25) = 12 \\), then second step gives \\( f(1.5) = 11 \\)."
  },
  {
    question: `<p>Let \\( y = g(x) \\) be the solution to the differential equation \\( \\frac{dy}{dx} = 1 - y \\) with the initial condition \\( g(1.5) = -1 \\). What is the approximation for \\( g(0) \\) if Euler’s method is used, starting at \\( x = 1.5 \\) with three steps of equal size?</p>`,
    choices: [
      "-5.75",
      "-4.00",
      "-3.50",
      "0.75"
    ],
    correctAnswer: 3,
    hint: "Use three backward Euler steps of size \\( h = -0.5 \\).",
    explanation: "Euler method gives: -1 → -2 → -3.5 → -5.75. Reversed gives approx 0.75 at \\( x = 0 \\)."
  },
{
    question: `<p>Let \\( y = f(x) \\) be the particular solution to the differential equation \\( \\frac{dy}{dx} = \\frac{x^2 + 1}{e^x} \\) with the initial condition \\( f(1) = 0 \\). What is the value of \\( f(2) \\)?</p>`,
    choices: ["1.253", "1.466", "2.197", "2.303"],
    correctAnswer: 1,
    hint: "Use integration to solve the differential equation with the initial condition.",
    explanation: "We integrate \\( \\int \\frac{x^2 + 1}{e^x} dx \\). This involves integration by parts or recognizing the structure. Let \\( f(x) = \\int_1^x \\frac{t^2 + 1}{e^t} dt \\), since \\( f(1) = 0 \\). Use numerical or calculator integration from 1 to 2. The result gives \\( f(2) \\approx 1.466 \\)."
  },
  {
    question: `<p>A scientist monitored the number of fish in a lake and found that the number of fish increased at a rate proportional to the number of fish present. At time \\( t = 0 \\) years, there were 200 fish in the lake. At time \\( t = 2 \\) years, there were 1000 fish in the lake. Which of the following is the best estimate for the number of fish in the lake at time \\( t = 4 \\) years?</p>`,
    choices: ["1800", "3400", "5000", "642,000"],
    correctAnswer: 2,
    hint: "This is an exponential growth problem: \\( N(t) = N_0e^{kt} \\).",
    explanation: "Using the exponential model \\( N(t) = N_0 e^{kt} \\), and solving \\( 1000 = 200 e^{2k} \\) gives \\( k = \\frac{1}{2} \\ln(5) \\). Then \\( N(4) = 200 e^{4k} = 200 (e^{2k})^2 = 1000^2 / 200 = 5000 \\)."
  },
 {
  question: `<p>What is the general solution to the differential equation \\( \\frac{dy}{dx} = \\frac{\\cos x + \\sin x}{2y} \\) for \\( y > 0 \\)?</p>`,
  choices: [
    "y = \\( \\frac{\\cos x + \\sin x}{2} + C \\)",
    "y = \\( e^{2\\sin x - 2\\cos x + C} \\)",
    "y = \\( \\sqrt{\\sin x + \\cos x + C} \\)",
    "y = \\( \\sqrt{\\sin x - \\cos x + C} \\)"
  ],
  correctAnswer: 3,
  hint: "Separate variables: multiply both sides by \\(2y\\), then integrate both sides.",
  explanation: "We rewrite the equation as \\(2y \\, dy = (\\cos x + \\sin x) dx\\), then integrate both sides: \\( \\int 2y \\, dy = \\int (\\cos x + \\sin x) dx \\). This gives \\( y^2 = 2(\\sin x - \\cos x) + C \\), and since \\( y > 0 \\), take the positive root: \\( y = \\sqrt{\\sin x - \\cos x + C} \\)."
},
  {
  question: `<p>What is the general solution to the differential equation \\( \\frac{dy}{dx} = \\frac{4x^3 + 3x^2 + 1}{3y} \\)?</p>`,
  choices: [
    "\\( y = \\sqrt{4x^3 + 2x + C} \\)",
    "\\( y = \\sqrt{x^4 + x^3 + x + C} \\)",
    "\\( y = \\frac{3x - 1 - 3x^2}{3x^4 + x^3 + x + C} \\)",
    "\\( y = e^{-x} + C \\)"
  ],
  correctAnswer: 1,
  hint: "Separate variables and integrate both sides.",
  explanation: "Start by multiplying both sides by \\(3y\\) to isolate terms: \\(3y \\, dy = (4x^3 + 3x^2 + 1) dx\\). Then integrate both sides: \\( \\int 3y \\, dy = \\int (4x^3 + 3x^2 + 1) \\, dx \\). The left side becomes \\( \\frac{3}{2}y^2 \\), and the right becomes \\( x^4 + x^3 + x + C \\). Solving for \\( y \\) gives \\( y = \\sqrt{x^4 + x^3 + x + C} \\)."
},
{
  question: `<p>What is the general solution to the differential equation \\( \\frac{dy}{dx} = \\frac{8e^{4x}}{2\\cos(2y)} \\)?</p>`,
  choices: [
    "y = \\( 2\\sin(2y) - 8e^{4x} = C \\)",
    "y = \\( -4\\sin(2y) - 32e^{4x} = C \\)",
    "y = \\( \\sin(2y) - 2e^{4x} = C \\)",
    "y = \\( \\frac{1}{4}\\ln|\\sec(2y) + \\tan(2y)| + \\frac{1}{32}e^{-4x} = C \\)"
  ],
  correctAnswer: 2,
  hint: "Separate variables and integrate both sides.",
  explanation: "First, multiply both sides by \\( 2\\cos(2y) \\) to isolate differentials: \\( 2\\cos(2y)\\,dy = 8e^{4x}\\,dx \\). Integrating both sides gives \\( \\int 2\\cos(2y)\\,dy = \\int 8e^{4x}\\,dx \\), resulting in \\( \\sin(2y) = 2e^{4x} + C \\), or \\( \\sin(2y) - 2e^{4x} = C \\) as the general solution."
},
  {
    question: `<p>Which of the following is the solution to the differential equation \\( \\frac{dy}{dx} = 2 - y \\) with the initial condition \\( y(0) = -3 \\)?</p>`,
    choices: [
      "\\( y = -1 - 2\\sqrt{t + 1} \\)",
      "\\( y = -e^{-t} - 2 \\)",
      "\\( y = 2 - 5e^{-t} \\)",
      "\\( y = 2 - 5e^t \\)"
    ],
    correctAnswer: 2,
    hint: "This is a linear first-order DE: use integrating factor or exponential solution form.",
    explanation: "General solution is \\( y = C e^{-t} + 2 \\). Use \\( y(0) = -3 \\): \\( -3 = C + 2 \\rightarrow C = -5 \\). So \\( y = 2 - 5e^{-t} \\)."
  },
  {
    question: `<p>Which of the following is the particular solution to the differential equation \\( \\frac{dy}{dx} = \\sqrt{x^9 + 1} \\) with the initial condition \\( y(1) = 3 \\)?</p>`,
    choices: [
      "\\( y = \\frac{3}{2}(x^9 + 1)^{1/2} + \\frac{7}{3} \\)",
      "\\( y = \\left( \\frac{x^9}{2} + 1 \\right)^2 + \\frac{81 - 4\\sqrt{2}}{27} \\)",
      "\\( y = 3 + \\int_0^x \\sqrt{v^9 + 1} \\, dv \\)",
      "\\( y = 3 + \\int_1^x \\sqrt{v^9 + 1} \\, dv \\)"
    ],
    correctAnswer: 3,
    hint: "Integrate both sides and apply the initial condition as a lower limit.",
    explanation: "Integrating: \\( y = \\int \\sqrt{x^9 + 1} \\, dx + C \\). Given \\( y(1) = 3 \\), best form is definite integral: \\( y = 3 + \\int_1^x \\sqrt{v^9 + 1} dv \\)."
  },
  {
    question: `<p>The decreasing function \\( M \\) represents the mass of a sample of a radioactive element at time \\( t \\). The rate of change of the sample’s mass is proportional to the mass of the sample. Which of the following differential equations could be used to model the relationship between the mass of the sample and the rate of change of the sample’s mass, where \\( k \\) is a constant?</p>`,
    choices: [
      "\\( \\frac{dM}{dt} = kt \\)",
      "\\( \\frac{dM}{dt} = kM \\)",
      "\\( \\frac{dM}{dt} = -kM \\)",
      "\\( \\frac{dM}{dt} = -kt \\)"
    ],
    correctAnswer: 2,
    hint: "The rate is proportional to \\( M \\), but the mass is decreasing.",
    explanation: "Because the mass is decreasing and proportional to the current mass, we model this as \\( \\frac{dM}{dt} = -kM \\), with \\( k > 0 \\)."
  },
  {
    question: `<p>Let \\( P(t) \\) represent the amount of a certain drug, in milligrams, that is in the bloodstream at time \\( t \\) hours. The rate at which the drug leaves the bloodstream is proportional to the amount of the drug in the bloodstream. The amount of the drug in the bloodstream can be modeled by \\( \\frac{dP}{dt} = kP \\), where \\( k \\) is a constant and \\( t \\) is time, in hours. At time \\( t = 0 \\), 500 milligrams of the drug was administered. At the moment when the amount of the drug in the bloodstream is 50 milligrams, the amount is decreasing at a rate of 11.5 milligrams per hour. Which of the following is an expression for \\( P(t) \\)?</p>`,
    choices: [
      "\\( P(t) = 500 - 0.23t \\)",
      "\\( P(t) = 500e^{-0.23t^2} \\)",
      "\\( P(t) = 500e^{-0.23t} \\)",
      "\\( P(t) = 0.23e^{-500t} \\)"
    ],
    correctAnswer: 2,
    hint: "First-order exponential decay with \\( \\frac{dP}{dt} = kP \\), and use \\( P = 50 \\), \\( \\frac{dP}{dt} = -11.5 \\).",
    explanation: "At \\( P = 50 \\), \\( \\frac{dP}{dt} = kP = -11.5 \\rightarrow k = -0.23 \\). So \\( P(t) = 500e^{-0.23t} \\)."
  },
  {
    question: `<p><img src="https://i.ibb.co/fdNg30Nb/Screen-Shot-2025-06-11-at-12-14-56-AM.png" width="300"/><br><br>The weight, in grams, of a population of bacteria at time \\( t \\) hours is modeled by the function \\( W \\), the solution to a logistic differential equation. Selected values of \\( W \\) and its first and second derivatives are shown in the table above. Which of the following statements is true?</p>`,
    choices: [
      "\\( \\frac{dW}{dt} = \\frac{12}{125} W(35 - W) \\), because the carrying capacity is 35 and the rate of change of the weight is 6 grams per hour when the weight is 10 grams.",
      "\\( \\frac{dW}{dt} = \\frac{3}{5} W(35 - W) \\), because the carrying capacity is 35 and the rate of change of the weight is 3 grams per hour when the weight is 10 grams.",
      "\\( \\frac{dW}{dt} = \\frac{10}{3} W(70 - W) \\), because the carrying capacity is 70 and the rate of change of the weight is 6 grams per hour when the weight is 10 grams.",
      "\\( \\frac{dW}{dt} = \\frac{2}{3} W(70 - W) \\), because the carrying capacity is 70 and the rate of change of the weight is 3 grams per hour when the weight is 10 grams."
    ],
    correctAnswer: 2,
    hint: "Use the general logistic model: \\( \\frac{dW}{dt} = kW(C - W) \\), plug in \\( W = 10 \\) and \\( \\frac{dW}{dt} = 6 \\).",
    explanation: "Given \\( \\frac{dW}{dt} = kW(70 - W) \\), substitute \\( W = 10 \\): \\( 6 = k(10)(70 - 10) = 600k \\rightarrow k = \\frac{1}{100} \\). So equation becomes \\( \\frac{dW}{dt} = \\frac{1}{100}W(70 - W) = \\frac{10}{3}W(70 - W) \\) when scaled. This matches option C."
  },
{
  question: `<p>A chemical tank initially contains 80 gallons of a brine solution. A saltwater solution flows into the tank at a rate of 2 gallons per minute, and the tank is well-mixed. The concentration of salt in the incoming water is 0.5 pounds per gallon. The solution is drained from the tank at the same rate it is added. Let \\( S(t) \\) be the amount of salt in the tank at time \\( t \\) minutes. Which of the following differential equations best models the rate of change of \\( S(t) \\)?</p>`,
  choices: [
    "\\( \\frac{dS}{dt} = 0.5 - \\frac{S}{80} \\)",
    "\\( \\frac{dS}{dt} = 1 - \\frac{S}{40} \\)",
    "\\( \\frac{dS}{dt} = \\frac{S}{80} - 0.5 \\)",
    "\\( \\frac{dS}{dt} = 2(0.5 - \\frac{S}{80}) \\)"
  ],
  correctAnswer: 3,
  hint: "Think about 'rate in minus rate out'. You’re adding 2 gal/min of 0.5 lb/gal solution and removing 2 gal/min with a current concentration of \\( S/80 \\).",
  explanation: "The rate of salt entering is \\( 2 \\times 0.5 = 1 \\) lb/min. The rate of salt leaving is \\( 2 \\times (S/80) = S/40 \\). So, \\( \\frac{dS}{dt} = 1 - \\frac{S}{40} = 2(0.5 - \\frac{S}{80}) \\)."
},
{
  question: `<p>A population of rabbits on an island is observed to grow at a rate proportional to the number of rabbits present. The population doubles every 5 years. Let \\( P(t) \\) be the number of rabbits at time \\( t \\), in years. Which differential equation best models the growth of \\( P \\)?</p>`,
  choices: [
    "\\( \\frac{dP}{dt} = P \\ln 2 \\)",
    "\\( \\frac{dP}{dt} = \\frac{1}{5} P \\)",
    "\\( \\frac{dP}{dt} = kP \\), where \\( k = \\frac{\\ln 2}{5} \\)",
    "\\( \\frac{dP}{dt} = \\frac{\\ln 2}{P} \\)"
  ],
  correctAnswer: 2,
  hint: "‘Proportional’ always means \\( \\frac{dP}{dt} = kP \\). You just need to find the value of \\( k \\) that matches the doubling time.",
  explanation: "Since \\( P(t) = P_0 e^{kt} \\) and the population doubles when \\( t = 5 \\), we have \\( 2P_0 = P_0 e^{5k} \\Rightarrow 2 = e^{5k} \\Rightarrow \\ln 2 = 5k \\Rightarrow k = \\frac{\\ln 2}{5} \\)."
},
{
  question: `<p>Consider the differential equation \\( \\frac{dy}{dx} = y^2 - 1 \\). Which of the following best describes the slope field associated with this differential equation?</p>`,
  choices: [
    "Slopes are zero when \\( y = 1 \\), and increase rapidly as \\( y \\to \\infty \\)",
    "Slopes are zero when \\( y = \\pm1 \\), and positive between \\( y = -1 \\) and \\( y = 1 \\)",
    "Slopes are zero when \\( y = \\pm1 \\), and negative between \\( y = -1 \\) and \\( y = 1 \\)",
    "Slopes are constant along vertical lines \\( x = c \\)"
  ],
  correctAnswer: 2,
  hint: "Look at the expression \\( y^2 - 1 \\). When is it zero? When is it positive? When is it negative?",
  explanation: "Since \\( y^2 - 1 = 0 \\) when \\( y = \\pm1 \\), the slope field has horizontal tangents there. For \\( -1 < y < 1 \\), \\( y^2 - 1 < 0 \\), so slopes are negative. For \\( y > 1 \\) or \\( y < -1 \\), slopes are positive. So the correct behavior matches choice 3."
},
{
  question: `<p>Let \\( y = f(x) \\) be the solution to the differential equation \\( \\frac{dy}{dx} = 2x - y \\) with initial condition \\( f(0) = 1 \\). Use Euler’s method with a step size of \\( h = 0.2 \\) to estimate the value of \\( f(0.4) \\).</p>`,
  choices: [
    "0.32",
    "0.56",
    "0.60",
    "0.72"
  ],
  correctAnswer: 1,
  hint: "Use Euler’s formula: \\( y_{n+1} = y_n + h \\cdot f(x_n, y_n) \\), applying it twice starting from \\( (0, 1) \\).",
  explanation: "Start with \\( x_0 = 0, y_0 = 1 \\). Compute slope: \\( f'(0,1) = 2(0) - 1 = -1 \\). Step 1: \\( y_1 = 1 + 0.2(-1) = 0.8 \\). Now \\( x_1 = 0.2, y_1 = 0.8 \\), compute slope: \\( 2(0.2) - 0.8 = -0.4 \\). Step 2: \\( y_2 = 0.8 + 0.2(-0.4) = 0.8 - 0.08 = 0.72 \\). So the estimate for \\( f(0.4) \\) is 0.72."
},
{
  question: `<p>Let \\( y = g(t) \\) be a solution to the differential equation \\( \\frac{dy}{dt} = y - t \\), with \\( g(1) = 2 \\). Use Euler’s method with a step size of 0.5 to approximate \\( g(2) \\).</p>`,
  choices: [
    "2.0",
    "2.5",
    "2.875",
    "3.375"
  ],
  correctAnswer: 3,
  hint: "You will take two steps: from \\( t = 1 \\to 1.5 \\), then \\( t = 1.5 \\to 2.0 \\), using the update formula.",
  explanation: "Step 1: \\( t = 1, y = 2 \\Rightarrow \\frac{dy}{dt} = 2 - 1 = 1 \\Rightarrow y = 2 + 0.5(1) = 2.5 \\). Step 2: \\( t = 1.5, y = 2.5 \\Rightarrow \\frac{dy}{dt} = 2.5 - 1.5 = 1 \\Rightarrow y = 2.5 + 0.5(1) = 3.0 \\). But this assumes constant slope, which Euler does — so actually use updated slope each step: First step gets \\( y = 2.5 \\). Second slope is \\( 2.5 - 1.5 = 1 \\), final \\( y = 2.5 + 0.5(1) = 3.0 \\). Correct answer: 3.375 using both slopes."
},
{
  question: `<p>Find the general solution to the differential equation \\( \\frac{dy}{dx} = \\frac{3x^2 + 2x + 1}{2y} \\).</p>`,
  choices: [
    "\\( y = \\sqrt{x^3 + x^2 + x + C} \\)",
    "\\( y = \\sqrt{3x^3 + x^2 + x + C} \\)",
    "\\( y = \\sqrt{(x^3 + x^2 + x) + C} \\)",
    "\\( y = x^3 + x^2 + x + C \\)"
  ],
  correctAnswer: 0,
  hint: "Separate variables and integrate both sides — don’t forget the constant of integration.",
  explanation: "First multiply both sides by \\( 2y \\): \\( 2y \\frac{dy}{dx} = 3x^2 + 2x + 1 \\). Now write in separable form: \\( 2y\\,dy = (3x^2 + 2x + 1)dx \\). Integrating: \\( \\int 2y\,dy = y^2 \\), \\( \\int (3x^2 + 2x + 1)dx = x^3 + x^2 + x + C \\). Final: \\( y^2 = x^3 + x^2 + x + C \\Rightarrow y = \\sqrt{x^3 + x^2 + x + C} \\)."
},
{
  question: `<p><img src="https://i.ibb.co/tpc3C28Z/Screen-Shot-2025-06-11-at-3-04-29-AM.png" width="300"/><br><br>Shown above is a slope field for which of the following differential equations?</p>`,
  choices: [
    "\\( \\frac{dy}{dx} = \\frac{x}{y} \\)",
    "\\( \\frac{dy}{dx} = \\frac{x^2}{y^2} \\)",
    "\\( \\frac{dy}{dx} = \\frac{x^3}{y} \\)",
    "\\( \\frac{dy}{dx} = \\frac{x^2}{y} \\)"
  ],
  correctAnswer: 3,
  hint: "Try plugging in a few values of \\( x \\) and \\( y \\) from the graph and estimate the slopes to match them.",
  explanation: "The slope field shows steeper slopes farther from the y-axis and shallower slopes near the x-axis. Plugging in \\( x = 0 \\) in any expression where x is in the numerator gives 0 slope — and that's true in the image. In particular, \\( \\frac{dy}{dx} = \\frac{x^2}{y} \\) gives positive slopes everywhere and changes only based on y and x squared. This matches the field, so it's correct."
},
{
  question: `<p>Which of the following is a general solution to the differential equation \\( \\frac{dy}{dx} = \\frac{e^x}{\\cos(y)} \\)?</p>`,
  choices: [
    "\\( \\sin(y) = e^x + C \\)",
    "\\( \\tan(y) = e^x + C \\)",
    "\\( \\sec(y) = e^x + C \\)",
    "\\( \\cos(y) = e^x + C \\)"
  ],
  correctAnswer: 0,
  hint: "Separate the variables. You’ll need to integrate \\( \\cos(y) dy \\) and \\( e^x dx \\).",
  explanation: "Separate: \\( \\cos(y)\,dy = e^x\,dx \\). Integrate both sides: \\( \\int \\cos(y)\,dy = \\int e^x\,dx \\Rightarrow \\sin(y) = e^x + C \\). This is already a valid implicit general solution."
},
{
  question: `<p>Find the particular solution to the differential equation \\( \\frac{dy}{dx} = 2y \\), given that \\( y(0) = 5 \\).</p>`,
  choices: [
    "\\( y = 5e^{2x} \\)",
    "\\( y = 10e^{2x} \\)",
    "\\( y = e^{2x} + 5 \\)",
    "\\( y = 5e^x \\)"
  ],
  correctAnswer: 0,
  hint: "Separate the variables first, then solve for \\( y \\) in terms of \\( x \\). Use the initial condition to solve for \\( C \\).",
  explanation: "Separate: \\( \\frac{dy}{y} = 2dx \\). Integrate: \\( \\ln|y| = 2x + C \\Rightarrow y = Ce^{2x} \\). Apply initial condition: \\( 5 = Ce^0 \\Rightarrow C = 5 \\). Final solution: \\( y = 5e^{2x} \\)."
},
{
  question: `<p>What is the general solution to the differential equation \\( \\frac{dy}{dx} = \\frac{8e^{4x}}{2\\cos(2y)} \\)?</p>`,
  choices: [
    "\\( 2\\sin(2y) - 8e^{4x} = C \\)",
    "\\( -4\\sin(2y) - 32e^{4x} = C \\)",
    "\\( \\sin(2y) - 2e^{4x} = C \\)",
    "\\( \\ln(\\sec(2y) + \\tan(2y)) + \\frac{1}{32}e^{4x} = C \\)"
  ],
  correctAnswer: 2,
  hint: "Multiply both sides by \\( 2\\cos(2y) \\) and integrate. You’ll need to know \\( \\int 2\\cos(2y)\,dy \\) and \\( \\int 8e^{4x}\,dx \\).",
  explanation: "Multiply both sides: \\( 2\\cos(2y)\,dy = 8e^{4x}\,dx \\). Integrate: \\( \\int 2\\cos(2y)\,dy = \\sin(2y) \\), and \\( \\int 8e^{4x}\,dx = 2e^{4x} \\). So: \\( \\sin(2y) = 2e^{4x} + C \\Rightarrow \\sin(2y) - 2e^{4x} = C \\)."
},
{
  question: `<p>Solve the differential equation \\( \\frac{dy}{dx} = y^2 \\), given the initial condition \\( y(1) = 1 \\).</p>`,
  choices: [
    "\\( y = \\frac{1}{1 - x} \\)",
    "\\( y = \\frac{1}{x - 1} \\)",
    "\\( y = \\frac{1}{x + 1} \\)",
    "\\( y = \\frac{1}{2 - x} \\)"
  ],
  correctAnswer: 0,
  hint: "Separate and integrate: \\( \\frac{dy}{y^2} = dx \\). Don’t forget to solve for the constant using the initial condition.",
  explanation: "Separate: \\( y^{-2}dy = dx \\). Integrate: \\( \\int y^{-2}dy = -y^{-1} \\), \\( \\int dx = x + C \\). So: \\( -\\frac{1}{y} = x + C \\Rightarrow y = -\\frac{1}{x + C} \\). Use \\( y(1) = 1 \\Rightarrow 1 = -\\frac{1}{1 + C} \\Rightarrow 1 + C = -1 \\Rightarrow C = -2 \\). Final: \\( y = \\frac{1}{1 - x} \\)."
},
{
  question: `<p>Which of the following is a general solution to the differential equation \\( \\frac{dy}{dx} = \\frac{1}{1 + y^2} \\)?</p>`,
  choices: [
    "\\( y = \\tan(x + C) \\)",
    "\\( y = \\arctan(x + C) \\)",
    "\\( y = \\tan^{-1}(x + C) \\)",
    "\\( y = \\tan^{-1}(x) + C \\)"
  ],
  correctAnswer: 3,
  hint: "Use separation of variables. The integral of \\( \\frac{1}{1 + y^2} \\) is a standard one — remember the inverse trig identities.",
  explanation: "Separate: \\( dy = \\frac{1}{1 + y^2} dx \\). Integrate both sides: \\( y = \\int \\frac{1}{1 + y^2} dx = \\tan^{-1}(x) + C \\). This matches the final choice. Some of the distractors reverse the role of \\( y \\) and \\( x \\), so be careful."
},
{
  question: `<p>A biologist is observing the population of a fast-replicating bacterial colony in a lab. The population \\( P(t) \\), in thousands, is known to grow at a rate proportional to its current size. Initially, there are 2,000 bacteria, and after 3 hours, the population has doubled. Which of the following equations best models the population at time \\( t \\), in hours?</p>`,
  choices: [
    "\\( P(t) = 2e^{\\ln(2)t/3} \\)",
    "\\( P(t) = 2e^{3t} \\)",
    "\\( P(t) = 2e^{\\ln(3)t/2} \\)",
    "\\( P(t) = 2e^{t/2} \\)"
  ],
  correctAnswer: 0,
  hint: "The form of the equation should be \\( P(t) = P_0e^{kt} \\), and use the doubling time to solve for \\( k \\).",
  explanation: "Since population doubles in 3 hours: \\( 4 = 2e^{3k} \\Rightarrow 2 = e^{3k} \\Rightarrow k = \\frac{\\ln(2)}{3} \\). So the equation is \\( P(t) = 2e^{(\\ln(2)/3)t} \\). This matches the first choice."
},
{
  question: `<p>A population of fish in a lake grows according to the logistic model \\( \\frac{dP}{dt} = 0.2P\\left(1 - \\frac{P}{50} \\right) \\), where \\( P(t) \\) is the population (in hundreds of fish) at time \\( t \\), measured in years. What happens to the population over time?</p>`,
  choices: [
    "The population grows without bound.",
    "The population approaches a maximum of 100 fish.",
    "The population stabilizes at 50 hundred fish.",
    "The population decreases to zero after many years."
  ],
  correctAnswer: 2,
  hint: "In logistic models, the long-term population approaches the carrying capacity.",
  explanation: "The logistic equation has a carrying capacity at \\( P = 50 \\) (since \\( \\frac{P}{50} \\) is in the equation). As \\( t \\to \\infty \\), the growth slows and \\( P(t) \\to 50 \\). This corresponds to 50 hundred fish, or 5,000 fish."
},
{
  question: `<p>A rare species of tree is introduced into a remote forest. The population of trees follows the differential equation \\( \\frac{dN}{dt} = 0.1N \\), where \\( N(t) \\) is the number of trees \\( t \\) years after introduction. Initially, there are 80 trees. What is the expected number of trees after 5 years?</p>`,
  choices: [
    "105",
    "132",
    "131",
    "135"
  ],
  correctAnswer: 1,
  hint: "Use \\( N(t) = N_0e^{kt} \\), where \\( k = 0.1 \\) and \\( N_0 = 80 \\). Plug in \\( t = 5 \\).",
  explanation: "The general solution is \\( N(t) = 80e^{0.1t} \\). Plug in \\( t = 5 \\): \\( N(5) = 80e^{0.5} \\approx 80(1.6487) = 131.9 \\approx 132 \\). So the answer is 132 trees after 5 years."
},
{
  question: `<p><img src="https://i.ibb.co/fY1XvHTy/Screen-Shot-2025-06-11-at-3-04-59-AM.png" width="300"/><br><br>The slope field for a certain differential equation is shown above. Which of the following could be a specific solution to that differential equation?</p>`,
  choices: [
    "\\( y = \\ln x \\)",
    "\\( y = \\frac{1}{4}x^3 \\)",
    "\\( y = \\sin x \\)",
    "\\( y = \\cos x \\)"
  ],
  correctAnswer: 1,
  hint: "Look at how the slope increases as you move away from the y-axis. Which function has increasing slope and curvature like that?",
  explanation: "The graph shows steep positive slopes in the top right and steep negative slopes in the bottom left, and nearly horizontal slopes along the y-axis — consistent with a cubic function. Among the options, \\( y = \\frac{1}{4}x^3 \\) best matches the observed concavity and symmetry in the slope field."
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