import { useDispatch, useSelector } from "react-redux";
import { selectAnswer } from "../features/questionnaire/questionnaireSlice";
import styles from "./Question.module.css";

const Question = ({ question }) => {
  const dispatch = useDispatch();
  const selectedAnswer = useSelector(
    (state) => state.questionnaire.answers[question.id],
  );

  return (
    <div className={styles.container}>
      <h3 className={styles.questionTitle}>{question.text}</h3>
      {question.options.map((option, index) => (
        <div key={index} className={styles.option}>
          <input
            type="radio"
            name={question.id}
            checked={selectedAnswer === index}
            onChange={() =>
              dispatch(
                selectAnswer({ questionId: question.id, answerIndex: index }),
              )
            }
          />
          {option}
        </div>
      ))}
    </div>
  );
};
export default Question;
