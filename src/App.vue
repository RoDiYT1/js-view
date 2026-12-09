
<script>
import { ref } from 'vue';

let quantity = ref(1)
const price = 2499

function increase(){
  quantity.value++
}
function decrease(){
  if (quantity.value > 1){
    quantity.value--
  }
}
function reset(){
  quantity.value = 1
}
</script>

<template>
  <main class="shop">
    <h1>helo view</h1>
    <article class="product-card">
      <img src="./assets/1.jpg" class="product-image" alt="navooshnikey">
      <h2>Wireless headphoneys</h2>
      <p class="product-description">Bluetooth 5.1 up to 40 hours of battery life</p>
      <p class="price">{{price}} uah</p>
      <div class="quantity">
        <span>Amount in stoc: </span>
        <button type="button" @click="decrease">-</button>
        <span class="number" @click="reset">{{quantity}}</span>
        <button type="button" @click="increase">+</button>
      </div>
      <p class="total">Total price: {{price * quantity}} uah</p>
      <button type="button" class="reset" @click="reset">Reset</button>
    </article>
  </main>
</template>

<style scoped>
*{
  box-sizing:border-box;
  margin: 0;
  padding: 0;
}
.shop{
  max-width: 420px;
  margin: 40px 0;
  padding: 0 20px;}
h1{
  text-align: center;
  color: #16845b;
}
.product-card{
  padding: 20px;
  background: #eeeeee;
  border-radius: 10px;
  box-shadow: 0 6px 25px #00000015;
}
h2{
  font-size: 12px;
  margin: 20px 0 10px 0;
}
.product-description{
  color: #64748b;
}
.price{
  font-size: 25px;
  font-weight: bold;
}
.quantity {
  display: flex;
  align-items: center;
  gap: 12px;
}
.quantity span:first-child{
  margin-right: auto;
}
button{
  border: 0;
  border-radius: 10px;
  padding: 10px 15px;
  background: #16845b;
  color: #fff;
  cursor: pointer;
  font-size: 16px;
}
button:hover{
  background: #0d4935;
}
.number{
  min-width: 25px;
  text-align: center;
  font-weight: bold;
}
.total{
  margin: 20px 0;
  padding: 15px 0;
  border-top: 1px solid #dddddd;
  font-weight: bold;
  color: #16845b;
}
.reset{
  width: 100%;
  background: #202938;
}
.product-image{
  width: 100%;
  height: 220px;
  object-fit: contain;
  border-radius: 15px;
}
</style>
