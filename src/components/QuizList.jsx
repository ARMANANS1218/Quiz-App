import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import homeImage from '../assets/homeImage.jpg'; // Import your image

const QuizList = ({ onStartQuiz }) => {
  return (
    <Box textAlign="center" sx={{ mt: 4 }}>
      {/* Banner Image */}
      <Box mb={3}>
        <img 
          src={homeImage} 
          alt="Quiz Banner" 
          style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px' }} 
        />
      </Box>
      <Typography variant="h6" gutterBottom>
        Welcome to the Quiz Platform!
      </Typography>
      <Button variant="contained" color="primary" onClick={onStartQuiz}>
        Start Quiz
      </Button>
    </Box>
  );
};

export default QuizList;
