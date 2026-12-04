
import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  // Data keranjang dimulai dari kosong
  state: () => ({
    items: []
  }),

  // Fungsi untuk menambahkan produk
  actions: {
    addToCart(product) {
      const produkAda = this.items.find(
        item => item.id === product.id
      )

      if (produkAda) {
        produkAda.quantity++
      } else {
        this.items.push({
          ...product,
          quantity: 1
        })
      }
    }
  },

  // Menghitung total barang
  getters: {
    jumlahProduk: (state) => {
      return state.items.reduce(
        (total, item) => total + item.quantity, 0
      )
    }
  }
})
