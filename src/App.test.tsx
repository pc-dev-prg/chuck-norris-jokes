import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest'; 
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App';
import { mockJoke, mockSearchJoke } from './mocks/handlers';
// import { server } from './mocks/server';
// import { http, HttpResponse } from 'msw';

const renderWithProviders = (ui: React.ReactElement) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });
  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>,
  );
};

describe('Chuck Norris Joke App', () => {
  it('should render loading state and then display a fetched joke', async () => {
    renderWithProviders(<App />);

    // Ověříme, že se na začátku zobrazí stav načítání
    // Používáme textový obsah, protože to je to, co vidí uživatel.
    expect(screen.getByText(/loading a joke/i)).toBeInTheDocument();

    // Počkáme, až se vtip objeví na obrazovce.
    // `findByText` je asynchronní a automaticky čeká.
    const jokeText = await screen.findByText(`"${mockJoke.value}"`);

    // Ověříme, že vtip je skutečně zobrazen
    expect(jokeText).toBeInTheDocument();

    // Ověříme, že stav načítání zmizel
    expect(screen.queryByText(/loading a joke/i)).not.toBeInTheDocument();
  });

  it('should allow users to search for a joke and display the result', async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />);

    // Počkáme na načtení původního vtipu, abychom měli jistotu, že je apka připravena
    await screen.findByText(`"${mockJoke.value}"`);

    // Najdeme input a tlačítko
    const searchInput = screen.getByRole('textbox');
    const searchButton = screen.getByRole('button', { name: /search/i });

    // Simulujeme psaní do inputu a kliknutí
    await user.type(searchInput, 'computer');
    await user.click(searchButton);

    // Ověříme, že se zobrazil nový vtip z vyhledávání
    const newJoke = await screen.findByText(`"${mockSearchJoke.value}"`);
    expect(newJoke).toBeInTheDocument();

    // Ověříme, že původní vtip zmizel
    expect(screen.queryByText(`"${mockJoke.value}"`)).not.toBeInTheDocument();
  });

  // Neúspěšné vyhledávání
  it('should display a message if no jokes are found for a search term', async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />);

    // Počkáme na načtení původního vtipu
    await screen.findByText(`"${mockJoke.value}"`);

    const searchInput = screen.getByRole('textbox');
    const searchButton = screen.getByRole('button', { name: /search/i });

    // Simulujeme psaní nesmyslu a kliknutí
    await user.type(searchInput, 'asdfghjkl');
    await user.click(searchButton);

    // Ověříme, že se zobrazila zpráva o nenalezení
    const notFoundMessage = await screen.findByText(
      /no joke found for this search/i,
    );
    expect(notFoundMessage).toBeInTheDocument();

    // Ověříme, že se původní vtip už nezobrazuje (protože jsme ho v App.tsx skryli)
    expect(screen.queryByText(`"${mockJoke.value}"`)).not.toBeInTheDocument();
  });
});
