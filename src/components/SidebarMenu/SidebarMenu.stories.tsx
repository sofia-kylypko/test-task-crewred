import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { useState } from 'react';
import { SidebarMenu } from './SidebarMenu';
import type { SidebarMenuItem } from './SidebarMenu';

const meta = {
  title: 'Navigation/SidebarMenu',
  component: SidebarMenu,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    isOpen: { control: 'boolean' },
    title: { control: 'text' },
  },
  args: {
    onClose: fn(),
  },
} satisfies Meta<typeof SidebarMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

const flatItems: SidebarMenuItem[] = [
  { id: '1', label: 'Dashboard' },
  { id: '2', label: 'Profile' },
  { id: '3', label: 'Settings' },
];

const nestedItems: SidebarMenuItem[] = [
  { id: '1', label: 'Dashboard' },
  {
    id: '2',
    label: 'Products',
    children: [
      { id: '2-1', label: 'All Products' },
      { id: '2-2', label: 'Categories' },
      { id: '2-3', label: 'Inventory' },
    ],
  },
  {
    id: '3',
    label: 'Settings',
    children: [
      { id: '3-1', label: 'General' },
      {
        id: '3-2',
        label: 'Security',
        children: [
          { id: '3-2-1', label: 'Password' },
          { id: '3-2-2', label: 'Two-Factor Auth' },
        ],
      },
      { id: '3-3', label: 'Notifications' },
    ],
  },
  { id: '4', label: 'Help' },
];

export const Closed: Story = {
  args: {
    isOpen: false,
    items: flatItems,
    title: 'Menu',
  },
  decorators: [
    (Story) => (
      <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
        <Story />
      </div>
    ),
  ],
};

export const OpenFlatMenu: Story = {
  args: {
    isOpen: true,
    items: flatItems,
    title: 'Menu',
  },
  decorators: [
    (Story) => (
      <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
        <Story />
      </div>
    ),
  ],
};

export const OpenNestedMenu: Story = {
  args: {
    isOpen: true,
    items: nestedItems,
    title: 'Navigation',
  },
  decorators: [
    (Story) => (
      <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
        <Story />
      </div>
    ),
  ],
};

export const Interactive: Story = {
  render: function InteractiveStory() {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          style={{
            position: 'absolute',
            top: 24,
            left: 24,
            padding: '12px 24px',
            fontSize: 14,
            fontWeight: 500,
            cursor: 'pointer',
            backgroundColor: '#6366f1',
            color: 'white',
            border: 'none',
            borderRadius: 8,
          }}
        >
          Open Menu
        </button>
        <SidebarMenu
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          items={nestedItems}
          title="Navigation"
        />
      </div>
    );
  },
};
