import { LitElement, html, css, choose } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * A floating date picker anchored to an input.
 * 
 * @tagname eu-date-picker
 * @slot - Label on the picker.
 */
export class EtherDatePicker extends LitElement {
    static properties = {
        label: { type: String, reflect: true },
        inputType: { type: String }
    };

    static styles = [base, styles];

    constructor() {
        super();
        this.label = '';
        this.inputType = 'button';
    }

    render() {
        let input;
        switch (this.inputType) {
            case 'button':
                content = html`<eu-button type="secondary">${this.label}</eu-button>`;
                break;
            case 'input':
                content = html`<span>fih</span>`;
                break;
            default:
                content = html`<span>idle</span>`;
        }

        return html`
            <div>
                ${input}
            </div>
        `;
    }
}