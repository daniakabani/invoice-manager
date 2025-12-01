import { create } from 'zustand'
import type { Invoice } from '@/types'
import { INVOICES } from '@/constants'

interface InvoiceState {
  invoices: Invoice[]
  addInvoice: (invoice: Invoice) => void
  editInvoice: (updatedInvoice: Invoice) => void
  deleteInvoice: (id: string) => void
  markAsPaid: (id: string) => void
}

export const useInvoiceStore = create<InvoiceState>(set => ({
  invoices: INVOICES,
  addInvoice: invoice => set(state => ({ invoices: [invoice, ...state.invoices] })),
  editInvoice: updatedInvoice =>
    set(state => ({
      invoices: state.invoices.map(inv => (inv.id === updatedInvoice.id ? updatedInvoice : inv)),
    })),
  deleteInvoice: id =>
    set(state => ({
      invoices: state.invoices.filter(inv => inv.id !== id),
    })),
  markAsPaid: id =>
    set(state => ({
      invoices: state.invoices.map(inv => (inv.id === id ? { ...inv, status: 'paid' } : inv)),
    })),
}))
