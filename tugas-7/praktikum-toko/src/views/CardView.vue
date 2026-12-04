<script setup>
// Mengambil store keranjang dari Pinia
import { useCartStore } from "../stores/cart";

// Menghubungkan halaman ini dengan data keranjang
const cartStore = useCartStore();
</script>
<template>
  <main class="halaman-cart">
    <h1>Keranjang Belanja</h1>

    <!-- Jika keranjang masih kosong -->
    <p v-if="cartStore.items.length === 0">Keranjang belanja masih kosong.</p>

    <!-- Jika sudah ada produk di keranjang -->
    <div v-else>
      <div v-for="item in cartStore.items" :key="item.id" class="item-cart">
        <!-- Menampilkan nama produk -->
        <h3>{{ item.name }}</h3>

        <!-- Menampilkan harga produk -->
        <p>Harga: Rp {{ item.price.toLocaleString("id-ID") }}</p>

        <!-- Menampilkan jumlah produk -->
        <p>Jumlah: {{ item.quantity }}</p>

        <!-- Menghitung subtotal setiap produk -->
        <strong>
          Subtotal: Rp
          {{ (item.price * item.quantity).toLocaleString("id-ID") }}
        </strong>
      </div>

      <!-- Menampilkan total seluruh barang -->
      <h2>Total Barang: {{ cartStore.jumlahProduk }}</h2>
    </div>
  </main>
</template>
<style scoped>
.halaman-cart {
  padding: 25px;
}

.item-cart {
  padding: 15px;
  margin: 15px 0;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.item-cart p {
  margin: 8px 0;
}
</style>
