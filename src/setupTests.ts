import '@testing-library/jest-dom';
import { beforeAll, afterEach, afterAll } from 'vitest';
import { server } from './mocks/server';

// Spustíme server před všemi testy
beforeAll(() => server.listen());

// Resetujeme handlery po každém testu, aby se testy neovlivňovaly
afterEach(() => server.resetHandlers());

// Vypneme server po skončení všech testů
afterAll(() => server.close());