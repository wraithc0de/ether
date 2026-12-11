import { css } from 'lit';

export const base = css`
    :host {
        box-sizing: border-box;
        color: var(--eu-text, inherit);
        -webkit-font-smoothing: antialiased;
    }

    *, *::before, *::after {
        box-sizing: border-box;
    }

    :host([hidden]) {display: none !important;}

    :host([disabled]) {
        opacity: var(--eu-disabled-opacity, 0.5);
        pointer-events: none;
        cursor: not-allowed;
    }

    :focus-visible {
        outline: 1px solid var(--eu-focus-ring);
        outline-offset: 3px;
    }

    :focus:not(:focus-visible) {
        outline: none;
    }
`;