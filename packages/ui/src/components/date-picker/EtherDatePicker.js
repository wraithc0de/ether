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
                input = html`<eu-button type="secondary">${this.label}</eu-button>`;
                break;
            case 'input':
                input = html`<span>fih</span>`;
                break;
            default:
                input = html`<span>idle</span>`;
        }

        return html`
            <div class="input-wrapper">
                ${input}
            </div>
            <section>
                <header>
                    <eu-stepper type="set" items="Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec", default="Dec"></eu-stepper>
                    <eu-stepper type="num" range="-Infinity,Infinity" default="2026"></eu-stepper>
                </header>
                <main>
                    
                </main>
            </section>
        `;
    }
}