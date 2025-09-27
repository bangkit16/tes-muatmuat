import axios from 'axios'

type Product = {
  _id: string
  nama: string
  harga: number
  stok: number
}
export function getAllProducts() {
  return axios
    .get<Product[]>('http://localhost:3000/products')
    .then((res) => res.data)
}

export function getProductById(id: string) {
  return axios
    .get<Product>(`https:/localhost:3000/products/${id}`)
    .then((res) => res.data)
}

export function createProduct({
  nama,
  harga,
  stok,
}: {
  nama: string
  harga: number
  stok: number
}) {
  return axios
    .post<Product>('http://localhost:3000/products', {
      nama,
      harga,
      stok,
    })
    .then((res) => res.data)
}
export function updateProduct({
  _id,
  nama,
  harga,
  stok,
}: {
  _id: string
  nama: string
  harga: number
  stok: number
}) {
  return axios
    .put<Product>(`http://localhost:3000/products/${_id}`, {
      nama,
      harga,
      stok,
    })
    .then((res) => res.data)
}

export function deleteProduct({ id }: { id: string }) {
  return axios
    .delete<Product>(`https:/localhost:3000/products/${id}`)
    .then((res) => res.data)
}
