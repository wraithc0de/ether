import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * Description placeholder.
 * 
 * @tagname eu-loader
 */
export class EtherLoader extends LitElement {
    static properties = {
        
    };

    static styles = [base, styles];

    constructor() {
        super();
    }

    render() {
        return html`
            <svg viewBox="25 25 50 50">
                <circle class="path" cx="50" cy="50" r="20" fill="none" stroke-width="8" stroke-miterlimit="10"/>
            </svg>
        `;
    }
}