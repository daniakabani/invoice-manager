'use client'

import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { Invoice, InvoiceStatus } from '@/types'
import { generateId, calculatePaymentDue } from '@/lib/utils'
import { useInvoiceStore } from '@/store/invoices'
import { useEffect } from 'react'
import { invoiceSchema } from './schema'

type FormData = z.infer<typeof invoiceSchema>

interface InvoiceFormProps {
  invoice?: Invoice
  setOpen: (open: boolean) => void
}

export function InvoiceForm({ invoice, setOpen }: InvoiceFormProps) {
  const { addInvoice, editInvoice } = useInvoiceStore() // Use Zustand store
  const isEditing = !!invoice

  const defaultValues: Partial<FormData> = invoice
    ? {
        ...invoice,
        paymentTerms: String(invoice.paymentTerms),
        createdAt: invoice.createdAt,
      }
    : {
        senderAddress: { street: '', city: '', postCode: '', country: '' },
        clientName: '',
        clientEmail: '',
        clientAddress: { street: '', city: '', postCode: '', country: '' },
        createdAt: new Date().toISOString().split('T')[0],
        paymentTerms: '30',
        description: '',
        items: [{ name: '', quantity: 1, price: 0, total: 0 }],
      }

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(invoiceSchema),
    defaultValues,
    mode: 'onChange',
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items',
  })

  const watchItems = watch('items')

  useEffect(() => {
    watchItems.forEach((item, index) => {
      const total = (item.quantity || 0) * (item.price || 0)
      if (total !== item.total) {
        setValue(`items.${index}.total`, parseFloat(total.toFixed(2)))
      }
    })
  }, [watchItems, setValue])

  const onSubmit = (data: FormData) => {
    saveInvoice(data, isEditing && invoice?.status === 'draft' ? 'pending' : 'pending')
  }

  const saveInvoice = (data: FormData | Partial<FormData>, status: InvoiceStatus) => {
    const total = (data.items || []).reduce((acc, item) => acc + (item.total || 0), 0)

    const paymentDue = calculatePaymentDue(data.createdAt as string, Number(data.paymentTerms))

    const finalInvoice: Invoice = {
      ...(data as unknown as Invoice),
      id: invoice?.id || generateId(),
      paymentTerms: Number(data.paymentTerms),
      status: isEditing ? (status === 'pending' ? 'pending' : invoice.status) : status,
      paymentDue,
      total,
    }

    if (isEditing) {
      editInvoice(finalInvoice)
    } else {
      addInvoice(finalInvoice)
    }
    setOpen(false)
  }

  const handleSaveAsDraft = () => {
    const data = watch()
    saveInvoice(data, 'draft')
  }

  return (
    <div className='mt-5 pb-10'>
      <h2 className='mb-6 text-2xl font-bold'>
        {isEditing ? (
          <span>
            Edit <span className='text-[#888EB0]'>#</span>
            {invoice.id}
          </span>
        ) : (
          'New Invoice'
        )}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className='space-y-8'>
        {/* Bill From */}
        <div className='space-y-4'>
          <h3 className='text-sm font-bold text-[#7C5DFA]'>Bill From</h3>
          <div className='grid gap-2'>
            <Label>Street Address</Label>
            <Input
              {...register('senderAddress.street')}
              className={errors.senderAddress?.street && 'border-destructive'}
            />
            {errors.senderAddress?.street && (
              <span className='text-destructive text-xs'>Required</span>
            )}
          </div>
          <div className='grid grid-cols-2 gap-4 sm:grid-cols-3'>
            <div className='grid gap-2'>
              <Label>City</Label>
              <Input
                {...register('senderAddress.city')}
                className={errors.senderAddress?.city && 'border-destructive'}
              />
            </div>
            <div className='grid gap-2'>
              <Label>Post Code</Label>
              <Input
                {...register('senderAddress.postCode')}
                className={errors.senderAddress?.postCode && 'border-destructive'}
              />
            </div>
            <div className='col-span-2 grid gap-2 sm:col-span-1'>
              <Label>Country</Label>
              <Input
                {...register('senderAddress.country')}
                className={errors.senderAddress?.country && 'border-destructive'}
              />
            </div>
          </div>
        </div>

        {/* Bill To */}
        <div className='space-y-4'>
          <h3 className='text-sm font-bold text-[#7C5DFA]'>Bill To</h3>
          <div className='grid gap-2'>
            <Label>Client Name</Label>
            <Input
              {...register('clientName')}
              className={errors.clientName && 'border-destructive'}
            />
          </div>
          <div className='grid gap-2'>
            <Label>Client Email</Label>
            <Input
              {...register('clientEmail')}
              placeholder='e.g. email@example.com'
              className={errors.clientEmail && 'border-destructive'}
            />
          </div>
          <div className='grid gap-2'>
            <Label>Street Address</Label>
            <Input
              {...register('clientAddress.street')}
              className={errors.clientAddress?.street && 'border-destructive'}
            />
          </div>
          <div className='grid grid-cols-2 gap-4 sm:grid-cols-3'>
            <div className='grid gap-2'>
              <Label>City</Label>
              <Input
                {...register('clientAddress.city')}
                className={errors.clientAddress?.city && 'border-destructive'}
              />
            </div>
            <div className='grid gap-2'>
              <Label>Post Code</Label>
              <Input
                {...register('clientAddress.postCode')}
                className={errors.clientAddress?.postCode && 'border-destructive'}
              />
            </div>
            <div className='col-span-2 grid gap-2 sm:col-span-1'>
              <Label>Country</Label>
              <Input
                {...register('clientAddress.country')}
                className={errors.clientAddress?.country && 'border-destructive'}
              />
            </div>
          </div>
        </div>

        {/* Invoice Details */}
        <div className='space-y-4'>
          <div className='grid grid-cols-2 gap-4'>
            <div className='grid gap-2'>
              <Label>Invoice Date</Label>
              <Input
                type='date'
                {...register('createdAt')}
                className={errors.createdAt && 'border-destructive'}
                disabled={isEditing}
              />
            </div>
            <div className='grid gap-2'>
              <Label>Payment Terms</Label>
              <Select
                defaultValue={defaultValues.paymentTerms}
                onValueChange={val => setValue('paymentTerms', val)}
              >
                <SelectTrigger>
                  <SelectValue placeholder='Select terms' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='1'>Net 1 Day</SelectItem>
                  <SelectItem value='7'>Net 7 Days</SelectItem>
                  <SelectItem value='14'>Net 14 Days</SelectItem>
                  <SelectItem value='30'>Net 30 Days</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className='grid gap-2'>
            <Label>Project Description</Label>
            <Input
              {...register('description')}
              placeholder='e.g. Graphic Design Service'
              className={errors.description && 'border-destructive'}
            />
          </div>
        </div>

        {/* Item List */}
        <div className='space-y-4'>
          <h3 className='text-lg font-bold text-[#777F98]'>Item List</h3>
          <div className='space-y-4'>
            {fields.map((field, index) => (
              <div key={field.id} className='flex items-end gap-4'>
                <div className='flex-1 gap-2'>
                  <Label className='mb-2 block text-xs'>Item Name</Label>
                  <Input
                    {...register(`items.${index}.name`)}
                    className={errors.items?.[index]?.name && 'border-destructive'}
                  />
                </div>
                <div className='w-16 gap-2'>
                  <Label className='mb-2 block text-xs'>Qty.</Label>
                  <Input
                    type='number'
                    {...register(`items.${index}.quantity`, { valueAsNumber: true })}
                    className={errors.items?.[index]?.quantity && 'border-destructive'}
                  />
                </div>
                <div className='w-24 gap-2'>
                  <Label className='mb-2 block text-xs'>Price</Label>
                  <Input
                    type='number'
                    {...register(`items.${index}.price`, { valueAsNumber: true })}
                    className={errors.items?.[index]?.price && 'border-destructive'}
                  />
                </div>
                <div className='w-16 gap-2'>
                  <Label className='mb-2 block text-xs'>Total</Label>
                  <div className='flex h-10 items-center text-sm font-bold text-[#888EB0]'>
                    {watchItems[index]?.total?.toFixed(2) || '0.00'}
                  </div>
                </div>
                <Button
                  type='button'
                  variant='ghost'
                  size='icon'
                  className='hover:text-destructive mb-1'
                  onClick={() => remove(index)}
                >
                  <Trash2 className='h-4 w-4' />
                </Button>
              </div>
            ))}
            <Button
              type='button'
              variant='secondary'
              className='w-full bg-[#F9FAFE] text-[#7E88C3] hover:bg-[#DFE3FA] dark:bg-[#252945] dark:text-white dark:hover:bg-[#252945]/80'
              onClick={() => append({ name: '', quantity: 1, price: 0, total: 0 })}
            >
              + Add New Item
            </Button>
          </div>
          {errors.items && <p className='text-destructive text-sm'>{errors.items.message}</p>}
        </div>

        {/* Footer Actions */}
        <div className='flex justify-between gap-4 pt-8'>
          {isEditing ? (
            <div className='flex w-full justify-end gap-4'>
              <Button
                type='button'
                variant='secondary'
                onClick={() => setOpen(false)}
                className='rounded-full bg-[#F9FAFE] text-[#7E88C3] hover:bg-[#DFE3FA] dark:bg-[#252945] dark:text-white'
              >
                Cancel
              </Button>
              <Button
                type='submit'
                className='rounded-full bg-[#7C5DFA] text-white hover:bg-[#9277FF]'
              >
                Save Changes
              </Button>
            </div>
          ) : (
            <>
              <Button
                type='button'
                variant='secondary'
                onClick={() => setOpen(false)}
                className='rounded-full bg-[#F9FAFE] text-[#7E88C3] hover:bg-[#DFE3FA] dark:bg-[#252945] dark:text-white'
              >
                Discard
              </Button>
              <div className='flex gap-4'>
                <Button
                  type='button'
                  variant='secondary'
                  onClick={handleSaveAsDraft}
                  className='rounded-full bg-[#373B53] text-[#DFE3FA] hover:bg-[#0C0E16] dark:bg-[#373B53] dark:text-[#DFE3FA] dark:hover:bg-[#1E2139]'
                >
                  Save as Draft
                </Button>
                <Button
                  type='submit'
                  className='rounded-full bg-[#7C5DFA] text-white hover:bg-[#9277FF]'
                >
                  Save & Send
                </Button>
              </div>
            </>
          )}
        </div>
      </form>
    </div>
  )
}
