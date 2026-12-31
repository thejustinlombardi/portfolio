import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

beforeAll(() => {
  window.scrollTo = jest.fn();
  HTMLElement.prototype.scrollIntoView = jest.fn();
});

function show(path = '/') {
  return render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
}

test('renders all editorial sections and accessible landmarks', () => {
  show();
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('A curious mind A creative life');
  expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument();
  expect(screen.getByRole('main')).toBeInTheDocument();
  expect(screen.getByRole('img', { name: /Justin Lombardi/ })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Visit Lumbopoetry/ })).toHaveAttribute('href', 'https://lumbopoetry.com');
  expect(screen.queryByRole('form')).not.toBeInTheDocument();
  expect(document.querySelector('a[href*="github.com"]')).not.toBeInTheDocument();
  expect(screen.queryByText(/New York City/)).not.toBeInTheDocument();
  expect(screen.getByText(/Philadelphia is still home/)).toBeInTheDocument();
  expect(document.querySelector('.portrait figcaption')).not.toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: 'Justin Lombardi', exact: true })).toHaveLength(2);
  expect(screen.getAllByRole('heading').every(heading => !heading.textContent.trim().endsWith('.'))).toBe(true);
});

test('mobile navigation toggles and closes when selecting a section', () => {
  show();
  const menu = screen.getByRole('button', { name: 'Menu' });
  expect(menu).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(menu);
  expect(menu).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(screen.getByRole('link', { name: 'Creative', exact: true }));
  expect(menu).toHaveAttribute('aria-expanded', 'false');
  expect(HTMLElement.prototype.scrollIntoView).toHaveBeenCalled();
});

test('old resume and project links still resolve to the new portfolio', () => {
  const { unmount } = show('/home/resume');
  expect(screen.getByRole('heading', { name: /Technology with/ })).toBeInTheDocument();
  unmount();
  show('/home/projects/example');
  expect(screen.getByRole('heading', { name: /Technology with/ })).toBeInTheDocument();
});


test('the subtle footer Easter egg opens the original Simon game', () => {
  show();
  const egg = screen.getByRole('link', { name: /Play my original Simon memory game/ });
  expect(egg).toHaveAttribute('href', 'https://thejustinlombardi.github.io/simon-browser-game/');
  expect(egg).toHaveAttribute('target', '_blank');
  expect(egg).toHaveAttribute('rel', 'noopener noreferrer');
});
