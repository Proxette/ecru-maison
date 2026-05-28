import type { Metadata } from 'next';
import CheckoutView from '@/components/CheckoutView';

export const metadata: Metadata = {
  title: 'Оформление заказа',
  description: 'Оформление заказа ÉCRU.',
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <div className="pt-[var(--header-h)]">
      <CheckoutView />
    </div>
  );
}
