'use client';

import { notify } from '@/lib/utils/toast';
import { Button } from '@/components/ui/button';

export default function ToastTest() {
  const fakeRequest = () =>
    new Promise((resolve, reject) => {
      setTimeout(() => {
        if (Math.random() > 0.5) {
          resolve('ok');
        } else {
          reject('fail');
        }
      }, 2000);
    });

  return (
    <div className="flex flex-wrap gap-3 p-6">
      <Button
        variant="primary"
        onClick={() => notify.success('Payment successful')}
      >
        Success Toast
      </Button>

      <Button
        variant="secondary"
        colorScheme="accent"
        onClick={() => notify.error('Something went wrong')}
      >
        Error Toast
      </Button>

      <Button
        variant="outline"
        onClick={() => notify.warning('Session expiring soon')}
      >
        Warning Toast
      </Button>

      <Button
        variant="primary"
        onClick={() => notify.loading('Processing payment...')}
      >
        Loading Toast
      </Button>

      <Button
        variant="primary"
        onClick={() =>
          notify.promise(fakeRequest(), {
            loading: 'Processing...',
            success: 'Operation successful',
            error: 'Operation failed',
          })
        }
      >
        Promise Toast (Random)
      </Button>
    </div>
  );
}
