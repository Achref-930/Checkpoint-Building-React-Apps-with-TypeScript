import React from 'react';
import './App.css';
import Greeting from './Greeting';
import Counter from './Counter';

/**
 * Main App Component
 * Demonstrates both Greeting (functional) and Counter (class) components
 */
function App(): JSX.Element {
  return (
    <div className="App">
      <header className="App-header">
        <h1>TypeScript React Components Demo</h1>
        
        <section className="component-demo">
          <h2>Functional Component with Typed Props</h2>
          <Greeting name="TypeScript Developer" />
          <Greeting name="React Enthusiast" />
          {/* 
            Try uncommenting this to see TypeScript error:
            <Greeting name={123} /> 
            Error: Type 'number' is not assignable to type 'string'
          */}
        </section>

        <section className="component-demo">
          <h2>Class Component with Typed State</h2>
          <Counter />
        </section>
      </header>
    </div>
  );
}

export default App;
