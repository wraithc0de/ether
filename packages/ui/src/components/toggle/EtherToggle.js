import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * An element used to display an icon from Ether Icons.
 * 
 * @tagname eu-toggle
 * 
 */
export class EtherToggle extends LitElement {
    static properties = {
        
    };

    static styles = [base, styles];

    constructor() {
        super();
    }

    render() {
        return html`
            <input type="checkbox"/>
        `;
    }
}