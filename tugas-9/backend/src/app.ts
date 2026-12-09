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


 // GET inventaris berdasarkan ID
app.get('/api/inventaris/:id', (c) => {
  const id = Number(c.req.param('id'))

  const barang = inventaris.find((item) => item.id === id)

  if (!barang) {
    return c.json({ pesan: 'Barang tidak ditemukan' }, 404)
  }

  return c.json(barang)
})

// POST menambahkan barang baru

type Barang = {
  nama: string
  jumlah: number
  kondisi: string
}

app.post('/api/inventaris', async (c) => {
  const body = await c.req.json<Barang>()

  const barangBaru = {
    id: inventaris.length > 0
      ? Math.max(...inventaris.map((item) => item.id)) + 1
      : 1,
    nama: body.nama,
    jumlah: body.jumlah,
    kondisi: body.kondisi
  }

  inventaris.push(barangBaru)

  return c.json({
    pesan: 'Barang berhasil ditambahkan',
    data: barangBaru
  }, 201)
})
