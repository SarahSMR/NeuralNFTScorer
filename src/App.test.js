// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders NeuralNFTScorer title', () => {
    render(<App />);
    const titleElement = screen.getByText(/NeuralNFTScorer/i);
    expect(titleElement).toBeInTheDocument();
});
