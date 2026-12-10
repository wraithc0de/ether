import { css } from 'lit';

export const styles = css`
    :host {
        width: var(--_width);

        --_width: var(--eu-cosw-width, 100%);
        --_active-color: var(--eu-cosw-active-color, var(--eu-accent));
        --_tab-hover: var(--eu-cosw-tab-hover, color-mix(in oklch, transparent 85%, var(--eu-hover-dir)));
        --_borders: var(--eu-cosw-border, var(--eu-separation));
        --_tab-padding: var(--eu-cosw-tab-padding, var(--eu-space-3) var(--eu-space-4));
        --_pages-padding: var(--eu-cosw-page-padding, var(--eu-space-3) var(--eu-space-4));
    }

    section {
        border: 1px solid var(--_borders);
        border-radius: var(--eu-radius-sm);

        [role="tablist"] {
            width: 100%;
            display: flex;
            border-bottom: 1px solid var(--_borders);

            [role="tab"] {
                border-bottom: 1px solid transparent;
                --eu-btn-margin: 0;
                position: relative;
            
                &[aria-selected="true"]::after {
                    content: "";
                    display: block;
                    width: 100%;
                    height: 1px;
                    position: absolute;
                    top: 100%;
                    left: 0;
                    background: var(--_active-color);
                }
            }
        }

        .pages-container {
            padding: var(--_pages-padding);
        }
    }

    
`;