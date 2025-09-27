import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from './ui/button'

export default function FormInput({ label }: { label: string }) {
  return (
    <div className="flex w-full items-center gap-3 mb-3">
      <Input type="email" id="email" placeholder={label} />
      <Button type="submit" variant="outline">
        Search
      </Button>
    </div>
  )
}
