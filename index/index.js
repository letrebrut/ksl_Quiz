// index/index.js

const ROUTES = {
  signQuiz: '../word_quiz/frontend/word_quiz.html'
};

function goQuiz(type) {
  if (type === 'sign') {
    location.href = ROUTES.signQuiz;
  }
}
