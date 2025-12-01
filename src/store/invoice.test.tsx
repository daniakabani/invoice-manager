import { act } from '@testing-library/react'
import { useInvoiceStore } from './invoices'
import type { Invoice } from '@/types'

const mockInvoice: Invoice = {
  id: 'RT3080',
  createdAt: '2021-08-18',
  paymentDue: '2021-08-19',
  description: 'Re-branding',
  paymentTerms: 1,
  clientName: 'Jensen Huang',
  clientEmail: 'jensenh@mail.com',
  status: 'pending',
  senderAddress: {
    street: '19 Union Terrace',
    city: 'London',
    postCode: 'E1 3EZ',
    country: 'United Kingdom',
  },
  clientAddress: {
    street: '106 Kendell Street',
    city: 'Sharrington',
    postCode: 'NR24 5WQ',
    country: 'United Kingdom',
  },
  items: [
    {
      name: 'Brand Guidelines',
      quantity: 1,
      price: 1800.9,
      total: 1800.9,
    },
  ],
  total: 1800.9,
}

describe('Invoice Store', () => {
  // Reset store before each test
  beforeEach(() => {
    act(() => {
      useInvoiceStore.setState({ invoices: [] })
    })
  })

  it('should add a new invoice', () => {
    const { addInvoice } = useInvoiceStore.getState()

    act(() => {
      addInvoice(mockInvoice)
    })

    const { invoices } = useInvoiceStore.getState()
    expect(invoices).toHaveLength(1)
    expect(invoices[0]).toEqual(mockInvoice)
  })

  it('should delete an invoice', () => {
    const { addInvoice, deleteInvoice } = useInvoiceStore.getState()

    act(() => {
      addInvoice(mockInvoice)
      deleteInvoice(mockInvoice.id)
    })

    const { invoices } = useInvoiceStore.getState()
    expect(invoices).toHaveLength(0)
  })

  it('should mark an invoice as paid', () => {
    const { addInvoice, markAsPaid } = useInvoiceStore.getState()

    act(() => {
      addInvoice(mockInvoice)
      markAsPaid(mockInvoice.id)
    })

    const { invoices } = useInvoiceStore.getState()
    expect(invoices[0].status).toBe('paid')
  })

  it('should edit an existing invoice', () => {
    const { addInvoice, editInvoice } = useInvoiceStore.getState()
    const updatedInvoice = { ...mockInvoice, clientName: 'Lisa Su' }

    act(() => {
      addInvoice(mockInvoice)
      editInvoice(updatedInvoice)
    })

    const { invoices } = useInvoiceStore.getState()
    expect(invoices[0].clientName).toBe('Lisa Su')
  })
})
