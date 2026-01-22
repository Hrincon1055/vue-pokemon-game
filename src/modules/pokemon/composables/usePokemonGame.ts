import { GameStatus, type Pokemon, type PokemonListResponse } from '@/modules/pokemon/interfaces';
import confetti from 'canvas-confetti';
import { computed, onMounted, ref } from 'vue';
import { pokemonApi } from '../api/pokemonApi';

export const usePokemonGame = () => {
  /** state */
  const gameStatus = ref<GameStatus>(GameStatus.Playing);
  const pokemons = ref<Pokemon[]>([]);
  const isLoading = computed(() => pokemons.value.length === 0);
  const pokemonOptions = ref<Pokemon[]>([]);
  const randomPokemon = computed(
    () => pokemonOptions.value[Math.floor(Math.random() * pokemonOptions.value.length)],
  );

  /** code */
  const getPokemons = async (): Promise<Pokemon[]> => {
    const response = await pokemonApi.get<PokemonListResponse>('/?limit=151');
    const pokemonArray: Pokemon[] = response.data.results.map((pokemon) => {
      const urlParts = pokemon.url.split('/');
      return {
        name: pokemon.name,
        id: Number(urlParts[urlParts.length - 2]),
      };
    });
    return pokemonArray.sort(() => Math.random() - 0.5);
  };

  const getNextRound = (howMany: number = 4) => {
    gameStatus.value = GameStatus.Playing;
    pokemonOptions.value = pokemons.value.slice(0, howMany);
    pokemons.value = pokemons.value.slice(howMany);
  };

  const checkAnswer = (id: number) => {
    const hasWon = randomPokemon.value?.id === id;
    if (hasWon) {
      gameStatus.value = GameStatus.Won;
      confetti({
        particleCount: 300,
        spread: 160,
        origin: { y: 0.6 },
      });
      return;
    }
    gameStatus.value = GameStatus.Lost;
  };

  onMounted(async () => {
    // await new Promise((resolve) => setTimeout(resolve, 1000));
    pokemons.value = await getPokemons();
    getNextRound();
  });

  return { gameStatus, isLoading, pokemonOptions, getNextRound, randomPokemon, checkAnswer };
};
