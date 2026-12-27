import React from 'react';
import CssBaseline from '@material-ui/core/CssBaseline';
import Container from '@material-ui/core/Container';
import '../styles/app.scss';
import '../styles/home.scss';
import Navigation from './navigation';
import Portfolio from './portfolio';

function Work() {
  return (
    <div className="app work-page">
      <CssBaseline />
      <Container maxWidth={false} disableGutters>
        <Navigation />
        <main>
          <Portfolio fullPage />
        </main>
      </Container>
    </div>
  );
}

export default Work;
