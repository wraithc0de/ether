import { css } from 'lit';

export const styles = css`
    :host {
        position: relative;
        background:green;
        padding: 0;
        height: calc(1em + (var(--_padding) * 2) + (var(--_border-thickness) * 2));
        width: calc(2em + (var(--_padding) * 2) + (var(--_border-thickness) * 2));

        --_border: var(--eu-toggle-border, var(--_border-thickness) solid var(--_border-color));
        --_border-color: var(--eu-toggle-border-color, var(--eu-separation));
        --_border-thickness: var(--eu-toggle-border-thickness, 1px);
        --_padding: var(--eu-toggle-padding, var(--eu-space-1));

        &:host(:hover) {
            --_border-color: var(--eu-accent);
        }
    }

    input[type="checkbox"] {
        height: 100%;
        width: 100%;

        &::before {
            content: "";
            display: block;
            height: 100%;
            width: 100%;
            border: var(--_border);
            border-radius: var(--eu-radius-full);
            transition: all var(--eu-transition) ease;
            position: absolute;
        }

        &::after {
            content: "";
            display: block;
            height: calc(100% - (var(--_padding) * 2) - (var(--_border-thickness) * 2));
            aspect-ratio: 1/1;
            background: red;
            position: absolute;
        }

        &:checked {
            --_border-color: red;
        }

        &:hover {
            --_border-color: blue;
        }
    }
`;