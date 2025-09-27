import Product from './Product'
import { useQuery } from '@tanstack/react-query'
import { getAllProducts } from '@/api/product'
import { useEffect } from 'react'
import { Skeleton } from './ui/skeleton'

const ProductContainer = () => {
  const { status, error, data: products } = useQuery({
    queryKey: ['products'],
    queryFn: getAllProducts,
  })

  if (status === 'pending')
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 justify-center items-center">
        <Skeleton className="w-full h-60" />
        <Skeleton className="w-full h-60" />
        <Skeleton className="w-full h-60" />
        <Skeleton className="w-full h-60" />
      </div>
    )

  if (products?.length == 0)
    return (
      <div>
        <h3 className="text-red-500">Tidak ada data</h3>
      </div>
    )
  if (status === 'error') return <h1>{JSON.stringify(error)}</h1>

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 justify-center items-center">
      {products.map((product, index) => {
        return (
          <Product
            key={index}
            _id={product._id}
            nama={product.nama}
            harga={product.harga}
            stok={product.stok}
          />
        )
      })}
    </div>
  )
}

export default ProductContainer
