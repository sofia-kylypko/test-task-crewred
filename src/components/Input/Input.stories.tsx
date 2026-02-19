import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Input } from './Input';

const meta = {
  title: 'Input/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'password', 'number', 'email', 'search'],
    },
    clearable: { control: 'boolean' },
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
  args: {
    onClear: fn(),
    onChange: fn(),
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    type: 'text',
    placeholder: 'Enter text...',
  },
};

export const WithClearable: Story = {
  args: {
    type: 'text',
    placeholder: 'Type and clear me',
    clearable: true,
    defaultValue: 'Sample text',
  },
};

export const PasswordWithToggle: Story = {
  args: {
    type: 'password',
    placeholder: 'Enter password',
    defaultValue: 'secret123',
  },
};

export const PasswordClearable: Story = {
  args: {
    type: 'password',
    placeholder: 'Password with clear',
    clearable: true,
    defaultValue: 'password123',
  },
};

export const NumberInput: Story = {
  args: {
    type: 'number',
    placeholder: '0',
    min: 0,
    max: 100,
  },
};

export const Disabled: Story = {
  args: {
    type: 'text',
    placeholder: 'Disabled input',
    disabled: true,
    defaultValue: 'Cannot edit',
  },
};

export const Email: Story = {
  args: {
    type: 'email',
    placeholder: 'email@example.com',
    clearable: true,
  },
};
