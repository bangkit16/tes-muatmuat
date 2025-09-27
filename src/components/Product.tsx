import { Link } from 'react-router-dom'
import { EyeIcon, PencilSquareIcon } from '@heroicons/react/24/outline'
import { TrashIcon } from 'lucide-react'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { Button } from '@mantine/core'
import FormDialog from './FormDialog'
import FormDialogEdit from './FormDialogEdit'
import { DeleteDialog } from './DeleteDialog'

type Product = {
  _id: string
  nama: string
  harga: number
  stok: number
}

const Product = ({ _id, nama, harga, stok }: Product) => {
  return (
    <div className="w-full justify-center p-8 flex flex-col bg-transparent ">
      <div className="h-52 w-full bg-gray-200"></div>
      <div className="mt-3">
        <p className="text-center text-lg font-semibold">{nama}</p>
        <p className="text-center text-base text-gray-600">Rp. {harga}</p>
        <p className="text-center text-sm font-light">Stok : {stok}</p>
      </div>
      <div className="flex space-x-2 justify-center mt-4">
        <Tooltip>
          <TooltipTrigger>
            {/* <FormDialogEdit id={_id} /> */}
            <Button variant="secondary" size="sm" className="mx-1" asChild>
              <Link to={`/users/${_id}/edit`}>
                <PencilSquareIcon className="w-4 h-4 " />
              </Link>
            </Button>
            {/* <FormDialog id={_id} /> */}
          </TooltipTrigger>
          <TooltipContent>Edit</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger>
            <DeleteDialog id={_id} />
          </TooltipTrigger>
          <TooltipContent>Hapus</TooltipContent>
        </Tooltip>
      </div>
    </div>
  )
}

export default Product
