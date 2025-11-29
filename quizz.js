const quizQuestions = [
  { question: "What is the capital of India?", answer: "new delhi" },
  { question: "Which language is primarily used for styling web pages?", answer: "css" },
  { question: "What does JS stand for?", answer: "javascript" },
  { question: "Which HTML tag is used to create a link?", answer: "a" },
  { question: "What is 2 + 2?", answer: "4" }
];

function runQuiz() {
  let score = 0;
  const total = quizQuestions.length;

  for (let i = 0; i < total; i++) {
    const qObj = quizQuestions[i];
    // show question and get user input
    let userInput = prompt(`Question ${i + 1}/${total}:\n${qObj.question}`);

    // If user pressed Cancel, treat as empty string
    if (userInput === null) userInput = "";

    // normalize input
    const normalized = userInput.toLowerCase().trim();

    // check answer
    if (normalized === qObj.answer.toLowerCase().trim()) {
      score++;
      alert("Correct ✅");
    } else {
      alert(`Wrong ❌\nCorrect answer: ${qObj.answer}`);
    }
  }

  // final score
  alert(`Quiz finished!\nYour score: ${score} out of ${total}`);
}

// Run the quiz
runQuiz();
