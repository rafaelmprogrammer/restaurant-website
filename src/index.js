import React from 'react';
import ReactDOM from 'react-dom/client';
import './i18n';

//Import the CSS of Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';
//Import global styles for the application
import './styles/index.css';
//Import the main App component
import App from './App';


//Creates  the root for the react app and renders the App component
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <App />
);
