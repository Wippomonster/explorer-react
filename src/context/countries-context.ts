// Contexto que comparte los países cargados con toda la aplicación
import { createContext } from "react";
import type { Country } from "../types/country";

export interface CountriesContextValue {
  countries: Country[];
  isLoading: boolean;
  error: string | null;
  reload: () => void;
  getCountryByCode: (code: string) => Country | undefined;
}

export const CountriesContext = createContext<CountriesContextValue | null>(null);
