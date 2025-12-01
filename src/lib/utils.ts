import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateId() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numbers = "0123456789";
  const getChar = (set: string) => set[Math.floor(Math.random() * set.length)];
  return `${getChar(letters)}${getChar(letters)}${getChar(numbers)}${getChar(numbers)}${getChar(numbers)}${getChar(numbers)}`;
}

export function calculatePaymentDue(createdAt: string, terms: number) {
  const date = new Date(createdAt);
  date.setDate(date.getDate() + Number(terms));
  return date.toISOString().split("T")[0];
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(amount);
}

export function formatDate(dateString: string) {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
