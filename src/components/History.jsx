import React from 'react';
import { Box, Typography, Button, List, ListItem, ListItemText } from '@mui/material';

const History = ({ attemptHistory, onBack }) => {
  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Quiz Attempt History
      </Typography>
      {attemptHistory.length === 0 ? (
        <Typography>No attempts yet.</Typography>
      ) : (
        <List>
          {attemptHistory.map((attempt, index) => (
            <ListItem key={index}>
              <ListItemText
                primary={`Attempt ${index + 1}: Score ${attempt.score}`}
                secondary={`Date: ${new Date(attempt.date).toLocaleString()}`}
              />
            </ListItem>
          ))}
        </List>
      )}
      <Box mt={2}>
        <Button variant="contained" onClick={onBack}>
          Back to Home
        </Button>
      </Box>
    </Box>
  );
};

export default History;
