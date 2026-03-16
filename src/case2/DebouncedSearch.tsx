import { useState, useCallback, useRef, type ChangeEvent } from "react";

function debounce(
  fn: (value: string) => void,
  delay: number
): (value: string) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (value: string) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(value), delay);
  };
}

const CUSTOMERS = [
  "Acme Corp",
  "Beacon Industries",
  "ClearPath Solutions",
  "DataWave Analytics",
  "EverGreen Energy",
  "FrostByte Systems",
  "GlobalTech Partners",
  "HorizonAI",
  "InnoVault",
  "JetStream Logistics",
  "Keystone Media",
  "LunarEdge",
  "MapleSoft",
  "NorthStar Consulting",
  "Omega Healthcare",
  "PrimeArc Finance",
  "QuickShift Retail",
  "RedRock Mining",
  "SilverLine Telecom",
  "TrueNorth Labs",
  "UrbanNest Real Estate",
];

export function CustomerSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<string[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const search = useCallback((searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      setIsSearching(false);
      return;
    }
    const filtered = CUSTOMERS.filter((c) =>
      c.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setResults(filtered);
    setIsSearching(false);
  }, []);

  const debouncedSearch = useRef(debounce(search, 300)).current;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    setIsSearching(true);
    debouncedSearch(value);
  };

  return (
    <div>
      <h3>Customer Search</h3>
      <input
        type="text"
        placeholder="Search customers..."
        value={query}
        onChange={handleChange}
        aria-label="Search customers"
      />
      {isSearching && <p data-testid="searching">Searching...</p>}
      <ul data-testid="results">
        {results.map((customer) => (
          <li key={customer}>{customer}</li>
        ))}
      </ul>
      <p data-testid="result-count">{results.length} results</p>
    </div>
  );
}
