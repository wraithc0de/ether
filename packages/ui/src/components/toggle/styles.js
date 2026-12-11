import { css } from 'lit';

export const styles = css`
    :host {
        display: inline-box;
        position: relative;
        padding: 0;
        height: calc(1em + (var(--_padding) * 2) + (var(--_border-thickness) * 2));
        width: calc(2em + (var(--_padding) * 2) + (var(--_border-thickness) * 2));
        flex-shrink: 0;
        border-radius: var(--eu-radius-full);

        --_border-color: var(--eu-toggle-border-color, var(--eu-separation));
        --_border-thickness: var(--eu-toggle-border-thickness, 1px);
        --_padding: var(--eu-toggle-padding, var(--eu-space-1));
        --_handle: var(--eu-to);

        &:host(:hover) {
            --_border-color: var(--eu-secondary);
        }
    }

    input[type="checkbox"] {
        height: 100%;
        width: 100%;
        margin: 0;
        font-size: inherit;
        appearance: none;
        cursor: pointer;

        --_border: var(--eu-toggle-border, var(--_border-thickness) solid var(--_border-color));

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
            background: var(--_border-color);
            position: absolute;
            border-radius: var(--eu-radius-full);
            margin: calc(var(--_padding) + var(--_border-thickness));
            transition: all var(--eu-transition) ease;
        }

        &:checked {
            --_border-color: var(--eu-accent);

            &:before {
                background: color-mix(in oklch, var(--eu-secondary) 40%, transparent);
            }

            &::after {
                transform: translateX(100%);
            }
        }
    }
`;