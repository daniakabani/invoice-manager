'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { ChevronLeft } from 'lucide-react'
import { useInvoiceStore } from '@/store/invoices'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Drawer, DrawerContent, DrawerTrigger } from '@/components/ui/drawer'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { InvoiceForm } from '@/components/modules'
import { formatCurrency, formatDate } from '@/lib/utils'
import { getBadgeVariant } from '@/helpers'

export default function InvoiceDetail({ id }: { id: string } = { id: '' } as const) {
  const { invoices, deleteInvoice, markAsPaid } = useInvoiceStore()
  const router = useRouter()

  const invoice = invoices.find(inv => inv.id === id)
  const [openEdit, setOpenEdit] = React.useState(false)
  const [openDelete, setOpenDelete] = React.useState(false)

  if (!invoice) {
    return <div className='p-10 text-center'>Invoice not found</div>
  }

  const handleDelete = () => {
    deleteInvoice(invoice.id)
    setOpenDelete(false)
    router.push('/')
  }

  return (
    <div className='animate-in fade-in slide-in-from-bottom-4 mx-auto max-w-[730px] px-6 py-8 duration-500 md:py-14 lg:px-0'>
      <Button
        variant='ghost'
        className='mb-8 pl-0 hover:bg-transparent hover:text-[#888EB0]'
        onClick={() => router.back()}
      >
        <ChevronLeft className='mr-2 h-4 w-4 text-[#7C5DFA]' />
        Go back
      </Button>

      {/* Header */}
      <div className='bg-card mb-6 flex w-full flex-col justify-between gap-4 rounded-lg p-6 shadow-sm md:flex-row md:items-center'>
        <div className='flex w-full items-center justify-between md:w-auto md:justify-start md:gap-4'>
          <span className='text-sm text-[#858BB2]'>Status</span>
          <Badge variant={getBadgeVariant(invoice.status)}>{invoice.status}</Badge>
        </div>

        <div className='bg-card flex w-full items-center justify-between md:w-auto md:gap-2 md:bg-transparent'>
          <Drawer open={openEdit} onOpenChange={setOpenEdit}>
            <DrawerTrigger asChild>
              <Button
                variant='secondary'
                className='rounded-full bg-[#F9FAFE] text-[#7E88C3] hover:bg-[#DFE3FA] dark:bg-[#252945] dark:text-white dark:hover:bg-[#252945]/80'
              >
                Edit
              </Button>
            </DrawerTrigger>
            <DrawerContent className='w-full sm:max-w-[600px]'>
              <InvoiceForm invoice={invoice} setOpen={setOpenEdit} />
            </DrawerContent>
          </Drawer>

          <Dialog open={openDelete} onOpenChange={setOpenDelete}>
            <DialogTrigger asChild>
              <Button variant='destructive' className='rounded-full'>
                Delete
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Confirm Deletion</DialogTitle>
                <DialogDescription>
                  Are you sure you want to delete invoice #{invoice.id}? This action cannot be
                  undone.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant='secondary' onClick={() => setOpenDelete(false)}>
                  Cancel
                </Button>
                <Button variant='destructive' onClick={handleDelete}>
                  Delete
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {invoice.status !== 'paid' && (
            <Button
              className='rounded-full bg-[#7C5DFA] text-white hover:bg-[#9277FF]'
              onClick={() => markAsPaid(invoice.id)}
            >
              Mark as Paid
            </Button>
          )}
        </div>
      </div>

      {/* Details */}
      <div className='bg-card rounded-lg p-6 shadow-sm md:p-12'>
        <div className='flex flex-col gap-8 md:flex-row md:justify-between'>
          <div>
            <h1 className='text-xl font-bold'>
              <span className='text-[#888EB0]'>#</span>
              {invoice.id}
            </h1>
            <p className='text-sm text-[#7E88C3]'>{invoice.description}</p>
          </div>
          <div className='text-right text-sm text-[#7E88C3]'>
            <p>{invoice.senderAddress.street}</p>
            <p>{invoice.senderAddress.city}</p>
            <p>{invoice.senderAddress.postCode}</p>
            <p>{invoice.senderAddress.country}</p>
          </div>
        </div>

        <div className='mt-10 grid grid-cols-2 gap-8 md:grid-cols-3'>
          <div className='flex flex-col gap-8'>
            <div>
              <p className='mb-3 text-sm text-[#7E88C3]'>Invoice Date</p>
              <h3 className='text-lg font-bold'>{formatDate(invoice.createdAt)}</h3>
            </div>
            <div>
              <p className='mb-3 text-sm text-[#7E88C3]'>Payment Due</p>
              <h3 className='text-lg font-bold'>{formatDate(invoice.paymentDue)}</h3>
            </div>
          </div>

          <div>
            <p className='mb-3 text-sm text-[#7E88C3]'>Bill To</p>
            <h3 className='mb-2 text-lg font-bold'>{invoice.clientName}</h3>
            <div className='text-sm text-[#7E88C3]'>
              <p>{invoice.clientAddress.street}</p>
              <p>{invoice.clientAddress.city}</p>
              <p>{invoice.clientAddress.postCode}</p>
              <p>{invoice.clientAddress.country}</p>
            </div>
          </div>

          <div>
            <p className='mb-3 text-sm text-[#7E88C3]'>Sent to</p>
            <h3 className='text-lg font-bold'>{invoice.clientEmail}</h3>
          </div>
        </div>

        {/* Items Table */}
        <div className='mt-10 overflow-hidden rounded-lg bg-[#F9FAFE] dark:bg-[#252945]'>
          <div className='hidden grid-cols-5 p-8 text-sm text-[#7E88C3] md:grid'>
            <div className='col-span-2'>Item Name</div>
            <div className='text-right'>QTY.</div>
            <div className='text-right'>Price</div>
            <div className='text-right'>Total</div>
          </div>

          <div className='px-6 md:px-8'>
            {invoice.items.map((item, idx) => (
              <div
                key={idx}
                className='flex items-center justify-between py-4 text-sm font-bold md:grid md:grid-cols-5 md:py-6'
              >
                <div className='col-span-2 md:mb-0'>
                  <p className='text-foreground'>{item.name}</p>
                  <p className='block text-[#7E88C3] md:hidden'>
                    {item.quantity} x {formatCurrency(item.price)}
                  </p>
                </div>
                <div className='hidden text-right text-[#7E88C3] md:block'>{item.quantity}</div>
                <div className='hidden text-right text-[#7E88C3] md:block'>
                  {formatCurrency(item.price)}
                </div>
                <div className='text-foreground text-right'>{formatCurrency(item.total)}</div>
              </div>
            ))}
          </div>

          <div className='flex items-center justify-between bg-[#373B53] p-6 text-white md:px-8 dark:bg-[#0C0E16]'>
            <p className='text-sm'>Amount Due</p>
            <h2 className='text-2xl font-bold'>{formatCurrency(invoice.total)}</h2>
          </div>
        </div>
      </div>
    </div>
  )
}
