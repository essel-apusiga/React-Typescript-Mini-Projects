
import { useState, useMemo } from "react";
import { Search, Filter } from "lucide-react";
import { useQuery } from "react-query";
import CountryCard from "../demo-codes/CountryCard";

export type Country = {
  name: {
    common: string;
  };
  capital: string[];
  population: number;
  flags: {
    png: string;
  };
  continents: string[];
};

export default function Countries() {
  const [search, setSearch] = useState("");
  const [selectedContinent, setSelectedContinent] = useState<string | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const fetchCountries = async (): Promise<Country[]> => {
    const response = await fetch("https://restcountries.com/v3.1/all");
    if (!response.ok) throw new Error("Failed to fetch countries");
    return response.json();
  };

  const { data: countries, isLoading, error } = useQuery<Country[]>("countries", fetchCountries);

  const continents = useMemo(() => {
    if (!countries) return [];
    const allContinents = countries.flatMap((country) => country.continents);
    return Array.from(new Set(allContinents)).sort((a, b) => a.localeCompare(b));
  }, [countries]);

  const filteredCountries = useMemo(() => {
    if (!countries) return [];
    return countries.filter((country) => {
      const matchesSearch = country.name.common.toLowerCase().includes(search.toLowerCase());
      const matchesContinent = selectedContinent
        ? country.continents.includes(selectedContinent)
        : true;
      return matchesSearch && matchesContinent;
    });
  }, [countries, search, selectedContinent]);

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-teal-50 to-gray-100 flex flex-col items-center">
      <header className="w-full max-w-7xl flex flex-col sm:flex-row justify-between items-center py-6 px-4 mx-auto gap-6">
        <div className="relative w-full max-w-lg">
          <input
            type="search"
            className="w-full p-4 pl-12 bg-white text-gray-800 rounded-xl shadow-md border border-gray-200 focus:ring-2 focus:ring-teal-500 focus:outline-none transition-all duration-300 placeholder-gray-400"
            placeholder="Search for a country..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search countries"
          />
          <Search className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-400 h-6 w-6" />
        </div>
        <div className="relative">
          <button
            className="flex items-center bg-white cursor-pointer font-medium py-3 px-6 rounded shadow-md text-gray-900 transition-all duration-300"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            aria-expanded={isFilterOpen}
            aria-controls="filter-dropdown"
          >
            <Filter className="mr-2 h-5 w-5" /> Filter by Continent
          </button>
          {isFilterOpen && (
            <div
              id="filter-dropdown"
              className="absolute z-20 mt-2  bg-white rounded shadow-xl border border-gray-200 transform transition-all duration-200 ease-in-out origin-top scale-y-95 opacity-0 animate-[dropdown_0.2s_ease-in-out_forwards]"
            >
              <button
                className={`w-full text-left px-4 py-3 text-gray-700 cursor-pointer hover:bg-teal-50 transition-all ${
                  !selectedContinent ? "bg-teal-100 font-semibold" : ""
                }`}
                onClick={() => {
                  setSelectedContinent(null);
                  setIsFilterOpen(false);
                }}
              >
                All Continents
              </button>
              {continents.map((continent) => (
                <button
                  key={continent}
                  className={`w-full text-left px-4 py-3 cursor-pointer text-gray-700 hover:bg-teal-50 transition-all ${
                    selectedContinent === continent ? "bg-teal-100 font-semibold" : ""
                  }`}
                  onClick={() => {
                    setSelectedContinent(continent);
                    setIsFilterOpen(false);
                  }}
                >
                  {continent}
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      {isLoading && (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-teal-600"></div>
        </div>
      )}
     

      {!isLoading && !error && filteredCountries.length === 0 && (
        <div className="text-gray-600 text-center py-6 font-medium text-lg">
          No countries found.
        </div>
      )}

      { (selectedContinent || search) && countries && (
        <div className="text-xl font-semibold text-gray-800 py-4 max-w-7xl w-full px-4">
          Showing {filteredCountries.length} of {countries.length} Countries
        </div>
      )}

      <div className="w-full max-w-7xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4 pb-12">
        {filteredCountries.map((country) => (
          <CountryCard
            key={country.name.common}
            country={country.name.common}
            population={country.population}
            capital={country.capital?.[0] ?? "N/A"}
            flag={country.flags.png}
            region={country.continents?.[0] ?? "N/A"}
          />
        ))}
      </div>

      <style>{`
        @keyframes dropdown {
          to {
            scale-y: 1;
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}

