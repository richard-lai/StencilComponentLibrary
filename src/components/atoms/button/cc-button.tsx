import { Component, Prop, Event, EventEmitter, h } from '@stencil/core';

@Component({
  tag: 'cc-button',
  styleUrl: 'cc-button.css',
  shadow: true,
})
export class CcButton {
  /**
   * The visual style variant of the button.
   */
  @Prop({ reflect: true }) variant: 'primary' | 'secondary' | 'ghost' = 'primary';

  /**
   * The size of the button.
   */
  @Prop({ reflect: true }) size: 'sm' | 'md' | 'lg' = 'md';

  /**
   * If `true`, the button is disabled and cannot be interacted with.
   */
  @Prop({ reflect: true }) disabled: boolean = false;

  /**
   * The type attribute of the native button element.
   */
  @Prop() type: 'button' | 'submit' | 'reset' = 'button';

  /**
   * If `true`, the button displays a loading spinner and is non-interactive.
   */
  @Prop({ reflect: true }) loading: boolean = false;

  /**
   * Emitted when the button is clicked (and not disabled or loading).
   */
  @Event() buttonClick: EventEmitter<void>;

  private handleClick = (e: MouseEvent) => {
    if (this.disabled || this.loading) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    this.buttonClick.emit();
  };

  render() {
    return (
      <button
        type={this.type}
        class={{
          'cc-button': true,
          [`cc-button--${this.variant}`]: true,
          [`cc-button--${this.size}`]: true,
          'cc-button--loading': this.loading,
        }}
        disabled={this.disabled || this.loading}
        onClick={this.handleClick}
        aria-busy={this.loading ? 'true' : null}
        aria-disabled={this.disabled ? 'true' : null}
      >
        {this.loading && <span class="cc-button__spinner" aria-hidden="true"></span>}
        <span class={{ 'cc-button__content': true, 'cc-button__content--hidden': this.loading }}>
          <slot></slot>
        </span>
      </button>
    );
  }
}
