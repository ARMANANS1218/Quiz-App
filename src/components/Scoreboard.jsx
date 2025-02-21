import React from 'react';
import { Box, Typography, Button, Stack } from '@mui/material';

const Scoreboard = ({ score, onRetake, onViewHistory }) => {
  return (
    <Box textAlign="center">
      <Typography variant="h5" gutterBottom>
        Quiz Completed!
      </Typography>
      <Typography variant="h6" gutterBottom>
        Your Score: {score}
      </Typography>
      <Stack direction="row" spacing={2} justifyContent="center" mt={2}>
        <Button variant="contained" color="primary" onClick={onRetake}>
          Retake Quiz
        </Button>
        <Button variant="outlined" color="secondary" onClick={onViewHistory}>
          View History
        </Button>
      </Stack>
    </Box>
  );
};

export default Scoreboard;
