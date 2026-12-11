import { css } from 'lit';

export const styles = css`
    :host {
        width: var(--_width);

        --_border: var(--eu-card-border, var(--eu-separation));
        --_padding: var(--eu-card-padding, var(--eu-space-2) var(--eu-space-3));
        --_radius: var(--eu-card-radius, var(--eu-radius-sm));
        --_width: var(--eu-card-width, 100%);
    }

    section {
        border: 1px solid var(--_border);
        border-radius: var(--_radius);
        width: 100%;

        header {
            padding: var(--_padding);
            border-bottom: 1px solid var(--_border);
            color: var(--eu-text-muted);
            text-transform: uppercase;
            font-size: 0.8em;
        }

        main {
            padding: var(--_padding);
        }
    }
`;