import { useSelector } from "react-redux";
import styles from "./Result.module.css";

const Result = () => {
  const { score, isSubmitted, questions } = useSelector(
    (state) => state.questionnaire,
  );

  if (!isSubmitted) return null;

  return (
    <div className={styles.result}>
      <h2>
        Your Score: {score} / {questions.length}
      </h2>
    </div>
  );
};
export default Result;
