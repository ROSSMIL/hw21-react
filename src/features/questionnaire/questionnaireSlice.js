import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  questions: [
    {
      id: 1,
      text: "Question 1?",
      options: ["Option 1", "Option 2"],
      correct: 0,
    },
    {
      id: 2,
      text: "Question 2?",
      options: ["Option 1", "Option 2"],
      correct: 1,
    },
    {
      id: 3,
      text: "Question 3?",
      options: ["Option 1", "Option 2"],
      correct: 0,
    },
  ],
  answers: {},
  score: 0,
  isSubmitted: false,
};

const questionnaireSlice = createSlice({
  name: "questionnaire",
  initialState,
  reducers: {
    selectAnswer: (state, action) => {
      const { questionId, answerIndex } = action.payload;
      state.answers[questionId] = answerIndex;
    },
    submitQuiz: (state) => {
      let correctCount = 0;
      state.questions.forEach((q) => {
        if (state.answers[q.id] === q.correct) {
          correctCount++;
        }
      });
      state.score = correctCount;
      state.isSubmitted = true;
    },
  },
});

export const { selectAnswer, submitQuiz } = questionnaireSlice.actions;
export default questionnaireSlice.reducer;
