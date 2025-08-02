import { useState } from 'react';
import { Joke } from '../types';

export function useJokes() {
  const [savedJokes, setSavedJokes] = useState<Joke[]>([]);

  const saveJoke = (joke: Joke) => {
    // prevent duplicates
    setSavedJokes(prev =>
      prev.find(j => j.id === joke.id) ? prev : [...prev, joke]
    );
  };

  const deleteJoke = (id: number) => {
    setSavedJokes(prev => prev.filter(j => j.id !== id));
  };

  return { savedJokes, saveJoke, deleteJoke };
}
