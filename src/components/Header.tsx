import React from 'react';
import { AppBar, Toolbar, Button, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export const Header: React.FC = () => (
  <AppBar position="static">
    <Toolbar>
      <Typography variant="h6" sx={{ flexGrow: 1 }}>
        Joke Generator
      </Typography>
      <Button component={RouterLink} to="/" color="inherit">
        home
      </Button>
      <Button component={RouterLink} to="/saved" color="inherit">
        saved
      </Button>
    </Toolbar>
  </AppBar>
);
