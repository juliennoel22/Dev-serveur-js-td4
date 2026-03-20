import { fetchLesFilmsDepuisLaBdd } from "../utils/db";

export default defineEventHandler(async (event) => {
  const movies = await fetchLesFilmsDepuisLaBdd();
  return movies;
});
