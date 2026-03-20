import { render, h, describe, it, expect } from '@stencil/vitest';

describe('cc-button', () => {
  it('renders with default props', async () => {
    const { root } = await render(<cc-button>Click me</cc-button>);
    const button = root.shadowRoot.querySelector('button');
    expect(button).not.toBeNull();
    expect(button.classList.contains('cc-button--primary')).toBe(true);
    expect(button.classList.contains('cc-button--md')).toBe(true);
    expect(button.getAttribute('type')).toBe('button');
    expect(button.disabled).toBe(false);
  });

  it('renders slot content', async () => {
    const { root } = await render(<cc-button>Hello</cc-button>);
    expect(root.textContent).toContain('Hello');
  });

  it('renders with secondary variant', async () => {
    const { root } = await render(<cc-button variant="secondary">Secondary</cc-button>);
    const button = root.shadowRoot.querySelector('button');
    expect(button.classList.contains('cc-button--secondary')).toBe(true);
  });

  it('renders with ghost variant', async () => {
    const { root } = await render(<cc-button variant="ghost">Ghost</cc-button>);
    const button = root.shadowRoot.querySelector('button');
    expect(button.classList.contains('cc-button--ghost')).toBe(true);
  });

  it('renders with small size', async () => {
    const { root } = await render(<cc-button size="sm">Small</cc-button>);
    const button = root.shadowRoot.querySelector('button');
    expect(button.classList.contains('cc-button--sm')).toBe(true);
  });

  it('renders with large size', async () => {
    const { root } = await render(<cc-button size="lg">Large</cc-button>);
    const button = root.shadowRoot.querySelector('button');
    expect(button.classList.contains('cc-button--lg')).toBe(true);
  });

  it('renders disabled state', async () => {
    const { root } = await render(<cc-button disabled>Disabled</cc-button>);
    const button = root.shadowRoot.querySelector('button');
    expect(button.disabled).toBe(true);
    expect(button.getAttribute('aria-disabled')).toBe('true');
  });

  it('renders submit type', async () => {
    const { root } = await render(<cc-button type="submit">Submit</cc-button>);
    const button = root.shadowRoot.querySelector('button');
    expect(button.getAttribute('type')).toBe('submit');
  });

  it('renders loading state with spinner', async () => {
    const { root } = await render(<cc-button loading>Loading</cc-button>);
    const button = root.shadowRoot.querySelector('button');
    const spinner = button.querySelector('.cc-button__spinner');
    expect(spinner).not.toBeNull();
    expect(button.classList.contains('cc-button--loading')).toBe(true);
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(button.disabled).toBe(true);
  });

  it('hides content label when loading', async () => {
    const { root } = await render(<cc-button loading>Loading</cc-button>);
    const content = root.shadowRoot.querySelector('.cc-button__content');
    expect(content.classList.contains('cc-button__content--hidden')).toBe(true);
  });
});
