import React, { useState } from 'react';
import { Box, Typography, Button, Stack, TextField } from '@mui/material';

const Question = ({ question, selectedOption, onAnswer, feedback }) => {
  const [inputValue, setInputValue] = useState("");

  if (question.type === "multiple-choice") {
    return (
      <Box mt={2}>
        <Typography variant="subtitle1" gutterBottom>
          {question.question}
        </Typography>
        <Stack spacing={2}>
          {question.options.map((option, index) => (
            <Button
              key={index}
              variant={selectedOption === option ? "contained" : "outlined"}
              color={
                selectedOption
                  ? option === question.correctAnswer
                    ? "success"
                    : option === selectedOption
                    ? "error"
                    : "primary"
                  : "primary"
              }
              onClick={() => onAnswer(option)}
              disabled={!!selectedOption}
            >
              {option}
            </Button>
          ))}
        </Stack>
        {feedback && (
          <Typography variant="body1" mt={2}>
            {feedback}
          </Typography>
        )}
      </Box>
    );
  } else if (question.type === "integer") {
    return (
      <Box mt={2}>
        <Typography variant="subtitle1" gutterBottom>
          {question.question}
        </Typography>
        <TextField
          label="Your Answer"
          variant="outlined"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          type="number"
          disabled={!!selectedOption}
        />
        <Box mt={2}>
          <Button
            variant="contained"
            onClick={() => onAnswer(inputValue)}
            disabled={!!selectedOption || inputValue === ""}
          >
            Submit Answer
          </Button>
        </Box>
        {feedback && (
          <Typography variant="body1" mt={2}>
            {feedback}
          </Typography>
        )}
      </Box>
    );
  } else {
    return null;
  }
};

export default Question;
