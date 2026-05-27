import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * Format giá tiền theo chuẩn Thiên Nga Store.
 * Output: "2.680.000đ" (chấm phân cách hàng nghìn, "đ" không cách — per IMPLEMENTATION_GUIDE §4)
 */
export function formatVND(amount: number): string {
  return amount.toLocaleString('vi-VN') + 'đ';
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function timeAgo(date: Date): string {
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return 'vừa xong';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m trước`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h trước`;
  if (seconds < 2592000) return `${Math.floor(seconds / 86400)}d trước`;
  if (seconds < 31536000) return `${Math.floor(seconds / 2592000)}mo trước`;

  return `${Math.floor(seconds / 31536000)}y trước`;
}
