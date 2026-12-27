import React from 'react';
import { Redirect, useParams } from 'react-router-dom';
import studies from './projectStudies';

function ViewDetails() {
  const { id } = useParams();
  const Study = studies[id];
  return Study ? <Study /> : <Redirect to="/my-work" />;
}

export default ViewDetails;
