import type { Invoice, InvoiceItem } from 'src/types'

export function generateInvoiceId(existing?: Set<string>): string {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  let id = ''
  do {
    const two = Array.from(
      { length: 2 },
      () => letters[Math.floor(Math.random() * letters.length)]
    ).join('')
    const four = Math.floor(Math.random() * 10_000)
      .toString()
      .padStart(4, '0')
    id = `${two}${four}`
  } while (existing && existing.has(id))
  return id
}

export function addDays(dateIso: string, days: number): string {
  const d = new Date(dateIso + 'T00:00:00')
  d.setDate(d.getDate() + days)
  return d.toISOString().slice(0, 10)
}

export function calcItemTotal(quantity: number, price: number): number {
  return round2(quantity * price)
}

export function calcTotals(items: InvoiceItem[]): number {
  return round2(items.reduce((sum, i) => sum + (i.total ?? calcItemTotal(i.quantity, i.price)), 0))
}

export function round2(n: number): number {
  return Math.round(n * 100) / 100
}

export function formatMoney(n: number): string {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(n)
}

export function recomputeInvoiceDerived(invoice: Invoice): Invoice {
  const total = calcTotals(invoice.items)
  const paymentDue = addDays(invoice.createdAt, invoice.paymentTerms)
  return { ...invoice, total, paymentDue }
}
