<script setup>
const { data: favsData, refresh: refreshFavs } = await useFetch('/api/favorites');
const favorites = computed(() => favsData.value?.favorites || []);

const toggleFavorite = async (beerId) => {
  const isFav = favorites.value.some(f => f.beer_id === beerId);
  if (isFav) {
    await $fetch('/api/favorites', {
      method: 'DELETE',
      body: { beer_id: beerId },
    });
  } else {
    await $fetch('/api/favorites', {
      method: 'POST',
      body: { beer_id: beerId },
    });
  }
  refreshFavs();
};

const isFavorite = (beerId) => {
  return favorites.value.some(f => f.beer_id === beerId);
};
</script>

<template>
  <div class="container">
    <h1>TP4 - Bières Favorites</h1>

    <div class="single-column">
      <section class="card">
        <h2>Mes Bières Préférées</h2>
        
        <div class="selection">
          <p>Cliquez pour ajouter ou retirer de vos favoris :</p>
          <div class="buttons">
            <button 
              v-for="id in [101, 102, 103, 104, 105]" 
              :key="id"
              :class="{ active: isFavorite(id) }"
              @click="toggleFavorite(id)"
            >
              Bière #{{ id }}
            </button>
          </div>
        </div>

        <h3>Favoris enregistrés (Provenant de MySQL) :</h3>
        <ul v-if="favorites.length">
          <li v-for="fav in favorites" :key="fav.beer_id" class="item-row">
            <span>ID: <strong>{{ fav.beer_id }}</strong></span>
            <span class="date">Ajouté le : {{ new Date(fav.added_at).toLocaleString() }}</span>
          </li>
        </ul>
        <p v-else>Aucune bière en favori pour le moment.</p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 900px;
  margin: 2rem auto;
  font-family: sans-serif;
  color: #333;
  padding: 0 1rem;
}

h1 {
  text-align: center;
  border-bottom: 2px solid #eee;
  padding-bottom: 1rem;
  margin-bottom: 2rem;
}

.single-column {
  max-width: 600px;
  margin: 0 auto;
}

.card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 1.5rem;
  background: #f9f9f9;
}

h2 { margin-top: 0; color: #2c3e50; }

ul { padding-left: 1.2rem; }
li { margin-bottom: 0.5rem; }

.item-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  padding: 0.4rem 0.8rem;
  border-radius: 4px;
}

.btn-small {
  padding: 0.2rem 0.5rem;
  font-size: 0.75rem;
  color: #e74c3c;
  border-color: #e74c3c;
}

.btn-small:hover {
  background: #fdf2f2;
}

button {
  cursor: pointer;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  border: 1px solid #ccc;
  background: white;
  transition: all 0.2s;
}

button:hover { background: #eee; }

.buttons { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1rem; }

button.active {
  background: #f1c40f;
  border-color: #f39c12;
  font-weight: bold;
}

.selection {
  background: #fff;
  padding: 1rem;
  border-radius: 6px;
  margin-bottom: 1.5rem;
  border: 1px dashed #ccc;
}
</style>
