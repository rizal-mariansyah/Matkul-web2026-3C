<script setup>
// Mengambil fungsi useCartStore dari file cart.js
import { useCartStore } from "../stores/cart";

// Menerima data produk dari komponen induk (HomeView)
const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
});

// Menghubungkan komponen dengan keranjang Pinia
const cartStore = useCartStore();

// Fungsi yang dijalankan ketika tombol Beli diklik
function beliProduk() {
  cartStore.addToCart(props.product);

  alert(props.product.name + " berhasil ditambahkan ke keranjang!");
}
</script>
<template>
  <div class="product-card">
    <img :src="product.image" :alt="product.name" class="product-image" />
    <h3>{{ product.name }}</h3>
    <p>{{ product.description }}</p>
    <strong>{{ product.price.toLocaleString("id-ID") }}</strong>

    <button @click="beliProduk">Beli Sekarang</button>
  </div>
</template>

<style scoped>
.product-card {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 10px;
  background: white;
}

.product-card h3 {
  margin-bottom: 10px;
}

.product-card p {
  color: #666;
}

.product-card strong {
  display: block;
  margin: 15px 0;
}

.product-card button {
  padding: 10px 15px;
  border: none;
  border-radius: 6px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}

.product-image {
  width: 100%;
  height: 180px;
  object-fit: contain;
  border-radius: 8px;
  margin-bottom: 10px;
}
</style>
