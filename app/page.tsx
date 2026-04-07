import HomePage from "./Home/page";
import { getPokemon } from "./PokemonLib/GetPokemon";

export default async function Home() {
  const pokemonData = await getPokemon();
  return (
    <>
      <HomePage pokemonList={pokemonData} />
    </>
  );
}
