import { render, screen } from '@testing-library/react';
import App from './App';

test('renders task manager sidebar', async () => {
  render(<App />);
  expect(await screen.findByText(/task manager/i)).toBeInTheDocument();
  expect(await screen.findByText(/add task/i)).toBeInTheDocument();
});
