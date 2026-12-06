import { css } from 'lit';

export const styles = css`
    :host {
        width: var(--_width);

        --_color: var(--eu-accent);
        --_border: var(--eu-callout-border, var(--_border-thickness) solid var(--_border-color));
        --_border-thickness: var(--eu-callout-border-thickness, 1px);
        --_border-color: var(--eu-callout-border-color, var(--_color));
        --_radius: var(--eu-callout-radius, var(--eu-radius-sm));
        --_padding: var(--eu-callout-padding, var(--eu-space-3));
        --_width: var(--eu-callout-width, 100%);
    }

    .wrapper {
        width: 100%;
        border: var(--_border);
        border-left: var(--eu-space-2) solid var(--_border-color);
        border-radius: var(--_radius);
    }

    header, main {
        padding: var(--_padding);
    }

    header {
        display: flex;
        align-items: center;
        gap: var(--eu-space-2);
    }

    :host([type="note"]) {
        --_color: var(--eu-accent);
    }

    :host([type="tip"]) {
        --_color: var(--eu-tip);
    }

    :host([type="success"]) {
        --_color: var(--eu-success);
    }

    :host([type="warning"]) {
        --_color: var(--eu-warning);
    }

    :host([type="danger"]) {
        --_color: var(--eu-danger);
    }
`;