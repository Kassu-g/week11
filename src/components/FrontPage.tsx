import React, { useState, useEffect } from 'react';
import { Button, Card, CardContent, Typography, CircularProgress, Stack } from '@mui/material';
import { Joke } from '../types';

interface FrontPageProps {
  saveJoke?: (j: Joke) => void;
}

export const FrontPage: React.FC<FrontPageProps> = ({ saveJoke }) => {
  const [joke, setJoke] = useState<Joke | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchJoke = () => {
    const controller = new AbortController();
    setLoading(true);
    fetch('https://official-joke-api.appspot.com/random_joke', { signal: controller.signal })
      .then(res => res.json())
      .then((data: Joke) => setJoke(data))
      .catch(err => {
        if (err.name !== 'AbortError') console.error(err);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  };

  useEffect(() => {
    return () => {};
  }, []);

  return (
    <Stack spacing={2} alignItems="center" sx={{ mt: 4 }}>
      <Button variant="contained" onClick={fetchJoke}>
        Get a random joke
      </Button>

      {loading && <CircularProgress />}

      {joke && !loading && (
        <Card sx={{ width: 400 }}>
          <CardContent>
            <Typography variant="subtitle1">{joke.setup}</Typography>
            <Typography variant="body2" sx={{ mt: 1, fontStyle: 'italic' }}>
              {joke.punchline}
            </Typography>
            {saveJoke && (
              <Button
                variant="outlined"
                sx={{ mt: 2 }}
                onClick={() => saveJoke(joke)}
              >
                Save joke
              </Button>
            )}
          </CardContent>
        </Card>
      )}
    </Stack>
  );
};
