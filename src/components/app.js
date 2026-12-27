import React from 'react';
import { BrowserRouter , Route, Switch } from 'react-router-dom';
import { createMuiTheme, ThemeProvider } from '@material-ui/core/styles';
import Home from './home';
import ViewDetails from './viewDetails';
import MoreAboutMe from './moreAboutMe';
import Leadership from './leadership';
import Work from './work';
import AIExperiences from './aiExperiences';
import ERPTransformation from './erpTransformation';
import CaseStudyFrame from './caseStudyFrame';
import ScrollManager from './scrollManager';

function App() {
  const font = "'Inter', sans-serif";
  const theme = createMuiTheme({
    typography: {
      fontFamily: font,
    }
  });

  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <ScrollManager />
        <Switch>
          <Route exact path={['/', '/contact-us']} component={Home} />
          <Route exact path="/my-work" component={Work} />
          <Route path="/view-details/:id" component={ViewDetails} />
          <Route path="/more-about-me" component={MoreAboutMe} />
          <Route path="/leadership" component={Leadership} />
          <Route path="/ai-experiences" component={AIExperiences} />
          <Route path="/erp-transformation" component={ERPTransformation} />
          <Route path="/purchase-cards">
            <CaseStudyFrame file="purchase-cards" title="Purchase Cards case study" />
          </Route>
          <Route path="/bank-reconciliation">
            <CaseStudyFrame file="bank-reconciliation" title="Bank Reconciliation case study" />
          </Route>
        </Switch>
      </BrowserRouter>
    </ThemeProvider>
  );
}


export default App;
