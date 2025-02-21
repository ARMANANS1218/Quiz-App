import React, { useState } from 'react';
import quizData from '../data/quizData.json';
import { Box, Typography, Button } from '@mui/material';
import Question from './Question';
import Timer from './Timer';

const Quiz = ({ onQuizComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [feedback, setFeedback] = useState('');

  const currentQuestion = quizData[currentIndex];

  // Timer callback when time is up
  const handleTimeUp = () => {
    if (selectedOption === null) {
      setFeedback(`Time's up! Correct answer: ${currentQuestion.correctAnswer}`);
    }
    setTimeout(handleNextQuestion, 2000);
  };

  // Handle answer submission
  const handleAnswer = (selected) => {
    if (selectedOption !== null) return; // Prevent multiple submissions
    setSelectedOption(selected);

    let isCorrect = false;
    if (currentQuestion.type === 'multiple-choice') {
      isCorrect = selected === currentQuestion.correctAnswer;
    } else if (currentQuestion.type === 'integer') {
      // Compare numerical values
      isCorrect = Number(selected) === Number(currentQuestion.correctAnswer);
    }

    if (isCorrect) {
      setScore((prev) => prev + 1);
      setFeedback('Correct!');
    } else {
      setFeedback(`Wrong! Correct answer is ${currentQuestion.correctAnswer}`);
    }
  };

  // Proceed to the next question or complete the quiz
  const handleNextQuestion = () => {
    setSelectedOption(null);
    setFeedback('');
    if (currentIndex < quizData.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onQuizComplete({ score, total: quizData.length, date: new Date().toISOString() });
    }
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Question {currentIndex + 1} of {quizData.length}
      </Typography>
      {/* <Timer duration={30} onTimeUp={handleTimeUp} /> */}
      <Timer duration={600} onTimeUp={handleTimeUp}  />

      <Question
        question={currentQuestion}
        selectedOption={selectedOption}
        onAnswer={handleAnswer}
        feedback={feedback}
      />
      {selectedOption !== null && (
        <Box mt={2}>
          <Button variant="contained" onClick={handleNextQuestion}>
            Next
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default Quiz;
