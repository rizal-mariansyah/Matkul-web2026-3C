import { Hono } from 'hono'

const app = new Hono()




// Data inventaris laboratorium
const inventaris = [
  {
    id: 1,
    nama: 'Komputer',
    jumlah: 20,
    kondisi: 'Baik'
  },
  {
    id: 2,
    nama: 'Proyektor',
    jumlah: 3,
    kondisi: 'Baik'
  },
  {
    id: 3,
    nama: 'Switch',
    jumlah: 5,
    kondisi: 'Baik'
  },
  {
    id: 4,
    nama: 'Router',
    jumlah: 4,
    kondisi: 'Baik'
  }
]

// get semua data inventaris
app.get('/api/inventaris', (c) => {
  return c.json(inventaris)
})

app.get('/', (c) => {
  return c.text('API Inventaris Laboratorium')
})

export default app

