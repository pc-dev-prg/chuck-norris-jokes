import { http, HttpResponse } from 'msw';
import type { Joke } from '../types/joke';

// Vzorový vtip
export const mockJoke: Joke = {
  id: 'jok3_1d',
  value: 'Chuck Norris can kill two stones with one bird.',
  icon_url: 'icon.png',
  categories: ['animal'],
};

export const mockSearchJoke: Joke = {
  id: 's34rch_j0k3',
  value:
    "There is no CTRL button on Chuck Norris' computer. Chuck Norris is always in control.",
  icon_url: 'icon.png',
  categories: ['dev'],
};

export const handlers = [
  // Odchytíme GET požadavek na náhodný vtip
  http.get('https://api.chucknorris.io/jokes/random', () => {
    // A vrátíme naši připravenou odpověď jako JSON
    return HttpResponse.json(mockJoke);
  }),

  http.get('https://api.chucknorris.io/jokes/search', ({ request }) => {
    // Získáme query z URL, abychom mohli teoreticky reagovat různě
    const url = new URL(request.url);
    const query = url.searchParams.get('query');

    // Pokud je query např. 'computer', vrátíme úspěšný výsledek
    if (query === 'computer') {
      return HttpResponse.json({
        total: 1,
        result: [mockSearchJoke],
      });
    }

    // Pro všechny ostatní dotazy ve výchozím stavu nevrátíme nic
    return HttpResponse.json({
      total: 0,
      result: [],
    });
  }),

  // Přidáme i handler pro kategorie, aby test nepadal
  http.get('https://api.chucknorris.io/jokes/categories', () => {
    return HttpResponse.json(['dev', 'animal', 'career']);
  }),
];
