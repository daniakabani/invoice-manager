'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { Plus, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { InvoiceStatus } from '@/types'
import Image from 'next/image'
import { useInvoiceStore } from '@/store/invoices'
import { Drawer, DrawerContent, DrawerTrigger } from '@/components/ui/drawer'
import { InvoiceForm } from '@/components/modules'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { formatCurrency, formatDate } from '@/lib/utils'
import { getBadgeVariant } from '@/helpers'

export function InvoicesList() {
  const { invoices } = useInvoiceStore()
  const router = useRouter()
  const [filter, setFilter] = React.useState<InvoiceStatus | 'all'>('all')
  const [openCreate, setOpenCreate] = React.useState(false)

  const filteredInvoices = React.useMemo(() => {
    if (filter === 'all') return invoices
    return invoices.filter(invoice => invoice.status === filter)
  }, [filter, invoices])

  return (
    <div className='mx-auto max-w-[730px] px-6 py-8 md:py-14 lg:px-0'>
      {/* Header */}
      <div className='mb-16 flex items-center justify-between'>
        <div>
          <h1 className='text-3xl font-bold tracking-tight md:text-4xl'>Invoices</h1>
          <p className='mt-2 text-sm text-[#888EB0]'>
            <span className='hidden md:inline'>There are </span>
            {filteredInvoices.length}
            <span className='hidden md:inline'> total</span> invoices
          </p>
        </div>

        <div className='flex items-center gap-4 md:gap-10'>
          {/* Filter */}
          <div className='flex items-center'>
            <Select
              value={filter}
              onValueChange={value => setFilter(value as InvoiceStatus | 'all')}
            >
              <SelectTrigger className='hover:text-muted-foreground w-[150px] border-none bg-transparent font-bold shadow-none focus:ring-0 focus:ring-offset-0'>
                <SelectValue placeholder='Filter by status' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='all'>All Status</SelectItem>
                <SelectItem value='draft'>Draft</SelectItem>
                <SelectItem value='pending'>Pending</SelectItem>
                <SelectItem value='paid'>Paid</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Create Invoice Button */}
          <Drawer open={openCreate} onOpenChange={setOpenCreate}>
            <DrawerTrigger asChild>
              <Button
                size='lg'
                className='h-12 rounded-full bg-[#7C5DFA] pr-4 pl-2 text-white hover:bg-[#9277FF]'
              >
                <div className='flex h-8 w-8 items-center justify-center rounded-full bg-white p-2'>
                  <Plus className='h-5 w-5 text-[#7C5DFA]' strokeWidth={3} />
                </div>
                <span className='ml-2 font-bold'>New Invoice</span>
              </Button>
            </DrawerTrigger>
            <DrawerContent title="Create an invoice" className='w-full sm:max-w-[600px]'>
              <InvoiceForm setOpen={setOpenCreate} />
            </DrawerContent>
          </Drawer>
        </div>
      </div>

      {/* Invoice List */}
      <div className='flex flex-col gap-4'>
        {filteredInvoices.map(invoice => (
          <div
            key={invoice.id}
            onClick={() => router.push(`/invoice/${invoice.id}`)}
            className='group bg-card flex cursor-pointer flex-col items-center justify-between gap-4 rounded-lg border border-transparent p-6 shadow-sm transition-all hover:border-[#7C5DFA] md:flex-row md:gap-6'
          >
            <div className='flex w-full items-center justify-between md:w-auto md:gap-10'>
              <span className='text-sm font-bold'>
                <span className='text-[#7E88C3]'>#</span>
                {invoice.id}
              </span>
              <span className='text-sm text-[#858BB2] md:hidden'>{invoice.clientName}</span>
            </div>

            <div className='flex w-full flex-1 flex-col justify-between gap-4 md:flex-row md:items-center'>
              <div className='flex flex-col gap-1 md:flex-row md:items-center md:gap-10'>
                <span className='w-28 text-sm text-[#888EB0]'>
                  Due {formatDate(invoice.paymentDue)}
                </span>
                <span className='hidden w-32 text-left text-sm text-[#858BB2] md:inline'>
                  {invoice.clientName}
                </span>
              </div>

              <div className='flex w-full items-center justify-between md:w-auto md:gap-10'>
                <span className='text-lg font-bold tracking-tight'>
                  {formatCurrency(invoice.total)}
                </span>

                <div className='flex items-center gap-5'>
                  <Badge variant={getBadgeVariant(invoice.status)}>{invoice.status}</Badge>
                  <ChevronRight className='hidden h-4 w-4 text-[#7C5DFA] md:block' />
                </div>
              </div>
            </div>
          </div>
        ))}

        {filteredInvoices.length === 0 && (
          <div className='flex flex-col items-center justify-center py-20 text-center'>
            <div className='mb-8'>
              <Image
                src='/assets/illustration-empty.svg'
                alt='Empty state illustration'
                width={200}
                height={200}
              />
            </div>
            <h2 className='text-2xl font-bold'>There is nothing here</h2>
            <p className='text-muted-foreground mt-2 max-w-[220px] text-sm'>
              Create an invoice by clicking the <span className='font-bold'>New Invoice</span>{' '}
              button and get started
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
