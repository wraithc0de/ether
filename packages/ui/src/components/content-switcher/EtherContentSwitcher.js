import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * An easy way to display multiple versions of something in a small space.
 * 
 * @tagname eu-content-switcher
 * @slot pages - The switchable content panels (each should have a data-label)
 * 
 * @cssprop [--eu-cosw-width=100%] - The overall width of the host component.
 * @cssprop [--eu-cosw-active-color=var(--eu-accent)] - The indicator color for the currently selected tab.
 * @cssprop [--eu-cosw-tab-hover=color-mix(in oklch, transparent 85%, var(--eu-hover-dir))] - The background or hover state color for tabs.
 * @cssprop [--eu-cosw-border=var(--eu-separation)] - The border color for the main container and tablist divider.
 * @cssprop [--eu-cosw-tab-padding=var(--eu-space-3) var(--eu-space-4)] - The internal padding for individual tabs.
 * @cssprop [--eu-cosw-page-padding=var(--eu-space-3) var(--eu-space-4)] - The padding inside the main content pages container.
 */
export class EtherContentSwitcher extends LitElement {
    static properties = {
        activeIndex: { type: Number, attribute: 'active-index', reflect: true},
        label: { type: String },
        _pages: { state: true }
    }

    static styles = [base, styles];

    constructor() {
        super();
        this.activeIndex = 0;
        this.label = "Content switcher";
        this._pages = [];
    }

    _handleSlotChange(e) {
        const slot = e.target;
        this._pages = slot.assignedElements({ flatten: true });
        this._updateVisibility();
    }

    _selectPage(i) {
        this.activeIndex = i;
        this._updateVisibility();
        this.dispatchEvent(new CustomEvent('eu-change', {
            detail: { index: this.activeIndex },
            bubbles: true,
            composed: true
        }));
    }

    _updateVisibility() {
        this._pages.forEach((page, index) => {
            const isSelected = index === this.activeIndex;
            page.hidden = !isSelected;
            page.setAttribute("role", "tabpanel");
        });
        this._tabs.forEach(tab => {
            tab.classList.toggle('active', tab.ariaSelected == true);
        });
    }

    get _tabs() {
        return this.renderRoot.querySelectorAll("[role='tab']");
    }

    _handleKeyDown(e) {
        if (!this._tabs.length) return;

        
    }

    render() {
        return html`
            <section aria-label="${this.label}">
                <div role="tablist" part="tablist">
                    ${
                        this._pages.map((page, index) => {
                            const isSelected = index === this.activeIndex;
                            const tabLabel = page.getAttribute('data-label') || `Option ${index + 1}`;

                            return html`
                                <eu-button @keydown=${this._handleKeyDown} type="subtle" role="tab" part="tab" aria-selected=${isSelected} @click=${() => this._selectPage(index)}>${tabLabel}</eu-button>
                            `;
                        })
                    }
                </div>
                <div class="pages-container">
                    <slot name="pages" @slotchange="${this._handleSlotChange}"></slot>
                </div>
            </section>
        `;
    }
}