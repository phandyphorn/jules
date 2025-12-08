import { render, screen } from '@testing-library/react';
import App from './App';

test('renders book list heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/Book List/i);
  expect(headingElement).toBeInTheDocument();
});
