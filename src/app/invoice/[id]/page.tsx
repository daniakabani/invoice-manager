'use client'

import InvoiceDetail from '@/components/pages/ViewInvoice.tsx'
import * as React from 'react'

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params)
  return <InvoiceDetail id={id} />
}
