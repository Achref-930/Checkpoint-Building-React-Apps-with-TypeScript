import React, { Component } from 'react';

/**
 * Interface for component state
 * Ensures type safety for state management
 */
interface CounterState {
  count: number; // 'count' must be a number
}

/**
 * Interface for component props (empty in this case)
 * Defined for clarity even when no props are needed
 */
interface CounterProps {
  // No props needed, but interface is defined for clarity
}

/**
 * Counter Component (Class Component)
 * Demonstrates state management with TypeScript type safety
 * 
 * Extends Component with proper generics <Props, State>
 */
class Counter extends Component<CounterProps, CounterState> {
  // Initialize state with explicit type annotation
  // This provides better type inference and safety
  state: CounterState = {
    count: 0
  };

  /**
   * Increment method
   * Using arrow function to maintain 'this' context
   * Returns void (no return value)
   */
  increment = (): void => {
    this.setState((prevState: CounterState) => ({ 
      count: prevState.count + 1 
    }));
  };

  /**
   * Render method with proper return type
   * @returns JSX element displaying count and increment button
   */
  render(): JSX.Element {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
