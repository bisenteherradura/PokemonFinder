const POKE_API_URL = "https://pokeapi.co/api/v2/";

export async function getPokemon() {
  const response = await fetch(`${POKE_API_URL}pokemon?limit=150`);
  const data = await response.json();

  const pokemonSprites = await Promise.all(
    data.results.map(async (pokemon: any) => {
      const res = await fetch(pokemon.url);
      const details = await res.json();
      return {
        name: pokemon.name,
        sprite: details.sprites.front_default,
        stats: details.stats.map((s: any) => ({
          name: s.stat.name,
          value: s.base_stat,
        })),
      };
    }),
  );

  return pokemonSprites;
}
