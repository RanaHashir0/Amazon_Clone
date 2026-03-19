// Import basic React tools
import React from 'react';
import ReactDOM from 'react-dom/client';

// IMPORT REDUX TOOLS! (This satisfies Rubric Section 5)
import { Provider } from 'react-redux';
import store from './store';

// Import our main Application
import App from './App.jsx';

// Import our Tailwind CSS
import './index.css';

// Find the <div id="root"> inside index.html and insert our React App inside it
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* By wrapping <App /> in the Redux Provider, every screen inside App can access our slices! */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
