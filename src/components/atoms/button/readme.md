# cc-button



<!-- Auto Generated Below -->


## Properties

| Property   | Attribute  | Description                                                              | Type                                  | Default     |
| ---------- | ---------- | ------------------------------------------------------------------------ | ------------------------------------- | ----------- |
| `disabled` | `disabled` | If `true`, the button is disabled and cannot be interacted with.         | `boolean`                             | `false`     |
| `loading`  | `loading`  | If `true`, the button displays a loading spinner and is non-interactive. | `boolean`                             | `false`     |
| `size`     | `size`     | The size of the button.                                                  | `"lg" \| "md" \| "sm"`                | `'md'`      |
| `type`     | `type`     | The type attribute of the native button element.                         | `"button" \| "reset" \| "submit"`     | `'button'`  |
| `variant`  | `variant`  | The visual style variant of the button.                                  | `"ghost" \| "primary" \| "secondary"` | `'primary'` |


## Events

| Event         | Description                                                       | Type                |
| ------------- | ----------------------------------------------------------------- | ------------------- |
| `buttonClick` | Emitted when the button is clicked (and not disabled or loading). | `CustomEvent<void>` |


## CSS Custom Properties

| Name                     | Description                          |
| ------------------------ | ------------------------------------ |
| `--button-bg`            | Override the button background color |
| `--button-border-radius` | Override the button border radius    |
| `--button-color`         | Override the button text color       |
| `--button-padding`       | Override the button padding          |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
