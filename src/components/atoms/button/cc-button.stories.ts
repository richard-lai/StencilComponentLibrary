import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

type CcButtonArgs = {
  variant: 'primary' | 'secondary' | 'ghost';
  size: 'sm' | 'md' | 'lg';
  disabled: boolean;
  loading: boolean;
  type: 'button' | 'submit' | 'reset';
  label: string;
};

const meta: Meta<CcButtonArgs> = {
  title: 'Atoms/Button',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'ghost'],
      description: 'The visual style variant of the button.',
      table: { defaultValue: { summary: 'primary' } },
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'The size of the button.',
      table: { defaultValue: { summary: 'md' } },
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the button is disabled.',
      table: { defaultValue: { summary: 'false' } },
    },
    loading: {
      control: 'boolean',
      description: 'Whether the button shows a loading spinner.',
      table: { defaultValue: { summary: 'false' } },
    },
    type: {
      control: { type: 'select' },
      options: ['button', 'submit', 'reset'],
      description: 'The native button type attribute.',
      table: { defaultValue: { summary: 'button' } },
    },
    label: {
      control: 'text',
      description: 'Button label text (slot content).',
    },
  },
  args: {
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: false,
    type: 'button',
    label: 'Button',
  },
  render: (args) => html`
    <cc-button
      variant=${args.variant}
      size=${args.size}
      ?disabled=${args.disabled}
      ?loading=${args.loading}
      type=${args.type}
    >
      ${args.label}
    </cc-button>
  `,
};

export default meta;
type Story = StoryObj<CcButtonArgs>;

export const Primary: Story = {
  args: {
    variant: 'primary',
    label: 'Primary Button',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    label: 'Secondary Button',
  },
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    label: 'Ghost Button',
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
    label: 'Small Button',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    label: 'Large Button',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    label: 'Disabled Button',
  },
};

export const Loading: Story = {
  args: {
    loading: true,
    label: 'Loading Button',
  },
};

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem; align-items: center;">
      <cc-button variant="primary">Primary</cc-button>
      <cc-button variant="secondary">Secondary</cc-button>
      <cc-button variant="ghost">Ghost</cc-button>
    </div>
  `,
};

export const AllSizes: Story = {
  render: () => html`
    <div style="display: flex; gap: 1rem; align-items: center;">
      <cc-button size="sm">Small</cc-button>
      <cc-button size="md">Medium</cc-button>
      <cc-button size="lg">Large</cc-button>
    </div>
  `,
};
