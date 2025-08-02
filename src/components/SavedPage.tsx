import React from 'react';
import { Stack, Card, CardContent, Typography, Button } from '@mui/material';
import { Joke } from '../types';

interface SavedPageProps {
  savedJokes: Joke[];
  deleteJoke: (id: number) => void;
}

export const SavedPage: React.FC<SavedPageProps> = ({ savedJokes, deleteJoke }) => {
  if (savedJokes.length === 0) {
    return <Typography sx={{ mt: 4, textAlign: 'center' }}>No saved jokes yet.</Typography>;
  }

  return (
    <Stack spacing={2} sx={{ mt: 4, alignItems: 'center' }}>
      {savedJokes.map(joke => (
        <Card key={joke.id} sx={{ width: 400 }}>
          <CardContent>
            <Typography variant="subtitle1">{joke.setup}</Typography>
            <Typography variant="body2" sx={{ mt: 1, fontStyle: 'italic' }}>
              {joke.punchline}
            </Typography>
            <Button
              variant="outlined"
              sx={{ mt: 2 }}
              onClick={() => deleteJoke(joke.id)}
            >
              Delete
            </Button>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
};
