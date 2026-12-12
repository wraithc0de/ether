import { LitElement, html, css, choose } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * An element used to display several different types of text-based input.
 * 
 * @tagname eu-input
 */
export class EtherInput extends LitElement {
    static properties = {
        /**
         * The type of input (text, number, etc.)
         * @type { 'text' | 'password' | 'email' | 'number' | 'tel' | 'search' }
         */
        type: { type: String, reflect: true },
        /**
         * Get rid of the default state's border, background etc.
         * @type { boolean }
         */
        subtle: { type: Boolean, reflect: true }
    };

    static styles = [base, styles];

    constructor() {
        super();
        this.type = 'text';
    }

    render() {
        let inp;
        switch (this.type) {
            case 'text':
                inp = html`
                    <input type="text">
                `;
                break;
            default:
                inp = html`
                    <span>Invalid input type.</span>
                `;
                break;
        }
        
        return html`
            <div class="wrapper">
                ${inp}
                <slot></slot>
            </div>
        `;
    }
}