import Link from 'next/link';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { VariantProps } from 'class-variance-authority';
import { buttonVariants } from '@/components/ui/button';

type BuyMapButtonProps = {
  label?: string;
  className?: string;
} & Pick<VariantProps<typeof buttonVariants>, 'variant' | 'size'>;

/**
 * Leads to /buy, the product page that shows the price, format and delivery before
 * the buyer continues to Stripe Checkout (see BuyCheckoutButton).
 */
export function BuyMapButton({
  label = 'Buy map',
  className,
  variant = 'accent',
  size = 'sm',
}: BuyMapButtonProps) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <Link href="/buy">
        <Download className="w-4 h-4" />
        <span>{label}</span>
      </Link>
    </Button>
  );
}
