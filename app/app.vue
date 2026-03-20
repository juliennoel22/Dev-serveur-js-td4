<script setup>
const { data: movies, refresh } = await useFetch('/api/movies');

const addMovie = async () => {
  await $fetch('/api/movies', {
    method: 'POST',
    body: { title: 'New Movie' },
  });
  refresh();
};
</script>

<template>
  <div>
    <h1>Movies</h1>
    <ul>
      <li v-for="movie in movies" :key="movie.title">
        {{ movie.title }} ({{ movie.year }})
      </li>
    </ul>
    <button @click="addMovie">
      Add Mock Movie
    </button>
  </div>
</template>
