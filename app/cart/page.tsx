import type { Metadata } from 'next';
import CartView from '@/components/CartView';

export const metadata: Metadata = {
  title: 'Корзина',
  description: 'Ваша корзина ÉCRU.',
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <div className="pt-[var(--header-h)]">
      <CartView />
    </div>
  );
}
