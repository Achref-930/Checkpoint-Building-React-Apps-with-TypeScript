import React from 'react';

/**
 * Props interface for the Greeting component
 * Provides type safety and documentation for expected props
 */
interface GreetingProps {
  name: string; // 'name' prop must be a string
}

/**
 * Greeting Component (Functional Component)
 * Displays a personalized greeting message
 * 
 * @param props - Component props containing the name to greet
 * @returns JSX element with greeting message
 */
const Greeting: React.FC<GreetingProps> = ({ name }) => { 
  return <div>Hello, {name}!</div>;
};

export default Greeting;

/**
 * Alternative implementation without React.FC:
 * 
 * const Greeting = ({ name }: GreetingProps): JSX.Element => { 
 *   return <div>Hello, {name}!</div>;
 * };
 */
