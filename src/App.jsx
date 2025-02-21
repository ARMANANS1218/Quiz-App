import React, { useState } from 'react';
import { Container, Box, Button, Typography } from '@mui/material';
import QuizList from './components/QuizList';
import Quiz from './components/Quiz';
import Scoreboard from './components/Scoreboard';
import History from './components/History';

const App = () => {
  const [currentView, setCurrentView] = useState('home'); // "home", "quiz", "scoreboard", "history"
  const [score, setScore] = useState(0);
  const [attemptHistory, setAttemptHistory] = useState([]);

  // Called when the quiz is completed
  const handleQuizComplete = (result) => {
    setScore(result.score);
    // Add the result to attempt history (and optionally persist using IndexedDB)
    const newHistory = [...attemptHistory, result];
    setAttemptHistory(newHistory);
    setCurrentView('scoreboard');
  };

  const handleRetakeQuiz = () => {
    setCurrentView('quiz');
  };

  const handleViewHistory = () => {
    setCurrentView('history');
  };

  const handleBackHome = () => {
    setCurrentView('home');
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Box textAlign="center" mb={4}>
        <Typography variant="h4" gutterBottom>
          Interactive Quiz Platform
        </Typography>
      </Box>
      {currentView === 'home' && (
        <QuizList onStartQuiz={() => setCurrentView('quiz')} />
      )}
      {currentView === 'quiz' && (
        <Quiz onQuizComplete={handleQuizComplete} />
      )}
      {currentView === 'scoreboard' && (
        <Scoreboard
          score={score}
          onRetake={handleRetakeQuiz}
          onViewHistory={handleViewHistory}
        />
      )}
      {currentView === 'history' && (
        <History attemptHistory={attemptHistory} onBack={handleBackHome} />
      )}
    </Container>
  );
};

export default App;
