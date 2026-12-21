'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

/** POSTs to /api/buy/checkout, then sends the browser to Stripe's hosted page. */
export function BuyCheckoutButton({ label }: { label: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const start = async () => {
    if (loading) return;
    setLoading(true);
    setError(false);
    try {
      const res = await fetch('/api/buy/checkout', { method: 'POST' });
      const data = (await res.json()) as { url?: string };
      if (res.ok && data.url) {
        window.location.href = data.url;
        return; // leaving the page; keep the spinner
      }
      throw new Error('no url');
    } catch {
      setLoading(false);
      setError(true);
    }
  };

  return (
    <div>
      <Button variant="accent" size="lg" className="w-full justify-center" onClick={start} disabled={loading}>
        <span>{loading ? 'Opening secure checkout…' : label}</span>
        {!loading && <ArrowRight className="h-4 w-4" />}
      </Button>
      {error && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          Could not open checkout. Please try again in a moment.
        </p>
      )}
    </div>
  );
}
