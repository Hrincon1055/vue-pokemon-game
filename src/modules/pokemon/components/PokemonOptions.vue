<template>
  <section class="mt-5 flex flex-col md:flex-row gap-2">
    <button
      v-for="option in options"
      :key="option.id"
      @click="$emit('selectedOption', option.id)"
      :class="[
        'capitalize disabled:shadow-none disabled:bg-gray-100',
        {
          correct: option.id === correctAnswer && blockSelection,
          incorrect: option.id !== correctAnswer && blockSelection,
        },
      ]"
      :disabled="blockSelection"
    >
      {{ option.name }}
    </button>
  </section>
</template>

<script setup lang="ts">
/** imports*/
import type { Pokemon } from '../interfaces';
/** code */
interface Props {
  options: Pokemon[];
  blockSelection: boolean;
  correctAnswer: number | undefined;
}
defineProps<Props>();
defineEmits<{ selectedOption: [id: number] }>();
</script>

<style scoped>
@reference "@/assets/styles.css";
button {
  @apply bg-white shadow-md rounded-lg p-3 mb-3 cursor-pointer w-40 text-center transition-all hover:bg-gray-100;
}
.correct {
  @apply bg-green-200 text-white;
}
.incorrect {
  @apply bg-red-200 text-white;
}
</style>
