import type { InvoiceStatus } from "@/types";

export const getBadgeVariant = (status: InvoiceStatus) => {
  switch (status) {
    case 'draft':
      return 'outline';
    case 'pending':
      return 'destructive';
    case 'paid':
      return 'default';
    default:
      return 'default';
  }
}
