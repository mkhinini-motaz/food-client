import React from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.css';
import {Route, BrowserRouter as Router} from 'react-router-dom';
import Layout from "./layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";

function App() {
  return (
    <div className="App">
        <Router>
            <Route exact path="/" component={() => <Layout><Home /></Layout>} />
            <Route exact path="/about" component={() => <Layout><About /></Layout>} />
        </Router>
    </div>
  );
}

export default App;
