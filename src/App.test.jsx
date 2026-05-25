import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { expect, test } from 'vitest';
import App from './App.jsx';

test('renders React summary page', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: 'React summary' })).toBeInTheDocument();
  expect(screen.getByText('Module 20 Tests')).toBeInTheDocument();
});
