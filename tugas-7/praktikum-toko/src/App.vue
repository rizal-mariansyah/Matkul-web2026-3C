<script setup>
import { useCartStore } from "./stores/cart";
import { storeToRefs } from "pinia";

// Menghubungkan aplikasi dengan Pinia
const cartStore = useCartStore();

// Mengambil jumlah produk secara reaktif
const { jumlahProduk } = storeToRefs(cartStore);
</script>
<template>
  <div class="aplikasi-toko">
    <!-- Bagian navigasi aplikasi -->
    <header class="navbar">
      <h2>Toko Sederhana</h2>

      <nav>
        <!-- Link menuju halaman utama -->
        <RouterLink to="/">Home</RouterLink>

        <!-- Link menuju halaman keranjang -->
        <RouterLink to="/cart">
          Keranjang ({{ jumlahProduk }})
        </RouterLink>
      </nav>
    </header>

    <!-- Tempat menampilkan halaman sesuai URL -->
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
