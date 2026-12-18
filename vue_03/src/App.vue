
<script setup>
import {ref} from 'vue';

let movies = [{
  title: "Дюна частина 3",
  genre: "пригоди фонтастика екшн",
  price: 180,
  poster: '/images/images (1).jfif'
},
  {
    title: "холодні ігри",
    genre: "пригоди реалії екшн",
    price: 190,
    poster: '/images/images.jfif'
  },
  {
    title: "messники",
    genre: "фонтастика екшн двіжуха",
    price: 180,
    poster: '/images/images (2).jfif'
  }
]

let selectedMovie = ref(0)
let time = ref("14:00")
let count = ref(1)
let message = ref('')

function selectMovie(index) {
  selectedMovie.value = index;
  count.value = 1;
  message.value = '';
}

let tickets = ref([
  {'14:00': 20, '15:00': 5, '18:00': 9, '20:00': 3},
  {'14:00': 18, '15:00': 2, '18:00': 0, '20:00': 1},
  {'14:00': 12, '15:00': 6, '18:00': 2, '20:00': 0}
])

function selectTime(newTime) {
  time.value = newTime;
  count.value = 1;
  message.value = '';
}

function increase() {
  let seats = tickets.value[selectedMovie.value][time.value];

  if (count.value < 6 && count.value < seats) {
    count.value++;
    message.value = '';
  }
}

function decrease() {
  if (count.value > 1) {
    count.value--;
    message.value = '';
  }
}

function reserve() {
  let movie = movies[selectedMovie.value];
  let seats = tickets.value[selectedMovie.value][time.value];

  if (seats === 0 || count.value > seats || count.value < 1) {
    return;
  }

  tickets.value[selectedMovie.value][time.value] -= count.value;

  message.value = `${movie.title}|${movie.genre}|${time.value}|Квитків:${count.value}|Сума:${count.value * movie.price} грн`;
}
</script>

<template>
  <main class="cinema">
    <h1>My CINEMA</h1>
    <p>Бронювання квитків</p>

    <div class="movie-buttons">
      <button
          type="button"
          @click="selectMovie(0)"

      >Dune</button>

      <button
          type="button"
          @click="selectMovie(1)"
      >Hoonger games</button>

      <button
          type="button"
          @click="selectMovie(2)"
      >Avengers</button>
    </div>

    <article class="cinema-card">
      <img :src="movies[selectedMovie].poster" class="poster">

      <section class="details">
        <h2>{{ movies[selectedMovie].title }}</h2>
        <p>{{ movies[selectedMovie].genre }}</p>
        <p class="price">{{ movies[selectedMovie].price }} грн</p>

        <h3>Оберіть сеанс</h3>

        <div class="session">
          <button type="button" @click="selectTime('14:00')">14:00</button>

          <button type="button" @click="selectTime('15:00')">15:00</button>

          <button type="button" @click="selectTime('18:00')">18:00</button>

          <button type="button" @click="selectTime('20:00')">20:00</button>
        </div>

        <p>Обраний час: {{ time }}</p>

        <p v-if="tickets[selectedMovie][time] === 0" class="sold">
          Квиткі продано
        </p>

        <p v-else-if="tickets[selectedMovie][time] <= 5" class="low">
          Мало квитків: {{ tickets[selectedMovie][time] }}
        </p>

        <p v-else class="in-stock">
          Вільних місць: {{ tickets[selectedMovie][time] }}
        </p>

        <div class="quantity">
          <button type="button" @click="decrease" :disabled="count <= 1">-</button>

          <span>{{ count }}</span>

          <button
              type="button"
              @click="increase"
              :disabled="count >= 6 || count >= tickets[selectedMovie][time]"
          >+</button>
        </div>

        <div v-if="message" class="confirm">
          <h3>Броньювання підтверджено</h3>
          <p class="message">{{ message }}</p>
        </div>

        <p class="total">
          {{ movies[selectedMovie].price * count }} грн
        </p>

        <button class="reserve" type="button" @click="reserve">Заброньовано</button>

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

.status {
  padding: 10px;
  border-radius: 5px;
  font-weight: bold;
}
.sold {
  background: #492526;
  color: #fff;
  padding: 10px;
  border-radius: 5px;
}
.low {
  background: #aa9600;
  color: #fff;
  padding: 10px;
  border-radius: 5px;
}
.in-stock {
  background: #beef67;
  color: #101522;
  padding: 10px;
  border-radius: 5px;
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
.movie-buttons, .session, .quantity {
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
  color: #beef67;
  min-height: 20px;
}
</style>
