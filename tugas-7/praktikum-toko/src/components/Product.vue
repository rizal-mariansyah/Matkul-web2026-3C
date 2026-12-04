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
  // Mengirim data produk ke fungsi addToCart
  cartStore.addToCart(props.product);
}
</script>
