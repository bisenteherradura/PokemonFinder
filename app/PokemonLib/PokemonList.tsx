const POKEMON_API = "https://pokeapi.co/api/v2";

export async function getPokemonList() {
  try {
    const res = await fetch(POKEMON_API + "/pokemon?limit=150&offset=0");
    if (!res.ok) {
      console.error("API error:", res.status, res.statusText);
      return [];
    }
    const data = await res.json();
    console.log("API response:", data.results);
    return data.results;
  } catch (error) {
    console.error("Fetch error:", error);
    return [];
  }
}
