import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * Description placeholder.
 * 
 * @tagname eu-loader
 * @slot icon - Slot to display an icon in the header.
 * @slot - Default slot for main callout content.
 */
export class EtherCallout extends LitElement {
    static properties = {
        /**
         * The type of callout.
         * @type {'success' | 'warning' | 'danger' | 'note' | 'tip'}
         */
        type: { type: String, reflect: true},
        /**
         * The text content in the header of the callout.
         * @type { string }
         */
        title: { type: String, reflect: true },
        /**
         * The color of the callout.
         * @type { string }
         */
        color: { type: String, reflect: true }
    };

    static styles = [base, styles];

    constructor() {
        super();
        this.type = 'note';
        this.title = 'Note';
        this.color = 'var(--eu-accent)';
    }

    render() {
        return html`
            <header>
                <slot name="icon"></slot>
                <b class="title">${this.title}</b>
            </header>
            <main>
                <slot></slot>
            </main>
        `;
    }
}