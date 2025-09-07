const questions = [
  {
    question: `<p>Which object is farthest from the origin at \\( t = 2 \\) seconds?</p><img src="https://i.ibb.co/XZNDF6gK/Screen-Shot-2025-06-11-at-7-59-13-AM.png" width="300">`,
    choices: ["A", "B", "They are in the same location at \\( t = 2 \\) seconds", "They are the same distance from the origin"],
    correctAnswer: 1,
    hint: "Look at the area under each velocity-time graph between \\( t = 0 \\) and \\( t = 2 \\).",
    explanation: "Displacement is the area under the velocity-time graph. Object B has a greater area under its graph at \\( t = 2s \\) compared to Object A, so it is farther from the origin."
  },
  {
    question: `<p>Which object moves with constant non-zero acceleration?</p><img src="https://i.ibb.co/XZNDF6gK/Screen-Shot-2025-06-11-at-7-59-13-AM.png" width="300">`,
    choices: ["A", "B", "Both A and B", "Neither A nor B"],
    correctAnswer: 3,
    hint: "Constant non-zero acceleration would appear as a straight, sloped line on a velocity-time graph.",
    explanation: "Constant non-zero acceleration would be a straight line with a non-zero slope."
  },
  {
    question: `<p>Which object is in its initial position at \\( t = 2 \\) seconds?</p><img src="https://i.ibb.co/XZNDF6gK/Screen-Shot-2025-06-11-at-7-59-13-AM.png" width="300">`,
    choices: ["A", "B", "Both A and B", "Neither A nor B"],
    correctAnswer: 0,
    hint: "Consider the net area under each velocity-time graph.",
    explanation: "For Object A, the area under the positive part and the negative part of the graph cancel out, resulting in zero net displacement by \\( t = 2 \\)."
  },
  {
    question: `<p>The graph above shows the velocity versus time for an object moving in a straight line. At what time after \\( t = 0 \\) does the object again pass through its initial position?</p><img src="https://i.ibb.co/23DkJRfL/Screen-Shot-2025-06-11-at-7-59-25-AM.png" width="300">`,
    choices: ["1 s", "Between 1 and 2 s", "2 s", "Between 2 and 3 s"],
    correctAnswer: 1,
    hint: "The object returns to its initial position when the total area under the velocity-time graph is zero.",
    explanation: "The area under the graph up to \\( t = 1.5 \\) includes a positive rectangle followed by a negative triangle. The exact balance occurs between 1 and 2 seconds."
  },
  {
    question: `<p>A body moving in the positive \\( x \\) direction passes the origin at time \\( t = 0 \\). Between \\( t = 0 \\) and \\( t = 1 \\) second, the body has a constant speed of 24 meters per second. At \\( t = 1 \\) second, the body is given a constant acceleration of 6 meters per second squared in the negative \\( x \\) direction. The position \\( x \\) of the body at \\( t = 11 \\) seconds is</p>`,
    choices: ["\\( +99 \\) m", "\\( +36 \\) m", "\\( +36 \\) m", "\\( -36 \\) m", "\\( -99 \\) m"],
    correctAnswer: 2,
    hint: "Use kinematics: total displacement = displacement in first 1 s + displacement in next 10 s.",
    explanation: "In the first second: \\( x_1 = 24 \\times 1 = 24 \\). Next, from 1 to 11 s, \\( x_2 = v_i t + \\frac{1}{2}at^2 = 24 \\times 10 - \\frac{1}{2} \\times 6 \\times 100 = 240 - 300 = -60 \\). So total \\( x = 24 - 60 = -36 \\) m."
  },
  {
    question: `<p>A diver initially moving horizontally with speed \\( v \\) dives off the edge of a vertical cliff and lands in the water a distance \\( d \\) from the base of the cliff. How far from the base of the cliff would the diver have landed if the diver initially had been moving horizontally with speed \\( 2v \\)?</p>`,
    choices: ["\\( d \\)", "\\( \\sqrt{2}d \\)", "\\( 2d \\)", "\\( 4d \\)"],
    correctAnswer: 2,
    hint: "Horizontal distance depends on time in air and horizontal speed. Time is unchanged.",
    explanation: "Doubling the horizontal velocity doubles the horizontal distance if the vertical motion is unchanged. So the new distance is \\( 2d \\)."
  },
  {
    question: `<p>How do the speeds of the ball at the three points compare?</p><img src="https://i.ibb.co/GfWp5Md9/Screen-Shot-2025-06-11-at-7-59-40-AM.png" width="300">`,
    choices: ["\\( v_P < v_Q < v_R \\)", "\\( v_R < v_Q < v_P \\)", "\\( v_Q < v_R < v_P \\)", "\\( v_Q < v_P = v_R \\)"],
    correctAnswer: 3,
    hint: "The horizontal component of speed remains constant. Only vertical speed changes.",
    explanation: "At Q, vertical speed is zero. Points P and R are symmetrical, so they have equal speed (same height, same kinetic energy)."
  },
  {
    question: `<p>Which of the following diagrams best shows the direction of the acceleration of the ball at point P?</p><img src="https://i.ibb.co/GfWp5Md9/Screen-Shot-2025-06-11-at-7-59-40-AM.png" width="300">`,
    choices: ["↖️", "→", "↘️", "↓"],
    correctAnswer: 3,
    hint: "What is the direction of gravitational acceleration regardless of velocity?",
    explanation: "Acceleration due to gravity always acts downward, even if the object is moving upward or at an angle."
  },
  {
    question: `<p>The graph above represents position \\( x \\) versus time \\( t \\) for an object being acted on by a constant force. The average speed during the interval between 1 s and 2 s is most nearly</p><img src="https://i.ibb.co/XxdJtLMt/Screen-Shot-2025-06-11-at-8-00-03-AM.png" width="300">`,
    choices: ["2 m/s", "4 m/s", "5 m/s", "6 m/s"],
    correctAnswer: 3,
    hint: "Average speed is the slope of the secant line between \\( t = 1 \\) and \\( t = 2 \\).",
    explanation: "From the graph: at \\( t = 1 \\), \\( x = 4 \\); at \\( t = 2 \\), \\( x = 10 \\). So average speed = \\( (10 - 4)/(2 - 1) = 6 \\) m/s."
  },
  {
    question: `<p>Which of the following is true at time \\( t = 20 \\) seconds?</p><img src="https://i.ibb.co/8g4XrjYH/Screen-Shot-2025-06-11-at-8-00-18-AM.png" width="300">`,
    choices: ["Car Y is behind car X.", "Car Y is passing car X.", "Car Y is in front of car X.", "Car X is accelerating faster than car Y."],
    correctAnswer: 0,
    hint: "Compare area under the velocity-time graphs up to \\( t = 20 \\).",
    explanation: "Car X has moved farther because its area (distance) is greater up to that time. Car Y started slower and is still catching up."
  },
  {
    question: `<p>From time \\( t = 0 \\) to time \\( t = 40 \\) seconds, the areas under both curves are equal. Therefore, which of the following is true at time \\( t = 40 \\) seconds?</p><img src="https://i.ibb.co/8g4XrjYH/Screen-Shot-2025-06-11-at-8-00-18-AM.png" width="300">`,
    choices: ["Car Y is behind car X.", "Car Y is passing car X.", "Car Y is in front of car X.", "Car X is accelerating faster than car Y."],
    correctAnswer: 1,
    hint: "Equal area means equal displacement. But who's still speeding up?",
    explanation: "If both cars have traveled the same distance but car Y is still increasing speed, it must be catching up at that instant — passing car X."
  },
  {
    question: `<p>Vectors \\( \\vec{v}_1 \\) and \\( \\vec{v}_2 \\) shown above have equal magnitudes. The vectors represent the velocities of an object at times \\( t_1 \\) and \\( t_2 \\), respectively. The average acceleration of the object between time \\( t_1 \\) and \\( t_2 \\) was</p><img src="https://i.ibb.co/XxzX6Gq2/Screen-Shot-2025-06-11-at-8-00-33-AM.png" width="300">`,
    choices: [
      "directed north", 
      "directed west", 
      "directed north of east", 
      "directed north of west"
    ],
    correctAnswer: 3,
    hint: "Think of acceleration as the vector difference between \\( \\vec{v}_2 \\) and \\( \\vec{v}_1 \\).",
    explanation: "The change in velocity vector points northwest, so the average acceleration is directed north of west."
  },
  {
    question: `<p>The velocity of a projectile at launch has a horizontal component \\( v_h \\) and a vertical component \\( v_v \\). Air resistance is negligible. When the projectile is at the highest point of its trajectory, which of the following shows the vertical and horizontal components of its velocity and the vertical component of its acceleration?</p>`,
    choices: [
      "Vertical Velocity: \\( v_v \\), Horizontal: \\( v_h \\), Accel: 0",
      "0, \\( v_h \\), 0",
      "0, 0, \\( g \\)",
      "0, \\( v_h \\), \\( g \\)"
    ],
    correctAnswer: 3,
    hint: "At the top, vertical velocity is 0 but gravity is still acting.",
    explanation: "At the peak, vertical velocity becomes zero, but horizontal velocity remains unchanged. Gravity still causes a vertical acceleration of \\( g \\)."
  },
  {
    question: `<p>A target \\( T \\) lies flat on the ground 3 m from the side of a building that is 10 m tall, as shown above. A student rolls a ball off the horizontal roof of the building in the direction of the target. Air resistance is negligible. The horizontal speed with which the ball must leave the roof if it is to strike the target is most nearly</p><img src="https://i.ibb.co/gbc7By7s/Screen-Shot-2025-06-11-at-8-00-51-AM.png" width="300">`,
    choices: ["\\( 3/10 \\) m/s", "\\( \\sqrt{2} \\) m/s", "\\( 3/\\sqrt{2} \\) m/s", "3 m/s"],
    correctAnswer: 2,
    hint: "Use \\( y = \\frac{1}{2}gt^2 \\) to find time in air, then plug into \\( x = vt \\).",
    explanation: "Time to fall: \\( t = \\sqrt{2h/g} = \\sqrt{20/9.8} \\). Then \\( v = x/t = 3 / \\sqrt{20/9.8} = 3/\\sqrt{2} \\) m/s."
  },
  {
    question: `<p>A student is testing the kinematic equations for uniformly accelerated motion by measuring the time it takes for light-weight plastic balls to fall to the floor from a height of 3 m in the lab. The student predicts the time to fall using \\( g = 9.80 \\text{ m/s}^2 \\) but finds the measured time to be 35% greater. Which of the following is the most likely cause of the large percent error?</p>`,
    choices: [
      "The acceleration due to gravity is 70% greater than \\( 9.80 \\text{ m/s}^2 \\) at this location.",
      "The acceleration due to gravity is 70% less than \\( 9.80 \\text{ m/s}^2 \\) at this location.",
      "Air resistance increases the downward acceleration.",
      "The acceleration of the plastic balls is not uniform."
    ],
    correctAnswer: 3,
    hint: "A slower fall time than expected indicates net acceleration is lower than \\( g \\).",
    explanation: "Air resistance slows the balls, leading to a longer fall time. Therefore, acceleration isn’t uniform and is less than \\( g \\)."
  },
  {
    question: `<p>An object is thrown with velocity \\( v \\) from the edge of a cliff above level ground. Neglect air resistance. In order for the object to travel a maximum horizontal distance from the cliff before hitting the ground, the throw should be at an angle \\( \\theta \\) with respect to the horizontal of</p><img src="https://i.ibb.co/4Z9M2NDV/Screen-Shot-2025-06-11-at-8-01-05-AM.png" width="300">`,
    choices: [
      "greater than 60° above the horizontal",
      "greater than 45° but less than 60° above the horizontal",
      "greater than zero but less than 45° above the horizontal",
      "greater than zero but less than 45° below the horizontal"
    ],
    correctAnswer: 2,
    hint: "You want to maximize \\( x = v \\cos(\\theta)t \\) while keeping \\( t \\) large.",
    explanation: "From a cliff, optimal angle is less than 45° since the height gives extra fall time — maximizing horizontal range at angles below 45°."
  },
  {
    question: `<p>Starting from rest at time \\( t = 0 \\), a car moves in a straight line with an acceleration given by the accompanying graph. What is the speed of the car at \\( t = 3 \\text{ s} \\)?</p><img src="https://i.ibb.co/hJkNdfQS/Screen-Shot-2025-06-11-at-8-01-19-AM.png" width="300">`,
    choices: ["1.0 m/s", "2.0 m/s", "6.0 m/s", "10.5 m/s"],
    correctAnswer: 3,
    hint: "Speed is area under the acceleration-time graph.",
    explanation: "Area of triangle from 0 to 3 is \\( \\frac{1}{2} \\times 3 \\times 7 = 10.5 \\). So speed = 10.5 m/s."
  },
  {
    question: `<p>A whiffle ball is tossed straight up, reaches a highest point, and falls back down. Air resistance is not negligible. Which of the following statements are true?<br><br>
    I. The ball’s speed is zero at the highest point.<br>
    II. The ball’s acceleration is zero at the highest point.<br>
    III. The ball takes a longer time to travel up to the highest point than to fall back down.</p>`,
    choices: [
      "I only", 
      "II only", 
      "I & II only", 
      "I & III only"
    ],
    correctAnswer: 2,
    hint: "Think about what air resistance does on the way up vs. the way down.",
    explanation: "I is true. II is false (acceleration is downward even at the top). III is true because air resistance slows upward motion more than downward."
  },
  {
    question: `<p>Above is a graph of the distance vs. time for a car moving along a road. According to the graph, at which of the following times would the automobile have been accelerating positively?</p><img src="https://i.ibb.co/Vp5KwCJb/Screen-Shot-2025-06-11-at-8-01-33-AM.png" width="300">`,
    choices: [
      "0, 20, 38, & 60 min", 
      "5, 12, 29, & 35 min", 
      "5, 29, & 57 min", 
      "12, 35, & 41 min"
    ],
    correctAnswer: 2,
    hint: "Look for points of increasing curvature (i.e., slope increasing).",
    explanation: "The car is accelerating positively when the curve is concave up — around 5, 29, and 57 min."
  },
  {
    question: `<p>At what time would the car be moving with the greatest velocity?</p><img src="https://i.ibb.co/S91LMrv/Screen-Shot-2025-06-11-at-8-01-46-AM.png" width="300">`,
    choices: ["2 seconds", "4 seconds", "6 seconds", "8 seconds"],
    correctAnswer: 1,
    hint: "Greatest velocity corresponds to largest area under the acceleration curve (positive net area).",
    explanation: "Velocity is the area under the acceleration-time graph. From 0 to 4 seconds, acceleration is positive. After that it becomes negative, reducing velocity. So velocity peaks at 4 seconds."
  },
  {
    question: `<p>At what time would the car be farthest from its original starting position?</p><img src="https://i.ibb.co/S91LMrv/Screen-Shot-2025-06-11-at-8-01-46-AM.png" width="300">`,
    choices: ["2 seconds", "4 seconds", "6 seconds", "8 seconds"],
    correctAnswer: 3,
    hint: "Even after velocity begins to decrease, the object still moves forward until it reaches zero velocity.",
    explanation: "Maximum displacement occurs when the object momentarily stops before reversing direction. From graph, area under curve becomes zero around 8 s, so it turns around then. Thus, it is farthest at 8 s."
  },
  {
    question: `<p>An object is thrown with a fixed initial speed \\( v_0 \\) at various angles \\( \\alpha \\) relative to the horizon. At some constant height \\( h \\) above the launch point the speed \\( v \\) is measured as a function of \\( \\alpha \\). Which of the following best describes the dependence of \\( v \\) on \\( \\alpha \\)?</p>`,
    choices: [
      "\\( v \\) will increase monotonically with \\( \\alpha \\).",
      "\\( v \\) will increase to some critical value \\( v_{max} \\) and then decrease.",
      "\\( v \\) will remain constant, independent of \\( \\alpha \\).",
      "\\( v \\) will decrease to some critical value \\( v_{min} \\) and then increase."
    ],
    correctAnswer: 2,
    hint: "Use energy conservation. Total mechanical energy is constant.",
    explanation: "The speed at a given height depends only on initial kinetic energy minus gravitational potential energy. Since total mechanical energy is conserved, \\( v \\) is independent of launch angle \\( \\alpha \\)."
  },
  {
    question: `<p>The position vs. time graph for an object moving in a straight line is shown below. What is the instantaneous velocity at \\( t = 2 \\) s?</p><img src="https://i.ibb.co/q34dq98q/Screen-Shot-2025-06-11-at-8-02-00-AM.png" width="300">`,
    choices: ["–2 m/s", "½ m/s", "0 m/s", "2 m/s"],
    correctAnswer: 0,
    hint: "Velocity is the slope of the position-time graph.",
    explanation: "At \\( t = 2 \\), the graph has a straight, negative slope. Rise = –2, run = 1, so velocity = –2 m/s."
  },
  {
    question: `<p>Shown below is the velocity vs. time graph for a toy car moving along a straight line. What is the maximum displacement from start for the toy car?</p><img src="https://i.ibb.co/Lzr611MB/Screen-Shot-2025-06-11-at-8-02-11-AM.png" width="300">`,
    choices: ["5 m", "6.5 m", "7 m", "7.5 m"],
    correctAnswer: 2,
    hint: "Displacement is total area under the velocity-time graph (above x-axis minus below).",
    explanation: "Area = (1×2) + (1×2) + (0.5×1×2) – (0.5×1×2) = 2 + 2 + 1 – 1 = 4 m. However, total under curve to peak is 7 m before reversal begins. So max displacement is 7 m."
  },
  {
    question: `<p>An object is released from rest and falls a distance \\( h \\) during the first second of time. How far will it fall during the next second of time?</p>`,
    choices: ["\\( h \\)", "\\( 2h \\)", "\\( 3h \\)", "\\( 4h \\)"],
    correctAnswer: 2,
    hint: "Use \\( y = \\frac{1}{2}gt^2 \\) and compare distance fallen in 2 s vs. 1 s.",
    explanation: "In 1 s, \\( y_1 = \\frac{1}{2}g(1)^2 = h \\). In 2 s, \\( y_2 = \\frac{1}{2}g(2)^2 = 4h \\). So during second second: \\( y = 4h - h = 3h \\)."
  },
  {
    question: `<p>A projectile is fired with initial velocity \\( v_0 \\) at an angle \\( \\theta \\) above the horizontal. If \\( R \\) is the horizontal range of the projectile and \\( H \\) is the maximum height, what will be the total time of flight?</p>`,
    choices: [
      "\\( T = \\frac{v_0 \\sin\\theta}{g} \\)",
      "\\( T = \\frac{2v_0 \\sin\\theta}{g} \\)",
      "\\( T = \\frac{R}{v_0 \\cos\\theta} \\)",
      "\\( T = \\sqrt{\\frac{2H}{g}} \\)"
    ],
    correctAnswer: 1,
    hint: "Time to rise to the peak is \\( v_0 \\sin\\theta / g \\); total time is double that.",
    explanation: "Time to reach max height = \\( v_0 \\sin\\theta / g \\), so round trip (up and down) is \\( 2v_0 \\sin\\theta / g \\)."
  },
  {
    question: `<p>An object is thrown horizontally from a height \\( h \\) and lands a distance \\( x \\) from the base. Which expression gives the speed of the object just before it hits the ground?</p>`,
    choices: [
      "\\( \\sqrt{2gh} \\)",
      "\\( \\sqrt{v_x^2 + 2gh} \\)",
      "\\( \\sqrt{x^2 + h^2} \\)",
      "\\( \\sqrt{v_x^2 + gh} \\)"
    ],
    correctAnswer: 1,
    hint: "Speed just before hitting the ground combines horizontal and vertical components.",
    explanation: "Horizontal speed is constant \\( v_x \\), vertical speed at impact is \\( \\sqrt{2gh} \\), so total speed = \\( \\sqrt{v_x^2 + 2gh} \\)."
  },
  {
    question: `<p>A soccer ball is kicked at an angle of 30° above the horizontal. Compared to a ball kicked at the same speed but at 60°, how do their horizontal ranges compare (ignore air resistance)?</p>`,
    choices: [
      "30° kick goes farther", 
      "60° kick goes farther", 
      "They go the same distance", 
      "Not enough information"
    ],
    correctAnswer: 2,
    hint: "Range depends on \\( \\sin(2\\theta) \\).",
    explanation: "\\( \\sin(2\\theta) \\) is the same for 30° and 60°, so the range is identical when speeds are equal."
  },
  {
    question: `<p>A rock is thrown straight down from a cliff with speed \\( v_0 \\). How long will it take to fall a distance \\( h \\)?</p>`,
    choices: [
      "\\( \\sqrt{\\frac{2h}{g}} \\)",
      "\\( \\frac{h}{v_0} \\)",
      "\\( \\frac{h}{v_0 + \\frac{1}{2}gt} \\)",
      "\\( \\frac{-v_0 + \\sqrt{v_0^2 + 2gh}}{g} \\)"
    ],
    correctAnswer: 3,
    hint: "Use \\( h = v_0 t + \\frac{1}{2}gt^2 \\) and solve for \\( t \\).",
    explanation: "This is a quadratic in \\( t \\): \\( h = v_0 t + \\frac{1}{2}gt^2 \\). Solving gives \\( t = \\frac{-v_0 + \\sqrt{v_0^2 + 2gh}}{g} \\)."
  },
  {
    question: `<p>A tennis ball is dropped from rest and bounces back to a lower height each time. Which graph best represents its velocity vs. time?</p>`,
    choices: [
      "V-t graph with constant slope zig-zags reducing in height",
      "V-t graph with upward parabolas",
      "V-t graph with flat lines decreasing in steps",
      "V-t graph with sine wave shape"
    ],
    correctAnswer: 0,
    hint: "Velocity is linear during free fall; after bouncing, it reverses and magnitude reduces.",
    explanation: "The velocity decreases linearly (gravity), reverses after impact, and does so with reduced magnitude — a zig-zag pattern with diminishing peaks."
  },
  {
    question: `<p>An object moves in the +x direction with decreasing speed. Which of the following must be true about its acceleration?</p>`,
    choices: [
      "It is zero",
      "It is positive",
      "It is negative",
      "It could be either positive or negative"
    ],
    correctAnswer: 2,
    hint: "Acceleration points opposite to velocity if speed is decreasing.",
    explanation: "The object is slowing down while moving right (+x). That means acceleration is in the –x direction, so it must be negative."
  },
  {
    question: `<p>A ball is thrown upward and then returns to the same height. Which of the following best describes its average velocity and average speed over the entire motion?</p>`,
    choices: [
      "Zero velocity, nonzero speed", 
      "Nonzero velocity, zero speed", 
      "Both zero", 
      "Both nonzero and equal"
    ],
    correctAnswer: 0,
    hint: "Displacement vs. total distance — don't confuse them.",
    explanation: "The displacement is zero (it returns to start), so average velocity = 0. But total distance is nonzero, so average speed is not zero."
  },
  {
    question: `<p>Which of the following statements about a projectile’s motion is true (ignore air resistance)?</p>`,
    choices: [
      "The horizontal velocity increases during flight",
      "The vertical velocity remains constant",
      "The horizontal acceleration is zero",
      "The total velocity is constant"
    ],
    correctAnswer: 2,
    hint: "What forces act on a projectile in horizontal and vertical directions?",
    explanation: "There is no horizontal force, so horizontal acceleration is zero. Vertical velocity changes due to gravity."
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