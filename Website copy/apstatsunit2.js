const questions = [
  {
    question:  `<p>The following bar chart shows the number of different types of animals at two county fairs. Fair X had a total of 645 animals, and fair Y had a total of 590 animals.</p>
    <img src=" https://i.ibb.co/1fDQgm5K/Screen-Shot-2025-04-19-at-3-29-29-AM.png" alt="Fair Bar Chart" class="question-image" />
      <p>Which of the following statements is supported by the bar chart?</p>
`,
    choices: [
      "The total number of cows, pigs, and horses combined is less at fair X than at fair Y.",
      "Fair X has at least 20 more chickens than fair Y.",
      "The percentage of all animals at fair Y that are goats is greater than the percentage of all animals at fair X that are goats.",
      "At fair X, the number of sheep is twice the number of horses."
    ],
    correctAnswer: 2,
    hint: "Look at the bar chart. Try to find the relative frequencies.",
    explanation: "Choice C is correct. The percentage of all animals at fair X that are goats is 100/645 or about 15.5%, and the percentage of all animals at fair Y that are goats is 100/590, or about 16.9%. 16.9% is greater than 15.5%, so choice C is right."
  },
  {
    question: 
      `<p>The following table shows the number of registered voters in three different regions and the political party in which they are registered.</p>
         <img src="https://i.ibb.co/zHJ2PGf3/Screen-Shot-2025-04-19-at-3-31-14-AM.png " alt="Voters Table" class="question-image"/>
      <p>Which of the following statements is supported by the table?</p>
    `,
    choices: [
      "The region with the greatest proportion of voters who are registered democrats is region A.",
      "The region with the least proportion of voters who are registered Republican is region A",
      "The region with the greatest proportion of voters who are registered Republican is region B.",
      "The proportion of voters who are registered Republican in region C is greater than the proportion of voters who are registered Republican in region B."
    ],
    correctAnswer: 2,
    hint: "Find the proportion listed in the statements and compare them with the other proportions.",
    explanation: "Choice C is correct. The proportion of voters who are registered Republican in each region is as follows: region A 100/250 = 0.4; region B 75/165 = 0.45; region C 200/600 = 0.33. Since 0.45 > 0.4>0.33, region B has the greatest proportion of voters who are registered republican."
  },
  {
    question: `<p>The following two-way table shows the responses from a group of people, categorized by age-group, when asked about their favorite types of vacations.</p>
         <img src=" https://i.ibb.co/YFGhvBff/Screen-Shot-2025-04-19-at-3-32-03-AM.png" alt="Vacation Data Table" class="question-image" />
      <p>Which of the following statements is not supported by the table?</p>
    `,
    choices: [
      "More people chose relaxation than any other vacation type.",
      "Each vacation type was selected by the same number of people in the under-21 age-group.",
      "Of all the vacation types, nature was chosen by the least number of people.",
      "The percentage of people that chose relaxation was equal for each age-group"
    ],
    correctAnswer: 3,
    hint: "Look at the table.",
    explanation: "Choice D is correct. The statement is not supported because although the numbers are equal, the percentages of the total for each age-group are not."
  },
 {
    question: 
      `<p>The following table shows data collected from a random sample of 2,500 people who recently went on a vacation, who indicated their favorite part of their vacation.</p>
         <img src=" https://i.ibb.co/gZvh4hMJ/Screen-Shot-2025-04-19-at-3-33-58-AM.png" alt="President Data Table" class="question-image" />
      <p>Based on the table, what proportion of the people selected gave a response other than shopping as the favorite part of their vacation?</p>
    `,
    choices: [
      "1,925/2,500",
      "720/2,500",
      "730/2,500",
      "475/2,500"
    ],
    correctAnswer: 0,
    hint: "Subtract the proportion of people who chose shopping from 1 to find its complement, responses other than shopping.",
    explanation: "Choice A is correct.The value 575 represents the number of people surveyed who gave shopping as the response, so 2,500-575 = 1,925 people surveyed gave a response other than shopping. Therefore the proportion of people who gave a response other than shopping as the response is 1,925/2,500."
  },
{
    question: 
      `<p>The following table shows the responses of 45 students from two different classes who were asked which of five amusement rides at a school fair was their favorite.</p>
        <img src="https://i.ibb.co/zWtK9mvD/Screen-Shot-2025-04-19-at-3-35-36-AM.png" alt="Color Data Table" class="question-image" />
      <p>For which ride was the proportion of the class who chose it as their favorite the same for both classes?</p>
    `,
    choices: [
      "Carousel",
      "Roller Coaster",
      "Ferris Wheel.",
      "Boat Ride"
    ],
    correctAnswer: 3,
    hint: "Find the conditional relative frequencies. The ride given class.",
    explanation: "Choice D is correct. The proportion from class A who selected the boat ride as their favorite is 5/15=0.33, and the proportion from class B who selected the boat ride as their favorite is 10/30=0.33."
  },
 {
    question: 
      `<p>A recent survey of drug users focused on the characteristics of substance abusers and their willingness to participate in research on nurture. One of the variables of interest in the survey was the age of the substance abusers. The following bar chart shows the responses of the substance abusers, classified by age-group, regarding their willingness to participate.</p>
        <img src="https://i.ibb.co/VYFCVJXC/Screen-Shot-2025-04-19-at-3-36-21-AM.png" alt="President Data Table" class="question-image" />
      <p>Which of the following statements is supported by the bar chart?</p>
    `,
    choices: [
      "There appears to be no association between the age of the substance abuser and willingness to participate.",
      "There appears to be a negative association between the age of the substance abuser and willingness to participate.",
      "There appears to be a positive association between the age of the substance abuser and willingness to participate.",
      "There appears to be a positive association between the age of the substance abuser and the total number of substance abusers surveyed."
    ],
    correctAnswer: 1,
    hint: "Observe if the proportion of substance abusers who are willing to participate decreases or increases as the age group increases. Remember: increase & increase = positive, increase & decrease = negative",
    explanation: "Choice B is correct. The association appears to be negative. As the age-group increases, the proportion of farmers who are willing to participate decreases."
  },
 {
    question: 
      `<p>The following scatterplot displays the data collected on the mass, in grams, and the age, in days, for a sample of quail eggs.</p>
        <img src="https://i.ibb.co/wh3npCdt/Screen-Shot-2025-04-19-at-3-37-18-AM.png" alt="President Data Table" class="question-image"/>
      <p>Which of the following is the best description of the relationship between the mass and the age of the quail eggs?</p>
    `,
    choices: [
      "The association is negative and linear.",
      "The association is positive and linear.",
      "There is no association between the variables.",
      "The association is positive and nonlinear."
    ],
    correctAnswer: 3,
    hint: "Look at the scatterplot.",
    explanation: "Choice D is correct. The association appears to be positive because mass tends to increase as age increases. A nonlinear, or curved, trend is also apparent."
  },
     {
    question: 
      `<p>Biologists conducted a study to investigate the flying velocity of mosquitoes both before and after feeding. The following scatterplot shows the velocity after feeding, in centimeters per second, and the proportional increase in weight after feeding relative to the weight before feeding. For example, 0.5 indicates a 50 percent weight gain after feeding. One point on the graph is labeled M.</p>
        <img src="https://i.ibb.co/1yDK96Z/Screen-Shot-2025-04-19-at-3-38-01-AM.png" alt="Gasoline Gallon Bar Chart" class="question-image" />
      <p>What is unusual about point M?</p>
    `,
    choices: [
      "It represents a mosquito that gained the least weight after feeding.",
      "It represents a mosquito that gained the most weight after feeding.",
      "It represents a mosquito that flew very fast after feeding relative to all other mosquitoes.",
      "The point must be an error in data entry because weight cannot be less than 0."
    ],
    correctAnswer: 2,
    hint: "Point M appears to be an outlier in the Y-direction.",
    explanation: "Choice C is correct. The point is unusual because the velocity of the mosquito is substantially greater than all other velocities and is probably an outlier."
  },
     {
    question: 
      `<p>The scatterplot below displays the relationship between the percent change in the population of wolves and the moose density, in number of moose per square kilometer, over a 19-year period in a certain region. Notice that the association is negative, and that the points seem to be more spread out at higher moose densities.</p>
        <img src=" https://i.ibb.co/dvHDMj5/Screen-Shot-2025-04-19-at-3-40-15-AM.png" alt="Team Bar Chart" class="question-image" />
      <p>Suppose the variables on the scatterplot were reversed, so that moose density was the response variable on the vertical axis, and percent change in wolf population was the explanatory variable on the horizontal axis. Which of the following would be true?</p>
    `,
    choices: [
      "The association would still be negative, but the strength of the association would increase.",
      "The association would be positive, and the strength of the association would increase.",
      "The direction and strength of the association would not change.",
      "The association would be positive, but the strength of the association would not change."
    ],
    correctAnswer: 2,
    hint: "Swapping the explanatory and response variables won't affect the correlation coefficient (r).",
    explanation: "Choice C is correct. Neither direction nor strength of association would change by swapping the explanatory and response variables."
  },
     {
    question: 
      `<p>A taco truck owner recorded the temperature at noon, in degrees Fahrenheit, and the number of birria tacos sold during the lunch hour for a random sample of 5 days. The data are shown in the following table.</p>
        <img src=" https://i.ibb.co/7d9FtSW0/Screen-Shot-2025-04-19-at-3-40-57-AM.png" alt="Band table" class="question-image" />
      <p>The mean temperature of the sample is 62 degrees Fahrenheit, and the mean number sold is 14. What is the correlation between the temperature and the number sold?</p>
    `,
    choices: [
      "-0.85",
      "-0.68",
      "0.85",
      "0.68"
    ],
    correctAnswer: 0,
    hint: "Plug the table into a calculator.",
    explanation: "Choice A is correct. Plug the table into a calculator. Make sure your stat diagnostics is on by clicking MODE. STAT-> Edit-> Enter the values for temperature in L1 and the values for the number sold in L2. Then go to CALC -> LinReg(a+bx). r should appear as approximately -0.85."
  },
     {
    question: 
      `<p>Just before graduation, a random sample of high school seniors were asked what their plans were for the coming year. A year after graduation, those same individuals were asked what their main activity was in the year since graduation. Their responses are shown in the following bar chart.</p>
        <img src="college.png" alt="Collge bar chart" class="question-image" />
      <p>Which of the following statements is supported by the bar chart?</p>
    `,
    choices: [
      "The percentage of students who selected Work as their main activity increased after graduation.",
      "The percentage of students who selected College as their main activity increased after graduation.",
      "After graduation, the percentage of students who selected College as their main activity was twice the percentage of those who selected Work as their main activity.",
      "Before graduation, the percentage of students who selected Tech School as their main activity was greater than the percentage who selected Work as their main activity."
    ],
    correctAnswer: 0,
    hint: "Look at the bar graph",
    explanation: "Choice A is correct. The bars for work increased from below 0.3 to above 0.3."
  },
     {
    question: 
      `<p>Which of the following variables for data about a swim team is a discrete variable?</p>
    `,
    choices: [
      "The height of a team member",
      "The time recorded for a race by a team member.",
      "The weight of a team member.",
      "The number of times a team member finished first in a race."
    ],
    correctAnswer: 3,
    hint: "A discrete variable takes on a countable number of values that are finite",
    explanation: "Choice D is correct. The number of times that a team member finishes is a count, and therefore, is a discrete number."
  },
     {
    question: 
      `<p>The traffic engineer for a large city is conducting a study on traffic flow at a certain intersection near the city administration building. The engineer will collect data on different variables related to the intersection each day for ten days. Of the following variables, which will be measured using continuous data?</p>
    `,
    choices: [
      "The number of cars passing through the intersection in one hour.",
      "The number of bicyclists crossing the intersection in one hour.",
      "The number of minutes it takes for a car to get from the intersection to the administration building.",
      "The number of food trucks that park within four blocks of the intersection."
    ],
    correctAnswer: 2,
    hint: "A continuous variable takes on many values that cannot be counted and are basically infinite.",
    explanation: "Choice C is correct. The number of minutes is a continuous variable because between any two minutes, fractions of a minute can always be recorded."
  },
     {
    question: 
      `<p>The following table shows the number of miles a hiker walked on a trail each day for 6 days.</p>
        <img src="https://i.ibb.co/4ZWHKck1/Screen-Shot-2025-08-23-at-10-27-58-PM.png" width="400">
      <p>What was the mean number of miles the hiker walked for the 6 days?</p>
    `,
    choices: [
      "3.5",
      "8.2",
      "7.4",
      "6.5"
    ],
    correctAnswer: 3,
    hint: "Mean is the sum of all the values in the data set divided by the total number of values in the data set.",
    explanation: "Choice D is correct. The mean number of miles is the sum of the number of miles divided by the number of values. The sum of the number of miles is 8+5+7+2+9+8=39. The number of values is 6. Therefore, 39/6 is 6.5 miles."
  },
    {
    question: 
      `<p>The following list shows the number of hoops made by a basketball team in each of 9 games.</p>
        <li>0,0,1,1,1,3,3,4,5</li>
      <p>How does the median number of hoops made compare with the mean number of hoops made?</p>
    `,
    choices: [
      "The median is equal to the mean.",
      "The median is less than the mean by 1",
      "The median is less than the mean by 2",
      "The median is greater than the mean by 2."
    ],
    correctAnswer: 1,
    hint: "Find the mean and median of the data set. Tip: enter data in STAT -> Edit -> L1 in your calculator.",
    explanation: "Choice B is correct. The median is the middle value of a data set when the data are ordered. The median is the fifth value of the ordered data set, which is equal to 1. The mean is the sum of all data values divided by the number of values, which is equal to 2. The median is less than the mean by 1."
  },
    {
    question: 
      `<p>To gather data for a statistics project, a student asked 10 friends how many hours they study the night before a test. The data is shown in the following list.</p>
        <li>7,6,5,9,3,4,7,9,5,8</li>
      <p>What is the interquartile range (IQR) of the number of hours each friend studies shown in the list??</p>
    `,
    choices: [
      "3 hours",
      "6 hours",
      "4 hours",
      "6.3 hours"
    ],
    correctAnswer: 0,
    hint: "To find the 1st and 3rd quartile, find the 2nd quartile (AKA the median) first. The median will separate the data into two halves. Find the median of the lower half of the data for the 1st quartile. Find the median of the upper half of the data for the 3rd quartile.",
    explanation: "Choice A is correct. For the ordered set of data, the 3rd quartile is 8 and the first quartile is 5. The IQR is the difference of 3."
  },
    {
    question: 
      `<p>The time, in minutes, it took each of 11 students to complete a puzzle was recorded and is shown in the following list.</p>
         <li>9,17,20,21,27,29,30,31,32,35,58</li>
      <p>One of the students who completed the puzzle claimed that there were two outliers in the data set. Based on the 1.5 x IQR rule for outliers, is there evidence to support the student's claim?</p>
    `,
    choices: [
      "No, there is only one outlier at 9 minutes.",
      "Yes, there are two outliers. One outlier is 9 minutes and the other is 58 minutes.",
      "No, there is only one outlier at 58 minutes.",
      "No, there are no outliers."
    ],
    correctAnswer: 2,
    hint: "An outlier is greater than Q3 + 1.5(IQR) OR less than Q1-1.5(IQR)",
    explanation: "Choice C is correct. There is one outlier, 58, since it is more than 1.5 IQRs above the 3rd quartile, and all the other data values are within 1.5IQRs of either the first or thrid quartile."
  },
    {
    question: 
      `<p>The distribution of 29 salaries at a small company has mean $35,000 and standard deviation $2,000. Suppose the company hires a 30th employee at a salary of $120,000. Which of the following claims about the new salary distribution is supported?</p>
        <li>I. The median is not likely to change.</li>
        <li>II. The range is not likely to change.</li>
        <li>III. The mean is likely to increase.</li>
    `,
    choices: [
      "I only.",
      "III only.",
      "I and III only.",
      "I, II, and III."
    ],
    correctAnswer: 2,
    hint: "The median is resistant to outliers, the mean is not resistant to outliers, the range is not resistant to outliers.",
    explanation: "Choice D is correct.The new salary of $120,000 is an outlier since it is far above the rest of the data. The median is resistant to outliers, so it is unlikely to change, and the mean is not resistant to outliers, so it is likely to change. The range is not resistant to outliers, so it will likely change."
  },
    {
    question: 
      `<p>In Colorado in August, the distribution of daily high temperature is approximately normal with mean 86 degrees Fahrenheit. Approximately 95% of all daily high temperatures are between 83 degrees Fahrenheit and 89 degrees Fahrenheit. What is the standard deviation of the distribution?</p>
    `,
    choices: [
      "1 degree Fahrenheit",
      "1.5 degrees Fahrenheit",
      "2 degrees Fahrenheit",
      "2.5 degrees Fahrenheit"
    ],
    correctAnswer: 1,
    hint: "Think about the empirical rule.",
    explanation: "Choice B is correct. The empirical rule states that approximately 95% of the observations in a data set that is approximated by a normal curve will lie within 2 standard deviations of the mean. Since 95% of all daily high temperatures are between 83 degrees Fahrenheit and 89 degrees Fahrenheit, the interval from 83 degrees Fahrenheit to 89 degrees Fahrenheit has a width of 4 standard deviations (2 above the mean and 2 below the mean). So 1 standard deviation is (89-83)/4 degrees Fahrenheit, which is equal to 1.5 degrees Fahrenheit."
  },  
    {
    question: 
      `<p>Which of the following can be reasonably modeled by a normal distribution?</p>
    `,
    choices: [
      "The favorite colors of students in an art class.",
      "The heights of roses that were all planted on the same day.",
      "The percent of employees from a company who attended a company retreat.",
      "The average number of pets of all students at a particular middle school."
    ],
    correctAnswer: 1,
    hint: "Only continuous data can be modeled by a normal distribution.",
    explanation: "Choice B is correct. The heights of roses are numeric and continuous variables, with a distribution that is typically symmetrically grouped around the mean with very few heights that are much larger or smaller than the mean."
  }, 
    {
    question: 
      `<p>The distribution of the number of pizzas sold at a pizzeria each day is approximately normal with mean 478 pizzas and standard deviation 64 pizzas. Which of the following is closest to the proportion of pizzas sold greater than 350?</p>
    `,
    choices: [
      "0.023",
      "0.046",
      "0.977",
      "0.954"
    ],
    correctAnswer: 2,
    hint: "Find the z-score first.",
    explanation: "Choice C is correct. The z-score can be found using (350-478)/64 = -2. The proportion can be found on a calculator. 2nd VARS-> normalcdf-> normalcdf(-2, 10000000, 0, 1)= 0.977"
  },
    {
    question: 
      `<p>A small business owner has created a linear regression model to predict the number of new customers who will visit a shop based on the number of times the owner has an advertisement played on the radio. What is the explanatory variable and what is the response variable?</p>
    `,
    choices: [
      "Explanatory: number of new customers; response: number of times the advertisement is played.",
      "Explanatory: number of times the advertisement is played; response: number of new customers.",
      "Explanatory: number of purchases made by customers; response: number of times the advertisement is played.",
      "Explanatory: number of previous customers; response: number of new customers."
    ],
    correctAnswer: 1,
    hint: "The explanatory variable is used to explain or predict the value of the response variable. The response variable is the outcome you are measuring.",
    explanation: "Choice B is correct. The explanatory variable is what is being used to predict, which is the number of times the advertisement is played. The response variable is what is to be predicted. In this case, it is the number of new customers who will visit the shop."
  },
       {
    question: 
      `<p>Bankers at a large financial institution created the linear regression model d̂ = 0.37-0.0004s to predict the proportion of customers who would default on their loans, d, based on the customer's credit score, s. For a customer with a credit score of 700, which of the following is true? </p>
    `,
    choices: [
      "The default proportion is predicted to be approximately 1.75 million.",
      "The default proportion will be approximately 1.75 million.",
      "The default proportion is predicted to be 0.28.",
      "The default proportion is predicted to be 0.09."
    ],
    correctAnswer: 3,
    hint: "Plug in 700 for s.",
    explanation: "Choice D is correct. The predicted proportion of customers defaulting on their loans is found by substituting 700 for s in the regression equation, getting d̂=0.37-0.0004(700)=0.09. The default proportion is predicted to be 0.09."
  },
         {
    question: 
      `<p>A sales analyst, Linda, has been studying the effect of increasing advertising spending on product sales. Sofia conducts several experiments, each time spending less than $1,000 in advertising. When she analyzed the relationship between x=advertising spending and y=product sales, the relationship was linear with r=0.90. Her boss is thrilled and asks her to estimate product sales for $100,000 in advertising spending. Is it appropriate for her to calculate a predicted amount of product sales with advertising spending of $100,000 ?</p>
    `,
    choices: [
      "Yes, because the association is linear.",
      "No, because $100,000 is much greater than the values used in the experiment.",
      "Yes, because the association is strong.",
      "No, because the value of the correlation is not equal to 1."
    ],
    correctAnswer: 1,
    hint: "Linear regressions are only good for making predictions inside of the data range.",
    explanation: "Choice B is correct. Predicting sales based on a value well beyond the interval that was used to create the model results in less reliable estimates and would not be appropriate. This is called extrapolation."
  },
         {
    question: 
      `<p>A researcher studying koi fish collected data on three variables, A, B, and C. The following residual plots show the residual for a model for predicting each variable from the age of the fish.</p>
<img src="https://i.ibb.co/V03ndP9g/Screen-Shot-2025-04-20-at-2-49-14-AM.png" alt="Height Box Plot" class="question-image" />
      <p>A conclusion that a linear model between the variable and age is appropriate is supported by which plot or plots?</p>
    `,
    choices: [
      "The plot for variable B only.",
      "The plot for variable C only.",
      "The plot for variable A only.",
      "The plots for variables A and C."
    ],
    correctAnswer: 2,
    hint: "There must be no pattern.",
    explanation: "Choice C is correct. The residual plot for variable A indicates that a linear model is appropriate for relating variable A to age, since this is the only residual plot in which there is no discernible pattern in the scatter of points."
  },
        {
  question: `<p>A marketing consultant created a linear regression model to predict the number of units sold by a client based on the amount of money spent on marketing by the client. Which of the following is the best graphic to use to evaluate the appropriateness of the model?</p>`,
  choices: [
    "A dotplot",
    "A histogram",
    "A residual plot",
    "A boxplot"
  ],
  correctAnswer: 2,
  hint: "Residual plots help determine whether a linear model is appropriate by showing patterns in the residuals.",
  explanation: "Choice C is correct. A residual plot is used to evaluate how well a linear model fits the data. If the residuals show no pattern, then the linear model is appropriate."
},
         {
  question: `<p>The following is a residual plot from a regression of a variable with the independent variable <em>x</em>.</p>
     <img src="https://i.ibb.co/4nS6dQ0y/Screen-Shot-2025-04-19-at-3-43-07-AM.png" alt="Residual Plot" class="question-image" />
  <p>Based on the plot, is it reasonable to conclude that a linear model is appropriate?</p>`,
  choices: [
    "Yes, because the plot shows no apparent pattern.",
    "Yes, because the points in the plot display less variation as x increases.",
    "Yes, because the sum of the residuals is close to zero.",
    "No, because the plot shows no apparent pattern."
  ],
  correctAnswer: 0,
  hint: "A residual plot with no pattern indicates that a linear model fits well.",
  explanation: "Choice A is correct. When a residual plot shows no clear pattern, it suggests that a linear model is appropriate for the data."
},
{
  question: `<p>A chain of coffee shops wants to study the relationship between sales at two of its branches, Eastside and Westside. The sales amount each day was recorded for 10 days at each branch. The least-squares regression line is <em>ŷ = -3,000 + 1.2x</em>, where <em>x</em> represents daily sales at Eastside and <em>ŷ</em> represents daily sales at Westside. If the average daily sales at Westside is $45,000, what is the mean of the 10 daily sales amounts for Eastside?</p>`,
  choices: [
    "$35,000",
    "$40,000",
    "$42,000",
    "$45,000"
  ],
  correctAnswer: 1,
  hint: "Plug the mean of y into the regression equation and solve for x.",
  explanation: "Choice B is correct. Using the regression equation, we substitute 45,000 for ŷ: 45,000 = -3,000 + 1.2x → 1.2x = 48,000 → x = 40,000."
},
{
  question: `<p>The least-squares regression model is <em>ŷ = -2.8 + 4.7x</em> and the correlation coefficient is <em>r = 0.72</em>. Which of the following is closest to the proportion of variation in <em>y</em> that <strong>cannot</strong> be explained by the explanatory variable?</p>`,
  choices: [
    "48%",
    "62%",
    "56%",
    "34%"
  ],
  correctAnswer: 0,
  hint: "Use 1 - r² to find the unexplained variation.",
  explanation: "Choice A is correct. r² = 0.72² = 0.5184. So, 1 - 0.5184 = 0.4816, or approximately 48% of the variation in y is unexplained."
},
{
  question: `<p>An environmental scientist created a linear model to predict algae growth from water temperature (in °C). The slope of the model was 2.5 cm per degree, the standard deviation of algae growth was 4 cm, and the standard deviation of the water temperatures was 1°C. What is the value of the correlation coefficient?</p>`,
  choices: [
    "0.015",
    "0.10",
    "0.25",
    "0.625"
  ],
  correctAnswer: 3,
  hint: "Use the formula: slope = r × (sy / sx).",
  explanation: "Choice D is correct. Using slope = r × (sy / sx), we solve 2.5 = r × (4/1) → r = 0.625."
},
{
  question: `<p>The following scatterplot shows a company’s monthly sales, in thousands of dollars, versus monthly advertising dollars spent, in thousands of dollars.</p>
     <img src="https://i.ibb.co/LzRdRP76/Screen-Shot-2025-04-19-at-3-44-00-AM.png" alt="Sales vs Advertising" class="question-image" />
  <p>Which of the following points is most likely a high-leverage point with respect to a regression of monthly sales versus advertising dollars?</p>`,
  choices: [
    "(5.1, 105)",
    "(5.8, 110)",
    "(6.0, 125)",
    "(6.7, 108)"
  ],
  correctAnswer: 0,
  hint: "A high-leverage point has an unusual x-value (far left or far right).",
  explanation: "Choice A is correct. The point (5.1, 105) has an x-value far from the others, making it a high-leverage point."
},
{
  question: `<p>The following scatterplot shows the ages, in years, of 12 of the wealthiest people in the world along with their net worth, in billions of dollars. The data point at age 83 is labeled Q.</p>
     <img src="https://i.ibb.co/YBqP7txz/Screen-Shot-2025-04-19-at-3-44-46-AM.png" alt="Log Regression Graph" class="question-image" />
<p>Suppose point Q is removed from the data set. Which of the following is likely not affected by the removal?</p>
`,
  choices: [
    "The sign of the slope coefficient",
    "The value of the slope coefficient",
    "The sum of the squared residuals",
    "The correlation coefficient"
  ],
  correctAnswer: 0,
  hint: "The direction will not change.",
  explanation: "Choice A is correct. Although removing point Q will change the least squares regression line significantly, there is a positive relationship between the variables whether or not point Q is considered in the data set."
},
{
  question: `<p>Employees at a library are sorting returned books. The time, in minutes, it takes to sort them depends on the number of books in each return. A regression was performed on the square root of the number of books to predict the sorting time. The table shows the regression output. What is the predicted time to sort a return with 22 books?</p>
     <img src="https://i.ibb.co/wqCN9P9/Screen-Shot-2025-04-19-at-3-45-51-AM.png" alt="Regression Table" class="question-image" />`,
  choices: [
    "7.99",
    "16.06",
    "17.29",
    "27.49"
  ],
  correctAnswer: 1,
  hint: "Use the formula: time = constant + coefficient × sqrt(x), where x = 22.",
  explanation: "Choice B is correct. time = 3.0979 + 2.7633 × √22 ≈ 3.0979 + 2.7633 × 4.69 ≈ 3.0979 + 12.97 ≈ 16.06 minutes."
}
];


let current = 0;
let userAnswers = {}; // Tracks user selections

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

    // update current question number display
    document.getElementById("current-q").textContent = index + 1;
    updateDropdownUI();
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

    localStorage.setItem("quizProgress", current);
    localStorage.setItem("quizAnswers", JSON.stringify(userAnswers));
  });

  skipBtn.addEventListener("click", () => {
    userAnswers[current] = null;
    feedbackEl.innerHTML = `⏭️ Skipped.<br><br><strong>Explanation:</strong> ${questions[current].explanation}`;
    feedbackEl.style.color = "#666";
    nextBtn.style.display = "inline-block";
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

  // 🟦 Dropdown Navigation Logic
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
    container.innerHTML = ""; // clear previous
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

// For lesson sidebar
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