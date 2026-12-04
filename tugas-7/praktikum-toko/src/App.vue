<script setup>
// Mengambil store keranjang dari Pinia
import { useCartStore } from "./stores/cart";

// Menghubungkan aplikasi dengan keranjang
const cartStore = useCartStore();
</script>

<template>
  <div class="aplikasi-toko">
    <header class="navbar">
      <h2>Toko Sederhana</h2>

      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/cart">Keranjang</RouterLink>
      </nav>
    </header>

    <RouterView />
  </div>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f8fafc;
  color: #222;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 25px;
  background: #1e293b;
  color: white;
}

.navbar h2 {
  margin: 0;
}

.navbar nav {
  display: flex;
  gap: 20px;
}

.navbar a {
  color: white;
  text-decoration: none;
}

.navbar a.router-link-active {
  color: #93c5fd;
  font-weight: bold;
}
</style>
