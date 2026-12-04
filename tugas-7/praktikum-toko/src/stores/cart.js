
import { defineStore } from 'pinia'

// Membuat store bernama 'cart' untuk mengelola keranjang belanja

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: []
  }),

   // ACTIONS: kumpulan fungsi untuk mengubah data keranjang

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

  // GETTERS: mengambil atau menghitung data dari state
  
  getters: {
    jumlahProduk: (state) => {
      return state.items.reduce(
        (total, item) => total + item.quantity, 0
      )
    }
  }
})
