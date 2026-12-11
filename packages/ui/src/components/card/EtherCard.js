import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * A container element used to separate content from the main document layer.
 * 
 * @tagname eu-card
 * @slot - Card content.
 */
export class EtherCard extends LitElement {
    static properties = {
        label: { type: String, reflect: true }
    };

    static styles = [base, styles];

    constructor() {
        super();
        this.label = "";
    }

    render() {
        return html`
            <section>
                <header ?hidden=${this.label == false}>
                    <span>${this.label}</span>
                </header>
                <main>
                    <slot></slot>
                </main>
            </section>
        `;
    }
}