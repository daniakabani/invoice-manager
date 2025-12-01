export type Address = {
  street: string
  city: string
  postCode: string
  country: string
}

export type InvoiceItem = {
  name: string
  quantity: number
  price: number
  total: number // quantity * price
}

export type InvoiceStatus = 'draft' | 'pending' | 'paid'

export type Invoice = {
  id: string // 2 letters + 4 digits
  createdAt: string // YYYY-MM-DD
  paymentDue: string // YYYY-MM-DD (createdAt + terms)
  description: string
  paymentTerms: number // days
  clientName: string
  clientEmail: string
  status: InvoiceStatus
  senderAddress: Address
  clientAddress: Address
  items: InvoiceItem[]
  total: number // sum of items.total
}

export type EditableInvoice = Omit<Invoice, 'id' | 'paymentDue' | 'total' | 'status'> & {
  id?: string
  status?: InvoiceStatus
}
