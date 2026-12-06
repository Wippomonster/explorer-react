// Hook para leer los países compartidos desde cualquier componente
import { useContext } from "react";
import { CountriesContext } from "../context/countries-context";
import type { CountriesContextValue } from "../context/countries-context";

export function useCountriesContext(): CountriesContextValue {
  const context: CountriesContextValue | null = useContext(CountriesContext);
  if (context === null) {
    throw new Error("useCountriesContext debe usarse dentro de <CountriesProvider>");
  }
  return context;
}
