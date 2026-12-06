import { css } from 'lit';

export const styles = css`
    :host {
        border: var(--_border);
        border-left: var(--eu-space-2) solid var(--_border-color);
        border-radius: var(--_radius);
        width: var(--_width);

        --_border: var(--eu-callout-border, var(--_border-thickness) solid var(--_border-color));
        --_border-thickness: var(--eu-callout-border-thickness, 1px);
        --_border-color: var(--eu-callout-border-color, var(--eu-accent));
        --_radius: var(--eu-callout-radius, var(--eu-radius-sm));
        --_padding: var(--eu-callout-padding, var(--eu-space-3));
        --_width: var(--eu-callout-width, 100%);
    }

    header, main {
        padding: var(--_padding);
    }
`;