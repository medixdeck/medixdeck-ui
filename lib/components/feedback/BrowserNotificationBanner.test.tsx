import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { BrowserNotificationBanner } from './BrowserNotificationBanner';
import { MedixProvider } from '../provider/MedixProvider';

afterEach(cleanup);
it('exposes accessible opt-in and dismiss actions without asking on mount', () => {
  const onAction = vi.fn();
  const onDismiss = vi.fn();
  const props = { description: 'Get appointment updates', onAction, onDismiss };
  const { rerender } = render(
    <MedixProvider>
      <BrowserNotificationBanner {...props} />
    </MedixProvider>,
  );
  expect(onAction).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: 'Turn on notifications' }));
  fireEvent.click(screen.getByRole('button', { name: 'Dismiss notification prompt' }));
  expect(onAction).toHaveBeenCalledTimes(1);
  expect(onDismiss).toHaveBeenCalledTimes(1);
  rerender(
    <MedixProvider>
      <BrowserNotificationBanner {...props} busy />
    </MedixProvider>,
  );
  expect((screen.getByRole('button', { name: 'Turning on…' }) as HTMLButtonElement).disabled).toBe(
    true,
  );
});
