const questions = [
{
  question: `<p>The first term of a geometric sequence is \\( \\frac{2}{3} \\). The next three terms are \\( \\frac{1}{2} \\), \\( \\frac{3}{8} \\), and \\( \\frac{9}{32} \\). What is the tenth term of the sequence? *calculator required*</p>`,
  choices: ["\\( \\frac{19683}{524288} \\)", "\\( \\frac{6561}{131072} \\)", "\\( \\frac{524288}{59049} \\)", "\\( \\frac{2097152}{177147} \\)"],
  correctAnswer: 1,
  hint: "Use the formula for the nth term of a geometric sequence.",
  explanation: "The common ratio \\( r = \\frac{1/2}{2/3} = \\frac{3}{4} \\). The nth term is \\( a_n = a_1 \\cdot r^{n-1} = \\frac{2}{3} \\cdot \\left( \\frac{3}{4} \\right)^{9} = \\frac{6561}{131072} \\)."
},
{
  question: `<p>Terms in a sequence are given by \\( s_n = 4n + 7 \\), for \\( n = 0,1,2,3, \\ldots \\). Which of the following describes the sequence?</p>`,
  choices: [
    "The sequence is geometric with an initial value of 7 and a common ratio of 4.",
    "The sequence is geometric with an initial value of 11 and a common ratio of 4.",
    "The sequence is arithmetic with an initial value of 7 and a common difference of 4.",
    "The sequence is arithmetic with an initial value of 11 and a common difference of 4."
  ],
  correctAnswer: 2,
  hint: "Consider the formula of the sequence: is it linear (arithmetic) or exponential (geometric)?",
  explanation: "The formula \\( s_n = 4n + 7 \\) is linear in \\( n \\), meaning the sequence increases by a constant amount (common difference), so it is arithmetic with initial value 7 and common difference 4."
},
{
  question: `<p>The table gives values of an arithmetic sequence \\( a_n \\) for selected values of \\( n \\). Which of the following linear functions is constructed from the initial value \\( a_0 \\) (with \\( n = 0 \\)) and common difference of the sequence?</p><img src="https://i.ibb.co/FkdRFMPv/Screen-Shot-2025-06-23-at-7-53-55-PM.png" width="300">`,
  choices: [
    "\\( f(x) = 70 + 5x \\)",
    "\\( f(x) = 70 + 10x \\)",
    "\\( f(x) = 75 + 5x \\)",
    "\\( f(x) = 75 + 10x \\)"
  ],
  correctAnswer: 0,
  hint: "Look at how \\( a_n \\) increases as \\( n \\) increases.",
  explanation: "The difference between consecutive terms is \\( 10 \\), so the common difference is 5 per step in \\( n \\) since \\( n \\) increments by 2. Solving for \\( a_0 \\) gives \\( 70 \\). Thus, \\( f(x) = 70 + 5x \\)."
},
{
  question: `<p>The first term in a geometric sequence is \\( g_1 = 5 \\). For \\( n \\geq 2 \\), the terms of the geometric sequence are given by \\( g_n = 3 \\cdot g_{n-1} \\). For which of the following functions is \\( g_n = f(n) \\) for positive integer values of \\( n \\)?</p>`,
  choices: [
    "\\( f(x) = 3 \\cdot 5^n \\)",
    "\\( f(x) = 3 \\cdot 5^{(n-1)} \\)",
    "\\( f(x) = 5 \\cdot 3^n \\)",
    "\\( f(x) = 5 \\cdot 3^{(n-1)} \\)"
  ],
  correctAnswer: 3,
  hint: "Think about how many times the ratio \\( 3 \\) is applied based on \\( n \\).",
  explanation: "The recursion \\( g_n = 3 \\cdot g_{n-1} \\) tells us the ratio is applied \\( n - 1 \\) times. The correct formula is \\( f(x) = 5 \\cdot 3^{(n-1)} \\)."
},
{
  question: `<p>The function \\( f \\) is given by \\( f(x) = 1000^x \\). If \\( f(x) = 10 \\), what is the value of \\( x \\)?</p>`,
  choices: ["\\( \\frac{1}{3} \\)", "\\( \\frac{1}{2} \\)", "3", "\\( \\sqrt[3]{1000} \\)"],
  correctAnswer: 0,
  hint: "Solve for \\( x \\) by taking logarithms.",
  explanation: "We have \\( 1000^x = 10 \\). Take logarithms: \\( x \\log(1000) = \\log(10) \\). Since \\( \\log(1000) = 3 \\), \\( \\log(10) = 1 \\), so \\( x = \\frac{1}{3} \\)."
},
{
  question: `<p>The graphs show the residual plots resulting from cubic, quadratic, and linear regressions calculated on the same data set. Based on the plots, which of the following statements is best supported by the results?</p><img src="https://i.ibb.co/7dTBvG6C/Screen-Shot-2025-06-23-at-7-56-41-PM.png" width="300">`,
  choices: [
    "The cubic model should be used.",
    "The quadratic model should be used.",
    "The linear model should be used.",
    "A different regression should be calculated because none of the given three regressions is appropriate."
  ],
  correctAnswer: 0,
  hint: "Look for the residual plot with the most random scatter around zero.",
  explanation: "Residuals for the cubic model show random scatter around zero, while other models show patterns, indicating the cubic model is best."
},
{
  question: `<p>The function \\( f \\) is given by \\( f(x) = x + 2 \\). If \\( f^{-1}(n) = 4 \\), what is the value of \\( n \\)?</p>`,
  choices: ["\\( -4 \\)", "\\( \\frac{1}{4} \\)", "2", "6"],
  correctAnswer: 3,
  hint: "Recall that the inverse undoes the original function.",
  explanation: "Since \\( f(x) = x + 2 \\), then \\( f^{-1}(n) = n - 2 \\). Set \\( n - 2 = 4 \\), solving gives \\( n = 6 \\)."
},
{
  question: `<p>The tables give values of the functions \\( f \\) and \\( g \\) for selected values of \\( x \\). What is the value of \\( g^{-1}(f(2)) \\)?</p><img src="https://i.ibb.co/JwPWsHny/Screen-Shot-2025-06-23-at-7-57-40-PM.png" width="300">`,
  choices: ["\\( -1 \\)", "0", "4", "10"],
  correctAnswer: 3,
  hint: "Find \\( f(2) \\) first, then use that as input for \\( g^{-1} \\).",
  explanation: "From the table, \\( f(2) = -1 \\). Then \\( g^{-1}(-1) = 10 \\), since \\( g(10) = -1 \\)."
},
{
  question: `<p>The number of bacteria in a dish is \\( 1150 \\) at time \\( t = 0 \\) hours. The number of bacteria in the dish doubles every 3 hours. If the function \\( B \\) gives the number of bacteria in the dish at time \\( t \\) hours for \\( t \\geq 0 \\), which of the following could define \\( B(t) \\)?</p><img src="https://i.ibb.co/4n8h0HvH/Screen-Shot-2025-06-23-at-8-47-55-PM.png" width="300">`,
  choices: [
    "\\( 1150 \\cdot (\\sqrt[3]{2})^t \\)",
    "\\( 1150 \\cdot 2^t \\)",
    "\\( 1150 \\cdot (2^3)^t \\)",
    "\\( 1150 \\cdot 2^{(t/3)} \\)"
  ],
  correctAnswer: 3,
  hint: "The time interval in the exponent should match the doubling time.",
  explanation: "Since doubling occurs every 3 hours, the correct model is \\( B(t) = 1150 \\cdot 2^{t/3} \\)."
},
{
  question: `<p>A ball is dropped from a height of \\( 10 \\) feet. The ball repeatedly bounces, and the maximum height of the ball after each bounce is \\( 20\\% \\) less than the previous maximum height. Which of the following arguments is correct regarding a sequence that can be used to model the successive maximum heights, in feet?</p>`,
  choices: [
    "An arithmetic sequence is appropriate because each successive height would be found by subtracting 2 from the previous height.",
    "An arithmetic sequence is appropriate because each successive height would be found by multiplying the previous height by 0.8.",
    "A geometric sequence is appropriate because each successive height would be found by subtracting 2 from the previous height.",
    "A geometric sequence is appropriate because each successive height would be found by multiplying the previous height by 0.8."
  ],
  correctAnswer: 3,
  hint: "Think about whether the height decreases by a fixed amount or a percentage.",
  explanation: "Since the height decreases by \\( 20\\% \\), each bounce retains \\( 80\\% \\) of the previous height — a constant ratio — so a geometric sequence applies."
},
{
  question: `<p>The fourth term of a geometric sequence is \\( 7 \\), the fifth term is \\( \\frac{28}{3} \\), and the \\( k \\)th term is \\( \\frac{7168}{243} \\). The solution to which of the following equations gives the value of \\( k \\)?</p>`,
  choices: [
    "\\( 4 \\left( \\frac{3}{4} \\right)^{(x-7)} = \\frac{7168}{243} \\)",
    "\\( 7 \\left( \\frac{3}{4} \\right)^{(x-4)} = \\frac{7168}{243} \\)",
    "\\( 4 \\left( \\frac{4}{3} \\right)^{(x-7)} = \\frac{7168}{243} \\)",
    "\\( 7 \\left( \\frac{4}{3} \\right)^{(x-4)} = \\frac{7168}{243} \\)"
  ],
  correctAnswer: 3,
  hint: "Use the formula for the \\( n \\)th term of a geometric sequence.",
  explanation: "We can express the \\( k \\)th term as \\( a \\cdot r^{k-4} = \\frac{7168}{243} \\). Using the fifth term \\( \\frac{28}{3} \\), the ratio \\( r = \\frac{4}{3} \\), so the correct equation is option D."
},
{
  question: `<p>The function \\( f \\) is given by \\( f(x) = k + a \\cdot b^x \\), where \\( a &lt; 0 \\), \\( b &gt; 1 \\), and \\( k \\) is a real number. Which of the following is true?</p>`,
  choices: [
    "\\( \\lim\\limits_{x \\to \\infty} f(x) = -k \\)",
    "\\( \\lim\\limits_{x \\to \\infty} f(x) = k \\)",
    "\\( \\lim\\limits_{x \\to \\infty} f(x) = -k \\)",
    "\\( \\lim\\limits_{x \\to \\infty} f(x) = k \\)"
  ],
  correctAnswer: 1,
  hint: "Consider what happens to \\( b^x \\) as \\( x \\to \\infty \\) when \\( a &lt; 0 \\).",
  explanation: "As \\( x \\to \\infty \\), \\( b^x \\to \\infty \\). Since \\( a &lt; 0 \\), \\( a \\cdot b^x \\to -\\infty \\), so \\( f(x) \\to k \\)."
},
{
  question: `<p>A certain hobby shop wants to attract customers on slow sales days by offering a new discount. The shop offers a \\( 1.5\\% \\) discount on Wednesdays with an added bonus for repeat customers. For customers who make purchases on successive Wednesdays, their discount is doubled from the previous Wednesday. For example, a certain customer makes purchases on three successive Wednesdays and receives \\( 1.5\\% \\) (week 1), \\( 3\\% \\) (week 2), and \\( 6\\% \\) (week 3) discounts on those three Wednesdays. Based on this pattern, what is the first successive week that a customer’s discount would exceed the purchase price of an item? *calculator required*</p>`,
  choices: ["6", "7", "8", "11"],
  correctAnswer: 2,
  hint: "Consider how the percentage discount increases with each week.",
  explanation: "The discount doubles each week: \\( 1.5 \\%, 3 \\%, 6 \\%, 12 \\%, 24 \\%, 48 \\%, 96 \\% \\). In week 8, it will exceed 100\\%, so the answer is week 8."
},
{
  question: `<p>The function \\( g \\) is given by \\( g(x) = 4 \\cdot 2^{(3 + x)} \\). The function \\( g \\) can also be expressed as which of the following?</p>`,
  choices: [
    "\\( 32 + 2^x \\)",
    "\\( 32 \\cdot 2^x \\)",
    "\\( 32 + 8^x \\)",
    "\\( 512 \\cdot 8^x \\)"
  ],
  correctAnswer: 1,
  hint: "Rewrite \\( 2^{(3 + x)} \\) using properties of exponents.",
  explanation: "\\( 2^{3 + x} = 2^3 \\cdot 2^x = 8 \\cdot 2^x \\). Thus, \\( g(x) = 4 \\cdot 8 \\cdot 2^x = 32 \\cdot 2^x \\)."
},
{
  question: `<p>The table gives the population, in millions, of a certain region for selected years. An exponential regression of the form \\( f(x) = a \\cdot b^x \\) is calculated for the five data points, where \\( x = 4 \\) represents 2004 and \\( x = 8 \\) represents 2008. Based on using the model \\( f \\) to predict the future population, in what year will the population first reach \\( 35 \\) million? *calculator required* </p><img src="https://i.ibb.co/B5HkRsyg/Screen-Shot-2025-06-23-at-7-58-25-PM.png" width="300">`,
  choices: ["2025", "2030", "2033", "2037"],
  correctAnswer: 1,
  hint: "Estimate the growth using the exponential model and the data provided.",
  explanation: "By applying the exponential growth model to the data, calculations show the population exceeds 35 million around the year 2030."
},
{
  question: `<p>A drop of water hits the surface of a lake and forms concentric circular ripples. The radius, in inches, of the circle enclosed by the outer ripple increases as a function of time \\( t \\), in minutes, and is modeled by the function \\( r(t) = 25 \\sqrt{2t + 1} \\). Which of the following gives the area of the circle enclosed by the outer ripple, in square inches, as a function of time \\( t \\), in minutes? (Note: The area of a circle with radius \\( x \\) is given by \\( A = \\pi x^2 \\).)</p>`,
  choices: [
    "\\( 50 \\pi t + 25 \\pi \\)",
    "\\( 1250 \\pi + 625 \\pi t \\)",
    "\\( 25 \\pi \\sqrt{2t + 1} \\)",
    "\\( 25 \\pi (2t + 1) \\)"
  ],
  correctAnswer: 1,
  hint: "Use \\( A = \\pi r(t)^2 \\) and simplify.",
  explanation: "Since \\( r(t) = 25 \\sqrt{2t + 1} \\), \\( A(t) = \\pi [25 \\sqrt{2t + 1}]^2 = 625 \\pi (2t + 1) = 1250 \\pi t + 625 \\pi \\)."
},
{
  question: `<p>The graphs of \\( y = f(x) \\) and \\( y = g(x) \\) are given. What is the value of \\( f(f(g(1))) \\)?</p><img src="https://i.ibb.co/NBtFMDg/Screen-Shot-2025-06-23-at-7-59-01-PM.png" width="300">`,
  choices: ["\\( -2 \\)", "0", "3", "4"],
  correctAnswer: 3,
  hint: "Work from the inside out: compute \\( g(1) \\), then \\( f(g(1)) \\), then \\( f(f(g(1))) \\).",
  explanation: "From the graph, \\( g(1) = 3 \\), then \\( f(3) = 2 \\), and \\( f(2) = 4 \\). Thus, \\( f(f(g(1))) = 4 \\)."
},
{
  question: `<p>In the \\( xy \\)-plane, the graphs of the linear function \\( L \\) and the exponential function \\( E \\) both pass through the points \\( (0,2) \\) and \\( (1,6) \\). The function \\( f \\) is given by \\( f(x) = L(x) - E(x) \\). What is the maximum value of \\( f \\)? *calculator required* </p>`,
  choices: ["0.007", "0.172", "0.540", "1.002"],
  correctAnswer: 2,
  hint: "Find the equations for \\( L(x) \\) and \\( E(x) \\), then compute \\( f(x) \\) and determine its maximum.",
  explanation: "Both \\( L \\) and \\( E \\) pass through the same two points. Solving gives \\( L(x) = 4x + 2 \\) and \\( E(x) = 2 \\cdot 3^x \\). Then \\( f(x) = 4x + 2 - 2 \\cdot 3^x \\). The maximum of this function is approximately \\( 0.540 \\)."
},
{
  question: `<p>The function \\( h \\) is given by \\( h(x) = a \\cdot b^{-x} \\), where \\( a &lt; 0 \\) and \\( b &gt; 1 \\). Which of the following describes \\( h \\) and its graph in the \\( xy \\)-plane?</p>`,
  choices: [
    "\\( h \\) is increasing, and the graph of \\( h \\) is concave down.",
    "\\( h \\) is increasing, and the graph of \\( h \\) is concave up.",
    "\\( h \\) is decreasing, and the graph of \\( h \\) is concave down.",
    "\\( h \\) is decreasing, and the graph of \\( h \\) is concave up."
  ],
  correctAnswer: 0,
  hint: "Analyze how \\( h(x) \\) behaves based on the signs of \\( a \\) and the exponent.",
  explanation: "Since \\( a &lt; 0 \\), \\( h(x) \\) is negative. As \\( x \\) increases, \\( b^{-x} \\) increases. So \\( h(x) \\) is increasing. Because the exponential part dominates the curvature, the graph is concave down."
},
{
  question: `<p>The table gives five ordered pairs \\( (x, y) \\). Which of the following is true about the nature of the data? *calculator required* </p><img src="https://i.ibb.co/jZBLQ4Kz/Screen-Shot-2025-06-23-at-8-00-01-PM.png" width="300">`,
  choices: [
    "The \\( y \\)-values demonstrate a common ratio of \\( 1.094 \\) because an exponential regression using the data gives \\( 1.094 \\) as a base value.",
    "A common ratio of the \\( y \\)-values can be found as \\( 1.075 \\) because \\( \\frac{10.750}{10.000} = 1.075 \\).",
    "A common ratio of the \\( y \\)-values can be found as \\( 1.25 \\) after subtracting \\( 7 \\) from each \\( y \\)-value.",
    "The \\( y \\)-values do not have a common ratio, so an exponential function cannot be used in modeling the data."
  ],
  correctAnswer: 2,
  hint: "Look at how the \\( y \\)-values change when you subtract \\( 7 \\) from each one.",
  explanation: "Subtracting \\( 7 \\) from each \\( y \\)-value gives a new sequence with a clear common ratio: \\( \\frac{10.750 - 7}{10.000 - 7} = 1.25 \\), so the correct statement is option C."
},
  {
    question: `<p>The population of a certain species of bacteria triples every 5 hours. If there are initially 200 bacteria, how many bacteria will there be after 12 hours?</p>`,
    choices: ["4,800", "5,475", "6,000", "7,200"],
    correctAnswer: 1,
    hint: "Model this as \\( P(t) = P_0 \\cdot 3^{t/5} \\).",
    explanation: "We use \\( P(t) = 200 \\cdot 3^{t/5} \\).<br> \\( t = 12 \\), so \\( P(12) = 200 \\cdot 3^{12/5} = 200 \\cdot 3^{2.4} \\approx 200 \\cdot 27.376 = 5,475.2 \\)."
  },
  {
    question: `<p>The value \\( V \\) of an investment in dollars is modeled by \\( V(t) = 15,000 \\cdot e^{0.06t} \\), where \\( t \\) is the time in years. How long will it take for the investment to double?</p>Calculator required`,
    choices: ["9.9 years", "10.5 years", "11.6 years", "12.2 years"],
    correctAnswer: 2,
    hint: "Set \\( V(t) = 30,000 \\) and solve for \\( t \\) using natural logs.",
    explanation: "Set \\( 30,000 = 15,000 \\cdot e^{0.06t} \\).<br> \\( 2 = e^{0.06t} \\).<br> \\( \\ln(2) = 0.06t \\).<br> \\( t = \\frac{\\ln(2)}{0.06} \\approx 11.6 \\) years."
  },
  {
    question: `<p>The function \\( f(x) = \\ln(5x - 1) \\). What is the domain of \\( f \\)?</p>`,
    choices: ["\\( x > 0 \\)", "\\( x > \\frac{1}{5} \\)", "\\( x \\geq 0 \\)", "\\( x \\geq \\frac{1}{5} \\)"],
    correctAnswer: 1,
    hint: "The argument of \\( \\ln \\) must be positive.",
    explanation: "Solve \\( 5x - 1 &gt; 0 \\).<br> \\( x &gt; \\frac{1}{5} \\)."
  },
  {
    question: `<p>The half-life of a substance is 18 hours. If \\( 200 \\) mg of the substance is present initially, how much remains after 54 hours?</p>`,
    choices: ["25 mg", "50 mg", "75 mg", "100 mg"],
    correctAnswer: 1,
    hint: "Use \\( N(t) = N_0 \\cdot \\left(\\frac{1}{2}\\right)^{t/18} \\).",
    explanation: "\\( N(54) = 200 \\cdot \\left(\\frac{1}{2}\\right)^{54/18} = 200 \\cdot \\left(\\frac{1}{2}\\right)^3 = 200 \\cdot \\frac{1}{8} = 25 \\) mg."
  },
  {
    question: `<p>A data set of radioactive decay is modeled by \\( y = 250 e^{-0.3t} \\), where \\( y \\) is the remaining amount and \\( t \\) is in years. Use logarithms to find how many years it takes for \\( y \\) to reach \\( 50 \\).</p>Calculator required`,
    choices: ["4.9 years", "5.6 years", "6.4 years", "7.0 years"],
    correctAnswer: 2,
    hint: "Solve \\( 50 = 250 e^{-0.3t} \\) using \\( \\ln \\).",
    explanation: "Divide: \\( \\frac{50}{250} = e^{-0.3t} \\Rightarrow 0.2 = e^{-0.3t} \\).<br> \\( \\ln(0.2) = -0.3t \\).<br> \\( t = \\frac{\\ln(0.2)}{-0.3} \\approx 6.4 \\) years."
  },
  {
    question: `<p>Let \\( f(x) = 3^x \\) and \\( g(x) = \\log_3(x) \\). What is \\( (f \\circ g)(x) \\)?</p>`,
    choices: ["\\( x \\)", "\\( 3x \\)", "\\( \\log_3(3^x) \\)", "\\( x^3 \\)"],
    correctAnswer: 0,
    hint: "Think about the relationship between \\( 3^x \\) and \\( \\log_3(x) \\).",
    explanation: "\\( (f \\circ g)(x) = f(g(x)) = 3^{\\log_3(x)} = x \\)."
  },
  {
    question: `<p>The inverse of \\( f(x) = \\ln(x + 2) \\) is:</p>`,
    choices: ["\\( f^{-1}(x) = e^x - 2 \\)", "\\( f^{-1}(x) = e^x + 2 \\)", "\\( f^{-1}(x) = \\ln(e^x - 2) \\)", "\\( f^{-1}(x) = \\ln(x) + 2 \\)"],
    correctAnswer: 0,
    hint: "Switch \\( x \\) and \\( y \\) and solve for \\( y \\).",
    explanation: "\\( x = \\ln(y + 2) \\).<br> \\( e^x = y + 2 \\).<br> \\( y = e^x - 2 \\)."
  },
 {
    question: `<p>The initial value of a geometric sequence is \\( 4 \\), and the common ratio is \\( 2.5 \\). What is the value of the 7th term?</p>`,
    choices: ["1,953.13", "2,441.41", "3,052.86", "4,882.81"],
    correctAnswer: 0,
    hint: "Use \\( a_n = a_1 \\cdot r^{n-1} \\).",
    explanation: "\\( a_7 = 4 \\cdot (2.5)^6 = 4 \\cdot 244.140625 = 976.5625 \\cdot 2 = 1,953.13 \\)."
  },
  {
    question: `<p>What is the inverse of \\( f(x) = e^{2x} + 7 \\)?</p>`,
    choices: [
      "\\( f^{-1}(x) = \\frac{1}{2} \\ln(x - 7) \\)",
      "\\( f^{-1}(x) = \\ln(2x - 7) \\)",
      "\\( f^{-1}(x) = \\ln(x - 7) \\)",
      "\\( f^{-1}(x) = \\frac{1}{2} e^{x - 7} \\)"
    ],
    correctAnswer: 0,
    hint: "Switch \\( x \\) and \\( y \\), then use natural log.",
    explanation: "Set \\( x = e^{2y} + 7 \\).<br> \\( x - 7 = e^{2y} \\).<br> \\( \\ln(x - 7) = 2y \\).<br> \\( y = \\frac{1}{2} \\ln(x - 7) \\)."
  },
  {
    question: `<p>A quantity increases by 8% per year. If the initial amount is 500 units, how many years will it take for the quantity to reach 1,000 units?</p>Calculator required`,
    choices: ["8.5 years", "9.0 years", "9.4 years", "9.7 years"],
    correctAnswer: 2,
    hint: "Use \\( N(t) = N_0 (1 + r)^t \\), solve for \\( t \\).",
    explanation: "\\( 1000 = 500 (1.08)^t \\).<br> \\( 2 = (1.08)^t \\).<br> \\( \\ln(2) = t \\ln(1.08) \\).<br> \\( t = \\frac{\\ln(2)}{\\ln(1.08)} \\approx 9.4 \\) years."
  },
  {
    question: `<p>Which of the following functions best models a scenario where the rate of change increases exponentially over time?</p>`,
    choices: [
      "\\( y = 5x + 2 \\)",
      "\\( y = 3 \\log(x) + 4 \\)",
      "\\( y = 4e^{0.2x} \\)",
      "\\( y = 7 - 2x^2 \\)"
    ],
    correctAnswer: 2,
    hint: "Look for exponential growth.",
    explanation: "Only \\( y = 4e^{0.2x} \\) increases at an increasing exponential rate."
  },
  {
    question: `<p>The logarithmic function \\( f(x) = \\log_2(x + 3) \\) is shifted 5 units to the left and 2 units down. What is the new equation?</p>`,
    choices: [
      "\\( f(x) = \\log_2(x - 2) - 2 \\)",
      "\\( f(x) = \\log_2(x + 8) - 2 \\)",
      "\\( f(x) = \\log_2(x - 8) - 2 \\)",
      "\\( f(x) = \\log_2(x + 8) + 2 \\)"
    ],
    correctAnswer: 1,
    hint: "Shift left means add inside argument, shift down subtract outside.",
    explanation: "Shift 5 left: \\( x + 3 \\to x + 8 \\).<br> Shift 2 down: subtract 2.<br> Result: \\( \\log_2(x + 8) - 2 \\)."
  },
  {
    question: `<p>A residual plot from an exponential regression of a data set shows a clear curved pattern. What is the best interpretation?</p>`,
    choices: [
      "The exponential model is a good fit.",
      "A linear model would be a better fit.",
      "The model is underestimating the data.",
      "The exponential model is not appropriate.",
    ],
    correctAnswer: 3,
    hint: "What does curvature in a residual plot imply?",
    explanation: "Curved residual plot indicates poor model fit — exponential model is not appropriate."
  },
  {
    question: `<p>If \\( f(x) = 3^x \\) and \\( g(x) = \\ln(x) \\), what is \\( (g \\circ f)(2) \\)?</p>`,
    choices: [
      "\\( \\ln(2) \\)",
      "\\( \\ln(3) \\)",
      "\\( 2 \\ln(3) \\)",
      "\\( \\ln(9) \\)"
    ],
    correctAnswer: 2,
    hint: "Use \\( f(2) = 3^2 \\), then \\( g(9) = \\ln(9) \\).",
    explanation: "\\( f(2) = 9 \\).<br> \\( g(9) = \\ln(9) = \\ln(3^2) = 2 \\ln(3) \\)."
  },
  {
    question: `<p>The function \\( f(x) = 7e^{0.5x} \\) models a population. What is the percent rate of increase per unit of \\( x \\)?</p>`,
    choices: ["50%", "5%", "35%", "70%"],
    correctAnswer: 0,
    hint: "The coefficient of \\( x \\) in the exponent gives the continuous growth rate.",
    explanation: "Since \\( f(x) = 7e^{0.5x} \\), continuous rate is \\( 0.5 = 50\\% \\) per unit of \\( x \\)."
  },
  {
    question: `<p>The half-life of a certain medicine in the bloodstream is 10 hours. If a dose of \\( 300 \\) mg is administered, how much remains after 25 hours?</p>`,
    choices: ["75 mg", "88.4 mg", "94.2 mg", "100 mg"],
    correctAnswer: 2,
    hint: "Use \\( N(t) = N_0 \\left( \\frac{1}{2} \\right)^{t/10} \\).",
    explanation: "\\( N(25) = 300 \\left( \\frac{1}{2} \\right)^{25/10} = 300 \\left( \\frac{1}{2} \\right)^{2.5} \\approx 94.2 \\) mg."
  },
  {
    question: `<p>The function \\( f(t) = 600 \\cdot 2^{0.4t} \\) models the growth of a viral video’s views, where \\( t \\) is in hours. How many hours will it take for the views to reach 10,000?</p>Calculator required`,
    choices: ["7.2 hours", "8.1 hours", "9.6 hours", "10.3 hours"],
    correctAnswer: 1,
    hint: "Solve \\( 10,000 = 600 \\cdot 2^{0.4t} \\) using logarithms.",
    explanation: "Divide: \\( \\frac{10,000}{600} = 2^{0.4t} \\Rightarrow 16.67 = 2^{0.4t} \\).<br> \\( \\ln(16.67) = 0.4t \\ln(2) \\).<br> \\( t \\approx 8.1 \\) hours."
  },
  {
    question: `<p>If \\( f(x) = \\ln(x + 4) \\) and \\( g(x) = e^x - 4 \\), what is \\( (f \\circ g)(x) \\)?</p>`,
    choices: [
      "\\( x \\)",
      "\\( \\ln(e^x) \\)",
      "\\( e^{x+4} \\)",
      "\\( \\ln(e^x - 4) + 4 \\)"
    ],
    correctAnswer: 0,
    hint: "Check if \\( f \\) and \\( g \\) are inverses.",
    explanation: "\\( (f \\circ g)(x) = \\ln((e^x - 4) + 4) = \\ln(e^x) = x \\)."
  },
  {
    question: `<p>The pH of a solution is defined as \\( \\text{pH} = -\\log_{10}[H^+] \\), where \\( [H^+] \\) is the hydrogen ion concentration in moles per liter. What is the pH of a solution with \\( [H^+] = 4.2 \\times 10^{-5} \\)?</p>Calculator required`,
    choices: ["4.38", "4.53", "4.64", "5.05"],
    correctAnswer: 2,
    hint: "Use \\( \\text{pH} = -\\log(4.2 \\times 10^{-5}) \\).",
    explanation: "\\( \\text{pH} = -[ \\log(4.2) + \\log(10^{-5}) ] = -[ 0.6232 - 5 ] = 4.64 \\)."
  },
  {
    question: `<p>An exponential model \\( y = a b^x \\) has \\( b = 0.95 \\). What does this tell you about the modeled quantity?</p>`,
    choices: [
      "It grows by 95% each time unit.",
      "It decays by 5% each time unit.",
      "It grows by 5% each time unit.",
      "It remains constant over time."
    ],
    correctAnswer: 1,
    hint: "Think about what \\( b &lt; 1 \\) means.",
    explanation: "Since \\( b = 0.95 \\), the factor is less than 1 — decay of \\( 1 - 0.95 = 5\\% \\) per unit."
  },
  {
    question: `<p>A scientist collects data on a decaying chemical reaction and fits an exponential regression \\( y = 250 e^{-0.27t} \\). The residual plot shows no pattern. What does this suggest?</p>`,
    choices: [
      "An exponential model is a poor fit.",
      "A logarithmic model would be better.",
      "The exponential model is appropriate.",
      "The data are linear.",
    ],
    correctAnswer: 2,
    hint: "No pattern in residual plot suggests what?",
    explanation: "No pattern means model is appropriate — exponential model fits the data well."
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