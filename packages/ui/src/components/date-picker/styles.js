import { css } from 'lit';

export const styles = css`
    :host {
        display: flex;
        white-space: nowrap;
        position: relative;
        height: fit-content;
        width: fit-content;

        --_border: var(--eu-dapi-border, var(--eu-separation));
    }

    .input-wrapper {
        
    }

    section {
        position: absolute;
        top: 100%;
        left: 0;
        border: 1px solid var(--_border);
        padding: 20px;
    }
`;