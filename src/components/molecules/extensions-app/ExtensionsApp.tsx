import Data from "../../../../public/data.json";
import Extension from "../extension/Extension";
import Badge from "../../atoms/badge/Badge";
import { useState, useMemo, useCallback } from "react";
import { Search } from "lucide-react";

type ExtensionProps = typeof Data[number];
type FilterType = "all" | "active" | "inactive";

export default function ExtensionsApp() {
  const [extensions, setExtensions] = useState<ExtensionProps[]>(Data);
  const [selectedFilter, setSelectedFilter] = useState<FilterType>("all");
  const [searchText, setsearchText] = useState("");

  const filteredExtensions = useMemo(
    () => {
      return extensions
        .filter(ext => {
          if (selectedFilter === "active") return ext.isActive;
          if (selectedFilter === "inactive") return !ext.isActive;
          return true;
        })
        .filter(ext => {
          return ext.name.toLowerCase().includes(searchText.toLowerCase());
        });
    },
    [extensions, selectedFilter, searchText]
  );

  const handleFilterChange = useCallback((filter: FilterType) => {
    setSelectedFilter(filter);
  }, []);

  const handleRemove = useCallback((name: string) => {
    setExtensions(prev => prev.filter(item => item.name !== name));
  }, []);

  const handleToggle = useCallback((name: string, isActive: boolean) => {
    setExtensions(prev =>
      prev.map(item => (item.name === name ? { ...item, isActive } : item))
    );
  }, []);

  const filters: FilterType[] = ["all", "active", "inactive"];

  return (
    <main
      className="w-full max-w-[1440px] px-2 md:px-8 py-16 space-y-8 flex flex-col items-center justify-center mx-auto"
      aria-label="Extension management"
    >
      <section
        className="w-full flex flex-col md:flex-row justify-between items-center gap-4"
        aria-labelledby="extension-list-heading"
      >
        <h1
          id="extension-list-heading"
          className="text-3xl font-NotoSansBold text-white"
        >
          Extension List
        </h1>

        {/* Search input with icon wrapper */}
        <div className="relative w-full max-w-[700px]">
          <input
            type="search"
            className="relative bg-gray-800 w-full rounded-full border border-gray-500 py-3 px-3 pr-10 outline-none"
            placeholder="Search extensions by name"
            onChange={e => setsearchText(e.target.value)}
          />
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>

        <fieldset className="flex gap-2 border-0 p-0 m-0">
          <legend className="sr-only">Extension Filters</legend>
          {filters.map(filter => {
            const label = filter.charAt(0).toUpperCase() + filter.slice(1);
            return (
              <Badge
                key={filter}
                variant={filter === selectedFilter ? "active" : "default"}
                onClick={() => handleFilterChange(filter)}
                aria-pressed={filter === selectedFilter}
                aria-label={`Filter ${label} extensions`}
              >
                {label}
              </Badge>
            );
          })}
        </fieldset>
      </section>

      <section
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full justify-center items-center"
        aria-label="Extension Grid"
      >
        {filteredExtensions.length > 0
          ? filteredExtensions.map(ext =>
              <Extension
                key={ext.name}
                logo={ext.logo}
                name={ext.name}
                description={ext.description}
                isActive={ext.isActive}
                handleRemove={() => handleRemove(ext.name)}
                handleEnable={(state: boolean) => handleToggle(ext.name, state)}
              />
            )
          : <p className="text-white text-lg font-NotoSansRegular">
              No extensions found.
            </p>}
      </section>
    </main>
  );
}
