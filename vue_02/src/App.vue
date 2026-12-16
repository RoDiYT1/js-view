<script setup>
import {ref} from 'vue';
let movies=[{
  title: "Дюна частина 3",
  genre: "пригоди фонтастика екшн",
  price: 180,
  poster: '/images/images.jfif'
},
    {
      title: "холодні ігри",
      genre: "пригоди фонтастика екшн",
        price: 190,
    poster: '/images/images (2).jfif'
},
  {
    title: "messники",
    genre: "пригоди фонтастика екшн",
    price: 180,
    poster: '/images/images (2).jfif'
  }
]
let selectedMovie= ref(0)
let time = ref("14:00")
let count = ref(1)
function selectMovie(index){
  selectedMovie.value = index;
}
function selectTime(newTime){
  selectedMovie.value = newTime;
}
function increase(){
  if (count.value <6) {
    count.value++;
  }

}
function decrease(){
  if (count.value >= 1) {
    count.value--;
  }
}


</script>

<template>
<main class="cinema">
  <h1>My CINEMA</h1>
  <p>Бронювання квитків</p>

  <div class="movie-buttons">
    <button type="button">Dune</button>
    <button type="button">Hoonger games</button>
    <button type="button">Avengers</button>
  </div>

  <article class="cinema-card">
    <img v-bind:src="movies[selectedMovie].poster" class="poster">
    <section class="details">
      <h2>{{movies[selectedMovie].title}}}</h2>
      <p>{{movies[selectedMovie].genre}}</p>
      <p class="price">{{movies[selectedMovie].price}} грн</p>
      <h3>Оберіть сеанс</h3>
      <div class="session">
        <button type="button" @click="selectTime('14:00')">14:00</button>
        <button type="button">16:00</button>
        <button type="button">18:00</button>
        <button type="button">20:00</button>
      </div>
      <p>Обраний час: 18:00</p>

      <div class="quantity">
        <button type="button" @click="decrease">-</button>
        <span>{{count}}</span>
        <button type="button" @click="increase">+</button>

      </div>
      <p class="total">{{movies[selectedMovie].price*count}} грн</p>
      <button class="button">Заброньовано</button>
      <p class="message" role="status"></p>

    </section>

  </article>
</main>



</template>

<style scoped>
* {
  box-sizing: border-box;
}
body {
  margin: 0;
  background: #101522;
  color: #f4f5fa;
  font-family: Arial, sans-serif;
}
.cinema {
  max-width: 880px;
  padding: 24px;
  margin: 30px auto;
}
h1 {
  margin: 0;
  font-size: 36px;
  color: #fbbf24;
}
.subtitle {
  color: #aeb8ca;
}
.movie-buttons, .sessions, .quantity {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
.movie-buttons {
  margin: 24px 0 16px;
}
.cinema-card {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 24px;
  padding: 24px;
  background: #1c2435;
  border-radius: 16px;
  color: #aeb8ca;
}
.poster {
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  border-radius: 12px;
  background: #334155;
}
.details h2 {
  margin-top: 0;
}
.details h3 {
  font-size: 16px;
  margin: 22px 0 10px;
}
.price, .total {
  color: #fbbf24;
  font-weight: bold;
}
button {
  padding: 10px 15px;
  border: 1px solid #475569;
  border-radius: 8px;
  background: #303b51;
  color: white;
  font-size: 15px;
  cursor: pointer;
}
button:hover:not(:disabled) {
  background: #485873;
}
button[aria-pressed="true"], .reserve {
  background: #fbbf24;
  color: #101522;
  border-color: #fbbf24;
}
button[aria-pressed="true"]:hover, .reserve:hover {
  background: #fcd34d;
}
button:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}
.quantity span {
  min-width: 32px;
  text-align: center;
  font-size: 20px;
  font-weight: bold;
}
.total {
  border-top: 1px solid #475569;
  padding-top: 18px;
  font-size: 23px;
}
.reserve {
  width: 100%;
  font-weight: bold;
}
.message {
  color: #86efac;
  min-height: 20px;
}
</style>
