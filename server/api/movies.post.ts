export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  console.log('Received new movie data:', body);
  return {
    message: 'Movie added successfully!',
    movie: body,
  };
});
