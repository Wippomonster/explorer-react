// Carga los países una sola vez y los comparte con las páginas por Context API
import { useMemo } from "react";
import type { JSX, ReactNode } from "react";
import { useCountries } from "../hooks/useCountries";
import type { Country } from "../types/country";
import { CountriesContext } from "./countries-context";
import type { CountriesContextValue } from "./countries-context";

interface CountriesProviderProps {
  children: ReactNode;
}

export function CountriesProvider({ children }: CountriesProviderProps): JSX.Element {
  const { countries, isLoading, error, reload } = useCountries();

  const value: CountriesContextValue = useMemo(
    (): CountriesContextValue => ({
      countries,
      isLoading,
      error,
      reload,
      getCountryByCode: (code: string): Country | undefined =>
        countries.find((item: Country): boolean => item.codes.alpha_2.toLowerCase() === code.toLowerCase()),
    }),
    [countries, isLoading, error, reload],
  );

  return <CountriesContext.Provider value={value}>{children}</CountriesContext.Provider>;
}
