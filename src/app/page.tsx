import { InvoicesList } from '@/components/pages'

export const metadata = {
  title: {
    default: 'Upstack Data Invoices',
    template: '%s | upstack data',
  },
  icons: {
    icon: '/assets/favicon-32x32.png',
  },
  description: 'Manage your data invoices',
}

export default function InvoicePage() {
  return <InvoicesList />
}
