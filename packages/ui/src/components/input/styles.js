import { css } from 'lit';

export const styles = css`
    :host {


        --_border: var(--eu-input-border, var(--_border-thickness) var(--_border-style) var(--_border-color));
        --_border-thickness: var(--eu-input-border-thickness, 1px);
        --_border-style: var(--eu-input-border-style, solid);
        --_border-color: var(--eu-input-border-color, var(--eu-separation));
        --_focus: var(--eu-input-focus, var(--eu-accent));
        --_radius: var(--eu-input-radius, var(--eu-radius-sm));
    }

    .wrapper {
        border: var(--_border);
        border-radius: var(--_radius);

        input {
            background: none;
            border: none;
            outline: none;
        }

        &:has(input:focus) {
            outline: none;
            border-color: var(--_focus) !important;
        }

        &:is(:host([subtle]) *) {
            background: transparent;
            border-color: transparent;
        }
    }
`;