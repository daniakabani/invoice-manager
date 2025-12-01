import z from 'zod'

export const invoiceSchema = z.object({
  senderAddress: z.object({
    street: z.string().min(1, 'Required'),
    city: z.string().min(1, 'Required'),
    postCode: z.string().min(1, 'Required'),
    country: z.string().min(1, 'Required'),
  }),
  clientName: z.string().min(1, 'Required'),
  clientEmail: z.string().email('Invalid email').min(1, 'Required'),
  clientAddress: z.object({
    street: z.string().min(1, 'Required'),
    city: z.string().min(1, 'Required'),
    postCode: z.string().min(1, 'Required'),
    country: z.string().min(1, 'Required'),
  }),
  createdAt: z.string().min(1, 'Required'),
  paymentTerms: z.string().min(1, 'Required'),
  description: z.string().min(1, 'Required'),
  items: z
    .array(
      z.object({
        name: z.string().min(1, 'Required'),
        quantity: z.number().min(1, 'Required'),
        price: z.number().min(0, 'Required'),
        total: z.number(),
      })
    )
    .min(1, 'An item is required'),
})
