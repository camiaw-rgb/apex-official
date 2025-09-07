function getCoterminalAngle(angle) {
  let result = angle % 360;
  if (result < 0) {
    result += 360;
  }
  return result;
}

function checkAnswer() {
  const input = document.getElementById("angleInput").value;
  const feedback = document.getElementById("feedback");
  const explanation = document.getElementById("explanation");
  const correct = getCoterminalAngle(-549); // 171°

  if (input === "") {
    feedback.textContent = "Please enter a value.";
    feedback.className = "feedback incorrect";
    explanation.textContent = "";
    return;
  }

  if (parseInt(input) === correct) {
    feedback.textContent = "Correct!";
    feedback.className = "feedback correct";
  } else {
    feedback.textContent = "Incorrect.";
    feedback.className = "feedback incorrect";
  }

  explanation.textContent = `Explanation: Add 360° repeatedly to -549° until you get a value between 0° and 360°.
-549 + 360 = -189  
-189 + 360 = 171  
So, the correct coterminal angle is 171°.`;
}