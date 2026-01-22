<template>
  <section>
    <img
      v-if="!showPokemon"
      :src="pokemonImage"
      :alt="`Pokemon ${pokemonId}`"
      class="brightness-0"
    />
    <img v-else :src="pokemonImage" :alt="`Pokemon ${pokemonId}`" class="fade-in" />
  </section>
</template>

<script setup lang="ts">
/** imports */
import { computed } from 'vue';
/** code */
interface Props {
  pokemonId: number;
  showPokemon?: boolean;
}
const props = withDefaults(defineProps<Props>(), {
  showPokemon: false,
});
const pokemonImage = computed(
  () =>
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${props.pokemonId}.png`,
);
</script>

<style scoped>
img {
  height: 300px;
  user-select: none;
  -moz-user-select: none;
  -webkit-user-select: none;
  -ms-user-select: none;
  -webkit-user-drag: none;
}
</style>
