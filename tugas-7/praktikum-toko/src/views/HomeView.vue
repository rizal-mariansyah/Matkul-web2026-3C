<script setup>
import ProductCard from "../components/Product.vue";

const daftarProduk = [
  {
    id: 1,
    name: "laptop",
    description: "laptop gaming performa tinggi",
    price: 10000000,
  },
  {
    id: 2,
    name: "mouse gaming",
    description: "mouse gaming wireless praktis",
    price: 200000,
  },
  {
    id: 3,
    name: "keyboard gaming",
    description: "keyboard gaming tampilan keren",
    price: 3000000,
  },
];
</script>

<template>
  <main class="halaman-home">
    <h1>Katalog Produk</h1>
    <p class="subjudul">
      Berikut adalah daftar produk yang tersedia di toko kami:
    </p>
    <div class="daftar-produk">
      <ProductCard
        v-for="produk in daftarProduk"
        :key="produk.id"
        :product="produk"
      />
    </div>
  </main>
</template>

<style scoped>
.halaman-home {
  padding: 25px;
}

h1 {
  margin-bottom: 8px;
}

.subjudul {
  color: #666;
  margin-bottom: 25px;
}

.daftar-produk {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}
</style>
