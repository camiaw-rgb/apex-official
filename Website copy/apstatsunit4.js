const questions = [
  {
  question: `<p>A consumer group is investigating the number of flights at a certain airline that are overbooked. 
    They conducted a simulation to estimate the probability of overbooked flights in the next 5 flights. 
    The results of 1,000 trials are shown in the following histogram.</p>
    <img src="https://i.ibb.co/PGG1vRNG/Screen-Shot-2025-04-21-at-1-17-23-AM.png" alt="Overbooked Flights Histogram" class="question-image" />
    <p>Based on the histogram, what is the probability that at least 4 of the next 5 flights at the airline will be overbooked?</p>`,
  choices: [
    "0.114",
    "0.332",
    "0.446",
    "0.500"
  ],
  correctAnswer: 2,
  "hint": "Add the probabilities for 4 and 5 overbooked flights.",
  "explanation": "Choice C is correct. The probability of at least 4 overbooked flights is 0.332 + 0.114 = 0.446."
},
{
  question: `<p>Consider rolling two number cubes, each of which has its faces numbered from 1 to 6. 
    The cubes will be rolled and the sum of the numbers landing face up will be recorded. 
    Let the event E represent the event of rolling a sum of 5. 
    How many outcomes are in the collection for event E?</p>`,
  choices: [
    "One",
    "Two",
    "Four",
    "Five"
  ],
  correctAnswer: 2,
  hint: "List the combinations: 1+4, 4+1, 2+3, 3+2.",
  explanation: "Choice C is correct. There are four outcomes that sum to 5: 1 and 4, 4 and 1, 2 and 3, and 3 and 2."
},
{
  question: `<p>In a simulated group of ten library books, 40 percent are overdue. 
    A librarian uses random digits to model checking 1 book out of 6 to see if it is overdue. 
    Which of the following assignments of the digits 0 to 9 will model the population?</p>`,
  choices: [
    "Let the even digits represent overdue books and the odd digits represent not overdue books.",
    "Let the digits 0 and 1 represent overdue books and the rest not overdue.",
    "Let the digits from 0 to 2 represent overdue books and the remaining digits not overdue.",
    "Let the digits from 0 to 3 represent overdue books and the remaining digits not overdue."
  ],
  correctAnswer: 3,
  hint: "40 percent of the digits should model 40 percent of overdue books.",
  explanation: "Choice D is correct. The four digits 0, 1, 2, and 3 represent 40% of the 10 digits and model 40% of overdue books."
},
{
  question: `<p>Each student in a summer camp group selects one game from chess, checkers, or dominoes and one drink from lemonade or water. 
    One student is selected at random. What is the sample space for the game and drink for the selected student?</p>`,
  choices: [
    "{(chess, lemonade), (chess, water), (checkers, lemonade), (checkers, water), (dominoes, lemonade), (dominoes, water)}",
    "{(chess, checkers), (chess, dominoes), (checkers, dominoes), (lemonade, water)}",
    "{(lemonade, water, chess), (lemonade, water, checkers), (lemonade, water, dominoes)}",
    "{chess, checkers, dominoes, lemonade, water}"
  ],
  correctAnswer: 0,
  hint: "Multiply the number of games (3) by the number of drinks (2).",
  explanation: "Choice A is correct. There are 3 games and 2 drinks, for 3×2=6 combinations in the sample space."
},
{
  question: `<p>At her favorite smoothie bar, Carla knows there are three types of smoothies: berry, citrus, and tropical. 
    From past experience, she knows the probability of getting a citrus smoothie is 0.15 and the probability of getting a tropical smoothie is 0.25. 
    What is the probability that the smoothie she gets is <em>not</em> citrus or tropical?</p>`,
  choices: [
    "0.15",
    "0.25",
    "0.40",
    "0.60"
  ],
  correctAnswer: 3,
  hint: "Add the probabilities of citrus and tropical, then subtract from 1.",
  explanation: "Choice D is correct. The probability of getting either citrus or tropical is 0.15 + 0.25 = 0.40. So the complement is 1 - 0.40 = 0.60."
},
{
  question: `<p>Rachel has 12 black pens, 8 blue pens, 10 red pens, 6 green pens, and 12 purple pens in her pencil case. 
    If she randomly selects one pen, what is the probability that she chooses a pen that is <em>not</em> black or green?</p>`,
  choices: [
    "3/8",
    "5/8",
    "21/32",
    "3/4"
  ],
  correctAnswer: 1,
  hint: "Total pens: 48. Not black or green = blue + red + purple = 30.",
  explanation: "Choice B is correct. 30 out of 48 pens are not black or green, so the probability is 30/48 = 5/8."
},
{
  question: `<p>A certain spinner is divided into 6 sectors of equal size, and the spinner is equally likely to land in any sector. 
    Four of the 6 sectors are shaded, and the remaining sectors are not shaded.</p>
    <p>Which of the following is the best interpretation of the probability that one spin of the spinner will land in a shaded sector?</p>`,
  choices: [
    "For many spins, the long-run relative frequency with which the spinner will land in a shaded sector is 1/3.",
    "For many spins, the long-run relative frequency with which the spinner will land in a shaded sector is 1/2.",
    "For many spins, the long-run relative frequency with which the spinner will land in a shaded sector is 2/3.",
    "For 6 spins, the spinner will land in a shaded sector 4 times."
  ],
  correctAnswer: 2,
  hint: "There are 4 shaded sectors out of 6. What fraction is that?",
  explanation: "Choice C is correct. 4 out of the 6 sectors are shaded, so the long-run probability is 4/6 = 2/3."
},
{
  question: `<p>At a local movie theater, 35 percent of moviegoers prefer action films, 45 percent prefer comedies, 
    and 60 percent prefer either action or comedy. Let <em>A</em> represent the event that a moviegoer prefers action, 
    and let <em>C</em> represent the event that the person prefers comedy.</p>
    <p>Are <em>A</em> and <em>C</em> mutually exclusive events?</p>`,
  choices: [
    "Yes, because P(A ∩ C) = 0.",
    "Yes, because P(A ∩ C) = 0.2.",
    "Yes, because P(A ∩ C) = 0.6.",
    "No, because P(A ∩ C) = 0.2."
  ],
  correctAnswer: 3,
  hint: "Use the formula: P(A ∩ C) = P(A) + P(C) - P(A ∪ C).",
  explanation: "Choice D is correct. P(A ∩ C) = 0.35 + 0.45 - 0.60 = 0.20. Since this is not 0, the events are not mutually exclusive."
},
{
  question: `<p>The students at a certain high school have an elective period, where each student chooses an elective from among four options. 
    The following table shows the number of students who selected each elective for the 1,500 students at the high school.</p>
    <img src="https://i.ibb.co/v6MjdNcQ/Screen-Shot-2025-04-21-at-1-18-25-AM.png" alt="Elective Student Distribution Table" class="question-image" />
    <p>One student from the school will be selected at random. What is the probability the selected student chose the art elective and the music elective?</p>`,
  choices: [
    "0",
    "385/1,500",
    "365/750",
    "750/1,500"
  ],
  correctAnswer: 0,
  hint: "Can one student be in both electives at the same time?",
  explanation: "Choice A is correct. Each student selects only one elective, so the probability of being in both art and music is 0."
},
{
  question: `<p>A survey of people on ice cream flavor preferences showed that 55 percent preferred chocolate only, 
    30 percent preferred vanilla only, and 15 percent preferred another flavor. Let <em>C</em> represent the event that 
    a person prefers chocolate, and <em>V</em> represent the event that a person prefers vanilla.</p>
    <p>Are <em>C</em> and <em>V</em> mutually exclusive events?</p>`,
  choices: [
    "Yes, because the joint probability of C and V is greater than 0.",
    "Yes, because the joint probability of C and V is greater than 1.",
    "Yes, because the joint probability of C and V is equal to 0.",
    "No, because the joint probability of C and V is equal to 1."
  ],
  correctAnswer: 2,
  hint: "If the totals add to 1, can someone pick both chocolate and vanilla?",
  explanation: "Choice C is correct. The percentages total 100%, and no overlap is possible. So P(C ∩ V) = 0, making them mutually exclusive."
},
{
  question: `<p>For the lunch special at a high school cafeteria, students can get either salad or french fries as a side order. 
    The following table shows the number of each side order for the lunch specials purchased on one day, classified by the grade of the student.</p>
    <img src="https://i.ibb.co/S74YHbCC/Screen-Shot-2025-04-21-at-1-19-22-AM.png" alt="Lunch Special Table" class="question-image" />
    <p>From those who purchased the lunch special that day, one student will be selected at random. 
    What is the probability that the student selected will be in grade 10 given that the student ordered french fries as the side order?</p>`,
  choices: [
    "71/368",
    "105/368",
    "71/248",
    "248/368"
  ],
  correctAnswer: 2,
  hint: "Find the number of grade 10 students who ordered fries out of the total number who ordered fries.",
  explanation: "Choice C is correct. Of the 248 students who ordered french fries, 71 were in grade 10, so 71/248 is the correct conditional probability."
},
{
  question: `<p>A music camp has 40 students, 6 of whom play the cello. Two students will be selected at random, one at a time without replacement. 
    What is the probability that the 2 students selected will both play the cello?</p>`,
  choices: [
    "30/1,600",
    "30/1,560",
    "36/1,600",
    "6/40"
  ],
  correctAnswer: 1,
  hint: "P(A ∩ B)=[P(A)][P(B|A)]",
  explanation: "Choice B is correct. The probability that both selected students play the cello is (6/40) × (5/39) = 30/1,560."
},
{
  question: `<p>Given independent events <em>A</em> and <em>B</em> such that P(A) = 0.3 and P(B) = 0.5, which of the following is a correct statement?</p>`,
  choices: [
    "P(A | B) = 0",
    "P(B | A) = 0.3",
    "P(A | B) = 0.5",
    "P(A ∪ B) = 0.65"
  ],
  correctAnswer: 3,
  hint: "Use the formula for P(A ∪ B) = P(A) + P(B) - P(A ∩ B) and remember A and B are independent.",
  explanation: "Choice D is correct. Since events A and B are independent, P(A ∩ B) = P(A) × P(B) = 0.3 × 0.5 = 0.15. Then P(A ∪ B) = 0.3 + 0.5 - 0.15 = 0.65."
},
 {
  question: `<p>While analyzing package deliveries, a logistics analyst found that 15 percent of the packages arrive early and 25 percent arrive on time. 
    Additionally, 65 percent of the packages are overweight, and 72 percent are delayed or <em>not</em> overweight. 
    One package will be selected at random. What is the probability that the package will be delayed and <em>not</em> overweight?</p>`,
  choices: [
    "0.21",
    "0.23",
    "0.26",
    "0.39"
  ],
  correctAnswer: 1,
  hint: "Use the formula P(L ∪ Bᶜ) = P(L) + P(Bᶜ) - P(L ∩ Bᶜ), then solve for the missing part.",
  explanation: "Choice B is correct. Let B represent the event the package is overweight and L the event it's delayed. P(L ∪ Bᶜ) is the probability that the package is delayed or not overweight, and P(L ∪ Bᶜ) = P(L) + P(Bᶜ) - P(L ∩ Bᶜ). Thus, 0.72 = 0.60 + 0.35 - P(L ∩ Bᶜ), so the probability that the package is delayed and not overweight is P(L ∩ Bᶜ) = 0.23."
},
{
  question: `<p>At a global music festival, there are artists from various regions. In the Eastern set, there are 8 US-born artists, 
    14 Canada-born artists, and 2 Europe-born artists. In the Western set, there are 12 US-born artists, 8 Canada-born artists, and 4 Europe-born artists. 
    If one artist is selected at random from the Eastern set and one from the Western set, what is the probability that <em>neither</em> artist will be Canada-born?</p>`,
  choices: [
    "112/576",
    "160/576",
    "676/2,304",
    "4/9"
  ],
  correctAnswer: 1,
  hint: "Use the complements: those not born in Canada from each set, then multiply the probabilities.",
  explanation: "Choice B is correct. Let E represent selecting a non-Canada-born artist from the Eastern set and W for the Western set. Then, P(Eᶜ ∩ Wᶜ) = P(Eᶜ) × P(Wᶜ) = (10/24) × (16/24) = 160/576."
},
{
  question: `<p>Let random variable <em>Q</em> represent the number of employees who work at a certain restaurant on a given day. 
    The following table shows the probability distribution of the random variable <em>Q</em>.</p>
    <img src="https://i.ibb.co/xVHH87V/Screen-Shot-2025-04-21-at-1-20-43-AM.png" alt="Employee Distribution Table" class="question-image" />
    <p>Which of the following claims is best supported by the table?</p>`,
  choices: [
    "The most likely number of employees who work on a given day is 24.",
    "The mean number of employees who work on a given day is equal to the median number of employees who work on a given day.",
    "The mean number of employees who work on a given day is greater than the median number of employees who work on a given day.",
    "The mean number of employees who work on a given day is less than the median number of employees who work on a given day."
  ],
  correctAnswer: 3,
  hint: "The value with the highest probability is the mode. Think about skew and how it affects mean and median.",
  explanation: "Choice D is correct. The distribution is skewed left because lower values have lower probability. Therefore, the mean is less than the median."
},
{
  question: `<p>Let random variable <em>S</em> represent the number of books checked out by visitors at a local library. 
    The following histogram shows the probability distribution of the random variable <em>S</em>.</p>
    <img src="https://i.ibb.co/HLJh243G/Screen-Shot-2025-04-21-at-1-21-28-AM.png" alt="Book Checkout Histogram" class="question-image" />
    <p>Emily claims that the distribution of <em>S</em> is symmetric with a mean of 36. 
    Does the histogram support Emily’s claim?</p>`,
  choices: [
    "Yes, the distribution is symmetric with a mean age of 36.",
    "No, the distribution is skewed to the right with a mean age of 36.",
    "No, the distribution is skewed to the right with a mean age greater than 36.",
    "No, the distribution is skewed to the left with a mean age greater than 36."
  ],
  correctAnswer: 3,
  hint: "Look at the tail. Which side stretches farther?",
  explanation: "Choice D is correct. The distribution has a longer tail to the left, which means it's skewed to the left. Therefore, the mean is greater than 36."
},
{
  question: `<p>Let random variable <em>X</em> represent the number of movies screening at movie theaters in a certain city. 
    The following table shows the cumulative probability distribution of the discrete random variable <em>X</em>.</p>
    <img src="https://i.ibb.co/23y0RvFZ/Screen-Shot-2025-04-21-at-1-22-18-AM.png" alt="Cumulative Movie Screening Table" class="question-image" />
    <p>Andromeda claims the distribution of <em>X</em> is skewed to the right with mean equal to 4 movies. 
    Is Andromeda’s claim supported by the table?</p>`,
  choices: [
    "Yes, the distribution is skewed to the right with mean equal to 4 movies.",
    "No, the distribution is skewed to the left with mean greater than 4 movies.",
    "No, the distribution is skewed to the right with mean less than 4 movies.",
    "No, the distribution is skewed to the right with mean greater than 4 movies."
  ],
  correctAnswer: 2,
  hint: "Look at how quickly the cumulative probabilities rise.",
  explanation: "Choice C is correct. The cumulative probabilities increase quickly early on, indicating fewer high values. This is a right-skewed distribution, and the mean is less than 4."
},
{
  question: `<p>The following table shows the probability distribution for the number of pencils handed out in a classroom prize draw.</p>
    <img src="https://i.ibb.co/Z6Q7JVGS/Screen-Shot-2025-04-21-at-1-23-11-AM.png" alt="Prize Distribution Table" class="question-image" />
    <p>Let the random variable <em>P</em> represent the number of pencils a student receives. What is the expected value of <em>P</em>?</p>`,
  choices: [
    "$1.00",
    "$3.90",
    "$4.00",
    "$10.00"
  ],
  correctAnswer: 1,
  hint: "Expected value = Σ(probability × value).",
  explanation: "Choice B is correct. The expected value is calculated by multiplying each amount by its probability: 1(0.6) + 5(0.3) + 10(0.05) + 20(0.04) + 50(0.01) = $3.90."
},
{
  question: `<p>The random variable <em>W</em> can take on the values of 0, 1, 2, 3, or 4. The expected value of <em>W</em> is 2.8. 
    Which of the following is the best interpretation of the expected value of random variable <em>W</em>?</p>`,
  choices: [
    "A randomly selected value of W must be equal to 2.8.",
    "The values of W vary by about 2.8 units from the mean of the distribution.",
    "The mean of a random sample of values selected from the distribution will be 2.8.",
    "For values of W repeatedly selected at random from the distribution, the mean of the selected values will approach 2.8."
  ],
  correctAnswer: 3,
  hint: "Expected value is a long-term average, not a single outcome.",
  explanation: "Choice D is correct. The expected value of a probability distribution is the long-run average resulting from repeated sampling."
},
{
  question: `<p>A study collects data on the number of hours per week that students spend exercising. 
    The expected value is known to be 5.2 hours. Which of the following best interprets this value?</p>`,
  choices: [
    "Most students exercise exactly 5.2 hours each week.",
    "The average of all future samples will be 5.2 hours.",
    "In repeated sampling, the mean of the sample means will approach 5.2 hours.",
    "Each student’s exercise time is equal to 5.2 hours."
  ],
  correctAnswer: 2,
  hint: "Expected value refers to a long-term average over repeated samples.",
  explanation: "Choice C is correct. In repeated sampling, the mean of the sample means will approach the expected value of 5.2 hours."
},
{
  question: `<p>At a large university, data were collected on the number of sisters and brothers that each student had. 
    Let the random variable <em>X</em> represent the number of sisters and the random variable <em>Y</em> represent the number of brothers. 
    The distribution of <em>X</em> has mean 1.00 and standard deviation 0.94. 
    The distribution of <em>Y</em> has mean 1.07 and standard deviation 1.04. 
    What is the mean of the distribution of <em>X + Y</em>?</p>`,
  choices: [
    "1.98",
    "2.01",
    "2.04",
    "2.07"
  ],
  correctAnswer: 3,
  hint: "Add the means of X and Y.",
  explanation: "Choice D is correct. The mean of X + Y is the sum of the mean of X and the mean of Y, which equals 1.00 + 1.07 = 2.07."
},
{
  question: `<p>The following table shows the joint distribution of random variables <em>X</em> and <em>Y</em>.</p>
    <img src="https://i.ibb.co/xt7Lk1x3/Screen-Shot-2025-04-21-at-1-25-33-AM.png" alt="Joint Probability Table" class="question-image" />
    <p>Which of the following statements about the random variables <em>X</em> and <em>Y</em> is correct?</p>`,
  choices: [
    "X and Y are independent because knowing the value of X does not change the probability distribution of Y.",
    "X and Y are independent because knowing the value of X changes the probability distribution of Y.",
    "X and Y are not independent because knowing the value of X does not change the probability distribution of Y.",
    "X and Y are not independent because knowing the value of X changes the probability distribution of Y."
  ],
  correctAnswer: 0,
  hint: "Use the definition of independence — P(Y|X) = P(Y).",
  explanation: "Choice A is correct. The joint distribution indicates that the distribution of Y is the same regardless of X, which is the definition of independence."
},
{
  question: `<p>Scientists are studying soil samples for the number of ants and beetles in a tropical rainforest. 
    Let the random variable <em>W</em> represent the number of ants found in 1 square foot of soil, 
    and let the random variable <em>G</em> represent the number of beetles found in 1 square foot of soil. 
    The following tables show the probability distributions developed by the scientists for <em>W</em> and <em>G</em>.</p>
    <img src="https://i.ibb.co/7dR9tcbC/Screen-Shot-2025-04-21-at-1-26-27-AM.png" alt="Insect Count Table" class="question-image" />
    <p>Assume that the distributions of ants and beetles are independent. 
    What are the mean, <em>μ</em>, and standard deviation, <em>σ</em>, for the total number of ants and beetles in 1 square foot of soil?</p>`,
  choices: [
    "μ = 5 and σ = 1.67",
    "μ = 5 and σ = 2.36",
    "μ = 5.28 and σ = 1.67",
    "μ = 5.28 and σ = 2.36"
  ],
  correctAnswer: 2,
  hint: "Use μ(W + G) = μ(W) + μ(G) and σ²(W + G) = σ²(W) + σ²(G).",
  explanation: "Choice C is correct. The mean of the total is μ(W) + μ(G) = 2.50 + 2.78 = 5.28 and the standard deviation is √(σ²(W) + σ²(G)) = √(0.64² + 1.52²) ≈ 1.67."
},
{
  question: `<p>The distribution of weights of cargo containers is skewed to the right with mean 6.42 tons and standard deviation 1.07 tons. 
    Let the random variable <em>W</em> represent the weight, in tons, of a randomly selected container. 
    The weight is converted to kilograms using the formula <em>Y = 900W</em>. 
    Which of the following best describes the distribution of <em>Y</em>?</p>`,
  choices: [
    "Roughly symmetric with mean 5,778 kilograms and standard deviation 1.07 kilograms",
"Skewed to the right with mean 5,778 kilograms and standard deviation 963 kilograms",
    "Skewed to the right with mean 906.42 kilograms and standard deviation 1.07 kilograms",
    "Skewed to the right with mean 5,778 kilograms and standard deviation 1.07 kilograms"
  ],
  correctAnswer: 1,
  hint: "Multiply both the mean and standard deviation by 900. Skew does not change with scaling.",
  explanation: "Choice B is correct. The distribution remains right-skewed, and both the mean and standard deviation are multiplied by 900. 6.42 × 900 = 5,778 and 1.07 × 900 = 963."
},
  {
  question: `<p>A thumbtack that is tossed can land point up or point down. The probability of a tack landing point up is 0.2. A simulation was conducted in which a trial consisted of tossing 5 thumbtacks and recording the number of thumbtacks that land point up. Many trials of the simulation were conducted and the results are shown in the histogram.
<img src="https://i.ibb.co/mCN9dRrT/Screen-Shot-2025-04-21-at-10-24-37-AM.png" alt="Insect Count Table" class="question-image" />
    <p>Based on the results of the simulation, which of the following is closest to the probability that at least 2 thumbtacks land pointing up when 5 thumbtacks are tossed?
</p>
`,
  choices: [
    "0.09",
"0.19",
    "0.28",
    "0.72"
  ],
  correctAnswer: 2,
  hint: "Look at the height of the bars from 2, 3, 4, and 5.",
  explanation: "Choice C is correct. The bars corresponding to 2, 3, 4, and 5 represent at least two successes. The sum of the heights of the bars corresponds to a probability of approximately 0.28."
},  
  {
  question: `<p>At a carnival game, players toss 5 coins into a bowl. Each coin has a 0.2 probability of landing heads up. 
  A simulation was conducted where the number of coins landing heads up was recorded in many trials. 
  The results are shown in the histogram below.</p>
  <img src="https://i.ibb.co/mCN9dRrT/Screen-Shot-2025-04-21-at-10-24-37-AM.png" alt="Coin Toss Simulation Histogram" class="question-image"/>
  <p>Based on the results of the simulation, which of the following is closest to the probability that at least 2 coins land heads up in a toss of 5 coins?</p>`,
  choices: [
    "0.09",
    "0.19",
    "0.28",
    "0.72"
  ],
  correctAnswer: 2,
  hint: "Look at the bars for 2, 3, 4, and 5 on the histogram.",
  explanation: "Choice C is correct. The bars corresponding to 2, 3, 4, and 5 represent at least two successes. The sum of the heights of these bars corresponds to a probability of approximately 0.28."
},
{
  question: `<p>According to a recent workplace study, 74 percent of employees say they bring work with them on vacation. 
  A random sample of 20 employees will be selected. What is the probability that exactly 8 of the selected employees will bring work on a vacation trip?</p>`,
  choices: [
    "<sup>20</sup>C<sub>8</sub>(0.74)^8</sup>(0.26)<sup>12</sup>",
    "<sup>20</sup>C<sub>8</sub>(0.26)<sup>8</sup>(0.74)<sup>12</sup>",
    "<sup>12</sup>C<sub>8</sub>(0.26)<sup>8</sup>(0.74)<sup>12</sup>",
    "<sup>28</sup>C<sub>8</sub>(0.26)<sup>8</sup>(0.74)<sup>12</sup>"
  ],
  correctAnswer: 0,
  hint: "Use the binomial probability formula: P(X = k) = C(n, k)p^k(1-p)^(n-k)",
  explanation: "Choice A is correct. Let the random variable X represent the number of employees in a sample of 20 who bring work on vacation. The probability is given by P(X = 8) = (20 choose 8)(0.74)^8(0.26)^12."
}, 
{
  question: `<p>In a certain city, 65 percent of households subscribe to a local newspaper. 
  A random sample of 10 households is selected. Which of the following is closest to the probability that fewer than 7 of the selected households subscribe to the newspaper?</p>`,
  choices: [
    "0.10",
    "0.28",
    "0.47",
    "0.76"
  ],
  correctAnswer: 2,
  hint: "Use the binomial cumulative probability: 1 - P(X ≥ 7).",
  explanation: "Choice C is correct. Let the random variable X represent the number of households that subscribe to the newspaper. The binomial distribution has parameters n = 10 and p = 0.65. The probability that fewer than 7 subscribe is 1 - P(X ≥ 7), which is approximately 0.47."
},
{
  question: `<p>According to a 2016 survey, 6 percent of workers arrive to work between 6:45 A.M. and 7:00 A.M. 
  Suppose 300 workers will be selected at random from all workers in 2016. 
  Let the random variable W represent the number of workers in the sample who arrive to work between 6:45 A.M. and 7:00 A.M. 
  Assuming the arrival times of workers are independent, which of the following is closest to the standard deviation of W?</p>`,
  choices: [
    "0.24",
    "4.11",
    "4.24",
    "16.79"
  ],
  correctAnswer: 1,
  hint: "Use the formula for standard deviation of a binomial distribution: √(np(1-p)).",
  explanation: "Choice B is correct. Random variable W has a binomial distribution. The standard deviation for W is √(np(1 − p)) = √(300 × 0.06 × 0.94) ≈ 4.11."
},
{
  question: `<p>According to a recent report on online education, 75 percent of surveyed students were enrolled in at least one online course. 
  A random sample of 800 students from that region was selected. 
  Which of the following is closest to the expected number of students enrolled in online courses?</p>`,
  choices: [
    "8.17",
    "28.3",
    "66.7",
    "73.4"
  ],
  correctAnswer: 3,
  hint: "Expected value is calculated using the mean of a binomial: np.",
  explanation: "Choice D is correct. The expected value is calculated as np = 800 × (75,511 ÷ 822,959) ≈ 73.4. So, the expected number of students enrolled in online courses is approximately 73.4."
},
{
  question: `<p>During a health crisis, 80% of hospital generators are expected to function properly when needed. 
  Suppose 25 hospital generators are randomly selected from the inventory. Let the random variable G represent the number of hospital generators that work properly. 
  Which of the following is the best interpretation of the random variable G?</p>`,
  choices: [
    "It is a binomial variable with mean 20 generators and standard deviation √4 generators.",
    "It is a binomial variable with mean 20 health crises and standard deviation √4 health crises.",
    "It is a binomial variable with mean 0.8 generator and standard deviation 25 generators.",
    "It is a variable that is not binomial with mean 20 generators and standard deviation √4 generators."
  ],
  correctAnswer: 0,
  hint: "Check if the variable satisfies the binomial conditions: fixed trials, success/failure, constant probability, and independence.",
  explanation: "Choice A is correct. The variable is binomial because the selected generators either work or do not, there are 25 fixed trials, the probability of success is constant (0.8), and trials are independent. Mean = 25×0.8 = 20; standard deviation = √(25×0.8×0.2) = √4 = 2."
},
    {
  question: `<p>A random sample of <em>n</em> people selected from a large population will be asked whether they have read a novel in the past year. 
  Let the random variable <em>R</em> represent the number of people from the sample who answer yes. The variance of random variable <em>R</em> is 6. 
  Assume the responses are independent of each other. 
  If the proportion of people from the population who read a novel in the past year is 0.40, 
  which of the following is the best interpretation of random variable <em>R</em>?</p>`,
  choices: [
    "A binomial variable with 15 independent trials",
    "A binomial variable with 25 independent trials",
    "A variable that is not binomial with 25 independent trials",
    "A binomial variable with 40 independent trials"
  ],
  correctAnswer: 1,
  hint: "Use the formula for variance of a binomial variable: np(1-p).",
  explanation: "Choice B is correct. The variable is binomial because the selected person will answer yes or no, there are <em>n</em> fixed trials, the probability of success is constant, and responses are independent. If <em>n</em> = 25, the variance is 25(0.4)(0.6) = 6."
},
    {
  question: `<p>A local tech store estimates that 12 percent of its customers return items they buy. 
  Let the random variable <em>R</em> represent the number of returns for a random sample of 50 customers. 
  Assume that <em>R</em> follows a binomial distribution. What is described by the value of 
  <sup>50</sup>C<sub>6</sub>(0.12)<sup>6</sup>(0.88)<sup>44</sup>?</p>`,
  choices: [
    "The mean of the random variable",
    "The variance of the random variable",
    "The standard deviation of the random variable",
    "The probability that 6 customers in the sample will return items"
  ],
  correctAnswer: 3,
  hint: "Is this the binomial formula? What does it calculate?",
  explanation: "Choice D is correct. The value represents the probability for a binomial random variable of seeing 6 returns in 50 trials, where the probability of success is 0.12."
},
    {
  question: `<p>A factory reports that 20 percent of machines malfunction during their first test. 
  Suppose machines are randomly selected one at a time for inspection. 
  Assume each selection is independent. 
  Which of the following is closest to the probability that it will take 4 selections to find one machine that malfunctions?</p>`,
  choices: [
    "0.1024",
    "0.1280",
    "0.4096",
    "0.5120"
  ],
  correctAnswer: 0,
  hint: "This is a geometric distribution: P(X = 4) = (0.8)^3 × 0.2.",
  explanation: "Choice A is correct. Let X represent the number of machines tested until the first malfunction. The variable follows a geometric distribution, and P(X = 4) = (0.8)^3 × 0.2 = 0.1024."
},
    {
  question: `<p>A researcher at a museum is looking for a visitor with prior knowledge of ancient history to answer survey questions. 
  Visitors are selected at random until one person meets the criteria. 
  If 10% of all visitors have prior knowledge, what is the probability the researcher will need to select 4 people to find one with knowledge?</p>`,
  choices: [
    "0.1(0.9)<sup>3</sup>",
    "0.1(0.9)<sup>4</sup>",
    "0.1<sup>2</sup>(0.9)<sup>2</sup>",
    "0.9(0.1)<sup>3</sup>"
  ],
  correctAnswer: 0,
  hint: "This is a geometric distribution with success on the 4th trial.",
  explanation: "Choice A is correct. Let the random variable X represent the number of visitors selected until one has prior knowledge. This is a geometric distribution, and P(X = 4) = 0.1(0.9)<sup>3</sup>."
},
    {
  question: `<p>A thumbtack that is tossed can land point up or point down. 
  The probability of a tack landing point up is 0.2. 
  A simulation was conducted in which a trial consisted of tossing 5 thumbtacks and recording the number that land point up. 
  Many trials were conducted and the results are shown in the histogram.</p>
  <img src="https://i.ibb.co/mCN9dRrT/Screen-Shot-2025-04-21-at-10-24-37-AM.png" alt="Thumbtack Toss Histogram" class="question-image"/>
  <p>Based on the results of the simulation, which of the following is closest to the probability that at least 2 thumbtacks land pointing up?</p>`,
  choices: [
    "0.09",
    "0.19",
    "0.28",
    "0.72"
  ],
  correctAnswer: 2,
  hint: "Add the bars corresponding to 2, 3, 4, and 5 on the histogram.",
  explanation: "Choice C is correct. The bars corresponding to 2, 3, 4, and 5 represent at least two successes. The sum of the heights of the bars corresponds to a probability of approximately 0.28."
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