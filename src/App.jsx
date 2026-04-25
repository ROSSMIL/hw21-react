import { useDispatch, useSelector } from "react-redux";
import { submitQuiz } from "./features/questionnaire/questionnaireSlice";
import Question from "./components/Question";
import Result from "./components/Result";
import styles from "./App.module.css";

const App = () => {
  const questions = useSelector((state) => state.questionnaire.questions);
  const dispatch = useDispatch();

  return (
    <div className={styles.appContainer}>
      <h1>Questionnaire</h1>
      {questions.map((q) => (
        <Question key={q.id} question={q} />
      ))}
      <button
        className={styles.submitButton}
        onClick={() => dispatch(submitQuiz())}
      >
        Submit
      </button>
      <Result />
    </div>
  );
};

export default App;
