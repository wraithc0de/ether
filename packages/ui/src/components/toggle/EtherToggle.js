import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * An element used to display an icon from Ether Icons.
 * 
 * @tagname eu-toggle
 * @cssprop [--eu-toggle-border=var(--eu-toggle-border-thickness) solid var(--eu-toggle-border-color)] - Shorthand border styling for the toggle track.
 * @cssprop [--eu-toggle-border-color=var(--eu-separation)] - Border and handle color of the toggle.
 * @cssprop [--eu-toggle-border-thickness=1px] - Border width of the toggle track.
 * @cssprop [--eu-toggle-padding=var(--eu-space-1)] - Internal spacing between the track border and the toggle handle.
 */
export class EtherToggle extends LitElement {
    static properties = {
        /**
         * Whether the toggle is checked.
         * @type { boolean }
         */
        checked: { type: Boolean, reflect: true }
    };

    static styles = [base, styles];

    constructor() {
        super();
        this.checked = false;
    }

    _handleChange(e) {
        this.checked = e.target.checked;
    }

    render() {
        return html`
            <input type="checkbox" .checked=${this.checked} @change=${this._handleChange}/>
        `;
    }
}