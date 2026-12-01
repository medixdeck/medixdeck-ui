import type { Meta, StoryObj } from '@storybook/react';
import { BrowserNotificationBanner } from './BrowserNotificationBanner';

const meta = {
  title: 'Feedback/BrowserNotificationBanner',
  component: BrowserNotificationBanner,
  args: {
    description: 'Get appointment updates, new messages and incoming call alerts.',
    onAction: () => {},
    onDismiss: () => {},
  },
} satisfies Meta<typeof BrowserNotificationBanner>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Enabling: Story = { args: { busy: true } };
export const Retry: Story = {
  args: { error: 'Could not turn on browser notifications. Try again.' },
};
