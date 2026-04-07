"use client";
import styles from "./HomePage.module.css";
import { useState, useEffect } from "react";

interface Pokemon {
  pokemonList: any;
}

export default function HomePage({ pokemonList }: Pokemon) {
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");

  const searchPokemon = (pokemonList: any) => {
    return pokemonList.filter((pokemon: any) =>
      pokemon.name.toLowerCase().includes(search.toLowerCase()),
    );
  };

  const filteredPokemon = pokemonList ? searchPokemon(pokemonList) : [];

  return (
    <div className="wrapper">
      <div className={styles.container}>
        <img
          src="/pokemon-23.svg"
          alt="Pokémon"
          className={styles.logo}
          onClick={() => {
            setSearch("");
            setQuery("");
          }}
        />

        <div className={styles.searchBox}>
          <input
            className={styles.input}
            type="text"
            placeholder="Search Pokémon..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              if (e.target.value === "") setQuery(""); // ← clear query when input is empty
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                setQuery(search);
              }
            }}
          />
          {search && !query && filteredPokemon.length > 0 && (
            <ul className={styles.suggestions}>
              {filteredPokemon.slice(0, 5).map((pokemon: any) => (
                <li
                  key={pokemon.name}
                  onClick={() => {
                    setSearch(pokemon.name);
                    setQuery(pokemon.name);
                  }}
                >
                  {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
                </li>
              ))}
            </ul>
          )}
          <button className={styles.searchBtn} onClick={() => setQuery(search)}>
            Search
          </button>
        </div>

        <p className={styles.message}>
          {query
            ? `Showing results for "${query}"`
            : "Enter a Pokémon name to search."}
        </p>

        <div className={styles.grid}>
          {query &&
            searchPokemon(pokemonList).map((pokemon: any) => (
              <div key={pokemon.name} className={styles.card}>
                <img src={pokemon.sprite} alt="" className={styles.sprite} />
                <div className={styles.pokemonInfo}>
                  <h3 className={styles.pokemonName}>
                    {pokemon.name.charAt(0).toUpperCase() +
                      pokemon.name.slice(1)}
                  </h3>
                  <div className={styles.stats}>
                    {pokemon.stats.map((stat: any) => (
                      <div key={stat.name} className={styles.statRow}>
                        <span className={styles.statLabel}>
                          {stat.name.charAt(0).toUpperCase() +
                            stat.name.slice(1)}
                          :
                        </span>
                        <span className={styles.statValue}>{stat.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
