import { deleteProduct } from '@/api/product'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { TrashIcon } from '@heroicons/react/24/outline'
import { useMutation } from '@tanstack/react-query'

export function DeleteDialog({ id }: { id: string }) {
  const { mutate: deleteMutate } = useMutation({
    mutationFn: deleteProduct,
    onSuccess: (newProduct) => {
      console.log('newProduct', newProduct)
      // queryClient.setQueryData(['products', newProduct._id], newProduct)
    },
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    deleteMutate({
      id: id,
    })
  }
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline" size="sm">
          <TrashIcon className="w-4 h-4 " />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Apakah kamu yakin menghapus data</AlertDialogTitle>
          <AlertDialogDescription>
            Aksi ini tidak bisa di kembalikan. Ini akan menghapus datamu
            permanen
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleSubmit}>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
