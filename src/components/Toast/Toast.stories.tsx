import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Toast } from './Toast';
import { ToastContainer } from './ToastContainer';

const meta = {
  title: 'Feedback/Toast',
  component: Toast,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['success', 'error', 'warning', 'info', 'default'],
    },
    duration: { control: 'number' },
    closeable: { control: 'boolean' },
    visible: { control: 'boolean' },
  },
  args: {
    onClose: fn(),
    onManualClose: fn(),
  },
  decorators: [
    (Story) => (
      <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
        <div
          style={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            display: 'flex',
            flexDirection: 'column-reverse',
            gap: 12,
          }}
        >
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: {
    message: 'Changes saved successfully!',
    type: 'success',
    closeable: true,
    duration: 5000,
  },
};

export const Error: Story = {
  args: {
    message: 'Something went wrong. Please try again.',
    type: 'error',
    closeable: true,
    duration: 5000,
  },
};

export const Warning: Story = {
  args: {
    message: 'Your session will expire in 5 minutes.',
    type: 'warning',
    closeable: true,
    duration: 5000,
  },
};

export const Info: Story = {
  args: {
    message: 'New update available. Check settings.',
    type: 'info',
    closeable: true,
    duration: 5000,
  },
};

export const Default: Story = {
  args: {
    message: 'This is a default toast notification.',
    type: 'default',
    closeable: true,
    duration: 5000,
  },
};

export const ShortDuration: Story = {
  args: {
    message: 'Disappears in 2 seconds',
    type: 'success',
    duration: 2000,
    closeable: true,
  },
};

export const LongDuration: Story = {
  args: {
    message: 'Stays for 10 seconds',
    type: 'info',
    duration: 10000,
    closeable: true,
  },
};

export const NoManualClose: Story = {
  args: {
    message: 'No close button - auto-dismiss only',
    type: 'info',
    duration: 5000,
    closeable: false,
  },
};

export const MultipleToasts: Story = {
  render: function MultipleToastsStory() {
    const toasts = [
      { id: '1', message: 'First notification', type: 'success' as const },
      { id: '2', message: 'Second notification', type: 'error' as const },
      { id: '3', message: 'Third notification', type: 'info' as const },
    ];
    return (
      <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
        <ToastContainer
          toasts={toasts}
          onClose={() => {}}
        />
      </div>
    );
  },
};
