# Implementation

// <https://pokeapi.co/api/v2/pokemon/>

The coding problem was to build a React application using the PokeAPI.
Requirements:
Fetch the Pokémon list from <https://lnkd.in/g8v_zsZd>.
Display Pokémon names in a dropdown.
On selecting a Pokémon, make another API call using its URL from the first response.
Display its details, including abilities.
Cache the fetched details so selecting the same Pokémon again doesn't trigger another API call.

Here is a complete, production-ready React implementation that fulfills all requirements, including in-memory caching for fetched Pokémon details.

### Implementation

```js
import React, { useState, useEffect, useRef } from "react";

// Standard PokeAPI endpoint (the destination of the shortened link)
const POKEMON_LIST_URL = "https://pokeapi.co/api/v2/pokemon?limit=151";

export default function PokemonSelector() {
  // 1. Pokémon list state
  const [pokemonList, setPokemonList] = useState([]);
  const [listLoading, setListLoading] = useState(true);
  const [listError, setListError] = useState(null);

  // 2. Selected Pokémon and detail state
  const [selectedUrl, setSelectedUrl] = useState("");
  const [selectedDetails, setSelectedDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState(null);

  // 3. Cache ref to persist fetched details without causing re-renders
  // Structure: { [url]: pokemonDetailObject }
  const cacheRef = useRef({});

  // Fetch the initial list of Pokémon
  useEffect(() => {
    let isMounted = true;

    async function fetchList() {
      try {
        setListLoading(true);
        const res = await fetch(POKEMON_LIST_URL);
        if (!res.ok) {
          throw new Error(
            `Failed to fetch Pokémon list (Status: ${res.status})`,
          );
        }
        const data = await res.json();
        if (isMounted) {
          // PokeAPI returns an array under `results` containing { name, url }
          setPokemonList(data.results || []);
        }
      } catch (err) {
        if (isMounted) {
          setListError(err.message);
        }
      } finally {
        if (isMounted) {
          setListLoading(false);
        }
      }
    }

    fetchList();

    return () => {
      isMounted = false;
    };
  }, []);

  // Handle dropdown selection
  const handleSelect = async (e) => {
    const url = e.target.value;
    setSelectedUrl(url);

    if (!url) {
      setSelectedDetails(null);
      return;
    }

    // Check if the data is already in cache
    if (cacheRef.current[url]) {
      console.log(
        `[Cache Hit]: Serving ${cacheRef.current[url].name} from cache`,
      );
      setSelectedDetails(cacheRef.current[url]);
      setDetailsError(null);
      return;
    }

    // Cache Miss: Fetch from the API
    console.log(`[Cache Miss]: Fetching data from ${url}`);
    setDetailsLoading(true);
    setDetailsError(null);

    try {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Failed to fetch details (Status: ${res.status})`);
      }
      const data = await res.json();

      // Store in cache
      cacheRef.current[url] = data;
      setSelectedDetails(data);
    } catch (err) {
      setDetailsError(err.message);
      setSelectedDetails(null);
    } finally {
      setDetailsLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Pokémon Explorer</h2>

      {/* Dropdown Section */}
      <div style={styles.section}>
        <label htmlFor="pokemon-dropdown" style={styles.label}>
          Select a Pokémon:
        </label>
        {listLoading ? (
          <p>Loading Pokémon list...</p>
        ) : listError ? (
          <p style={styles.error}>Error: {listError}</p>
        ) : (
          <select
            id="pokemon-dropdown"
            value={selectedUrl}
            onChange={handleSelect}
            style={styles.select}
          >
            <option value="">-- Choose a Pokémon --</option>
            {pokemonList.map((poke) => (
              <option key={poke.name} value={poke.url}>
                {poke.name.charAt(0).toUpperCase() + poke.name.slice(1)}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Details Section */}
      <div style={styles.detailsContainer}>
        {detailsLoading && <p>Loading Pokémon details...</p>}

        {detailsError && <p style={styles.error}>Error: {detailsError}</p>}

        {!detailsLoading && selectedDetails && (
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>
              {selectedDetails.name.toUpperCase()} (ID: #{selectedDetails.id})
            </h3>

            {selectedDetails.sprites?.front_default && (
              <img
                src={selectedDetails.sprites.front_default}
                alt={selectedDetails.name}
                style={styles.image}
              />
            )}

            <div style={styles.info}>
              <p>
                <strong>Height:</strong> {selectedDetails.height}
              </p>
              <p>
                <strong>Weight:</strong> {selectedDetails.weight}
              </p>
              <p>
                <strong>Types:</strong>{" "}
                {selectedDetails.types.map((t) => t.type.name).join(", ")}
              </p>
            </div>

            <div style={styles.abilitiesSection}>
              <h4>Abilities:</h4>
              <ul style={styles.list}>
                {selectedDetails.abilities.map((item) => (
                  <li key={item.ability.name}>
                    <strong>{item.ability.name}</strong>
                    {item.is_hidden && <em> (Hidden Ability)</em>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    padding: "24px",
    fontFamily: "system-ui, sans-serif",
    border: "1px solid #e0e0e0",
    borderRadius: "8px",
    backgroundColor: "#ffffff",
    boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
  },
  section: {
    marginBottom: "20px",
  },
  label: {
    display: "block",
    marginBottom: "8px",
    fontWeight: "600",
  },
  select: {
    width: "100%",
    padding: "10px",
    fontSize: "15px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  detailsContainer: {
    minHeight: "200px",
  },
  card: {
    border: "1px solid #eaeaea",
    borderRadius: "6px",
    padding: "16px",
    backgroundColor: "#fafafa",
  },
  cardTitle: {
    marginTop: 0,
    borderBottom: "1px solid #ddd",
    paddingBottom: "8px",
  },
  image: {
    display: "block",
    margin: "0 auto",
    width: "120px",
    height: "120px",
  },
  info: {
    lineHeight: "1.6",
    fontSize: "14px",
  },
  abilitiesSection: {
    marginTop: "12px",
  },
  list: {
    paddingLeft: "20px",
    margin: "6px 0 0 0",
  },
  error: {
    color: "#d32f2f",
  },
};
```

---

### Architectural Highlights

- **Caching with `useRef`:** `cacheRef.current` holds a key-value hash map where the key is the Pokémon's unique `url` and the value is the parsed JSON payload. Using a `ref` ensures that reading or writing to the cache does not trigger unnecessary component re-renders.
- **Dropdown Selection State:** Setting the selected `<option>` value to the Pokémon's `url` prevents having to search through the array again to find the corresponding endpoint.
- **Race Condition Prevention:** An `isMounted` flag inside the initial `useEffect` cleans up on unmount to prevent state updates on unmounted trees.
