import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useEffect, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createProduct, getProductById } from '@/api/product'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { PencilSquareIcon } from '@heroicons/react/24/outline'

type Product = {
  _id: string
  nama: string
  harga: number
  stok: number
}
type FormFields = {
  // _id: string
  nama: string
  harga: number
  stok: number
}

export default function FormDialog({ id }: { id: string }) {

  const [nama, setNama] = useState<string>('')
  const [harga, setHarga] = useState<number>(0)
  const [stok, setStok] = useState<number>(0)

  const [isEdit, setIsEdit] = useState<boolean>()


  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>()

  const getDatabyId = async () => {

  }
  
  const { status, error, data: products } = useQuery({
    queryKey: ['products' , id],
    queryFn: () => getProductById(id),
  })
    useEffect(() => {
      console.log(id)
    }, [id])

  // setNama(products?.nama)

  const queryClient = useQueryClient()

  const { mutate: addMutate } = useMutation({
    mutationFn: createProduct,
    onSuccess: (newProduct) => {
      console.log('newProduct', newProduct)
      queryClient.setQueryData(['products', newProduct._id], newProduct)
    },
  })

  const onSubmit: SubmitHandler<FormFields> = (data) =>{
    console.log(data)
    addMutate({
      nama : data.nama ,
      harga : data.harga,
      stok : data.stok
    })
  }

  // const handleSubmits = (e: React.FormEvent) => {
  //   e.preventDefault()
  //   console.log(nama, harga, stok)
  //   addMutate({ nama, harga, stok })
  // }
  return (
    <Dialog>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTrigger asChild>
          <Button variant="outline" size="sm">
                <PencilSquareIcon className="w-4 h-4 " />
            </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Data</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name-1">Nama</Label>
              <Input
                id="name-1"
                {...register('nama', {
                  required: 'Nama wajib diisi',
                })}
              />
              {errors.nama && (<p className='text-red-500'>{errors.nama.message}</p>) }
            </div>
            <div className="grid gap-3">
              <Label htmlFor="email-1">Harga</Label>
              <Input
                id="email-1"

                {...register('harga', {
                  required: 'Harga wajib diisi',
                })}
                type="number"
              />
              {errors.harga && (<p className='text-red-500'>{errors.harga.message}</p>) }
            </div>
            <div className="grid gap-3">
              <Label htmlFor="nohp-1">No Handphone</Label>
              <Input
                id="nohp-1"
                {...register('stok', {
                  required: 'Stok wajib diisi',
                })}
                type='number'
              />
              {errors.nama && (<p className='text-red-500'>{errors.stok.message}</p>) }
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              className=""
              type="submit"
              onClick={handleSubmit(onSubmit)}
              disabled={isSubmitting}
            >
              Submit Data
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
