import React, { useState, useEffect } from 'react';
import { Typography } from '@mui/material';

const Timer = ({ duration = 600, onTimeUp }) => {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }
    const timerId = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft, onTimeUp]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <Typography variant="body1" color="textSecondary">
      Time Left: {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
    </Typography>
  );
};

export default Timer;
