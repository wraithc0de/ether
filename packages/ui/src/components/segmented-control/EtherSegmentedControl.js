import { LitElement, html, css } from 'lit';
import { base } from '../../styles/base.js';
import { styles } from './styles.js';

/**
 * A linear set of two or more mutually exclusive options with an active indicator.
 * 
 * @tagname eu-segmented-control
 * 
 * @cssprop [--eu-segctrl-bg=transparent] - Background color of the segmented control container.
 * @cssprop [--eu-segctrl-color=var(--eu-text)] - Text color of unselected options and background color of the active indicator.
 * @cssprop [--eu-segctrl-color-active=var(--eu-bg)] - Text color of the currently selected option.
 * @cssprop [--eu-segctrl-border=1px solid var(--eu-separation)] - Shorthand border for the container.
 * @cssprop [--eu-segctrl-border-thickness=1px] - Border width of the container.
 * @cssprop [--eu-segctrl-border-style=solid] - Border style of the container.
 * @cssprop [--eu-segctrl-border-color=var(--eu-separation)] - Border color of the container.
 * @cssprop [--eu-segctrl-radius=var(--eu-radius-md)] - Border radius for the container, options, and active indicator.
 * @cssprop [--eu-segctrl-padding-ext=var(--eu-space-2)] - Outer padding between the container border and the options.
 * @cssprop [--eu-segctrl-padding-int=var(--eu-space-2) var(--eu-space-3)] - Inner padding applied to each slotted button.
 * @cssprop [--eu-segctrl-gap=var(--eu-space-1)] - Spacing between individual options.
 * @slot - Buttons/options.
 * @fires {CustomEvent<{ value: string, index: number, button: HTMLButtonElement }>} eu-change - Fired when the selected option changes.
 */
export class EtherSegmentedControl extends LitElement {
    static properties = {
        /**
         * Appearance of the indicator.
         */
        type: { type: String, reflect: true },
        /**
         * The index or value of the default option.
         */
        default: { type: String },
        value: { type: String, reflect: true, noAccessor: true },
        /** @ignore */
        _selectedIndex: { state: true }
    };

    static styles = [base, styles];

    constructor() {
        super();
        this.type = 'monochrome';
        this.default = '0';
        this._value = undefined;
        this._selectedIndex = 0;
        this._initialized = false;

        this._resizeObserver = new ResizeObserver(() => {
            this._updateIndicator();
        });
    }

    get value() {
        return this._value;
    }

    set value(newVal) {
        const i = this._resolveIndex(newVal);

        // if buttons are slotted and found a valid match, normalize to the button value
        if (i !== -1) {
            const resolvedVal = this._getButtonValue(this._buttons[i], i);
            const oldVal = this._value;
            if (oldVal === resolvedVal && i === this._selectedIndex) return;

            this._value = resolvedVal;
            this.requestUpdate('value', oldVal);
            if (i !== this._selectedIndex) {
                this._selectedIndex = i;
                this._syncState();
                this._emitChange(i);
            }
            return;
        }

        // fallback before slotchange runs (initial HTML attribute parsing)
        const oldVal = this._value;
        if (oldVal === newVal) return;
        this._value = newVal;
        this.requestUpdate('value', oldVal);
    }


    disconnectedCallback() {
        super.disconnectedCallback();
        this._resizeObserver.disconnect();
    }

    get _buttons() {
        const slot = this.renderRoot?.querySelector('slot');
        return slot ? slot.assignedElements({ flatten: true }).filter(el => el.tagName === 'BUTTON') : [];
    }

    get _indicator() {
        return this.renderRoot?.querySelector('.indicator');
    }

    // helper to get value, falls back to index
    _getButtonValue(btn, i) {
        return btn.getAttribute('value') ?? String(i);
    }

    _resolveIndex(target) {
        if (target === undefined || target === null || !this._buttons.length) return -1;
        // try matching by explicit value attr first
        const byValue = this._buttons.findIndex(btn => btn.getAttribute('value') === String(target));
        if (byValue !== -1) return byValue;
        // fallback to index
        const num = Number(target);
        if (!Number.isNaN(num) && Number.isInteger(num) && this._buttons[num]) return num;
        return -1;
    }

    willUpdate(changedProperties) {
        // fallback to default index if no value provided
        if (changedProperties.has('default') && this._value === undefined) {
            const i = this._resolveIndex(this.default);
            if (i !== -1) this._selectedIndex = i;
        }
    }

    _handleSlotChange() {
        this._resizeObserver.disconnect();
        this._buttons.forEach((btn, i) => {
            btn.setAttribute('role', 'radio');
            btn.onclick = () => this._selectIndex(i);
            this._resizeObserver.observe(btn);
        });

        // initial index from value first, otherwise default
        const initialTarget = this._value !== undefined ? this._value : this.default;
        const resolved = this._resolveIndex(initialTarget);
        if (resolved !== -1) this._selectedIndex = resolved;

        // ensure this._value stays accurate on initial load
        if (this._buttons[this._selectedIndex] && this._value === undefined) {
            const oldVal = this._value;
            this._value = this._getButtonValue(this._buttons[this._selectedIndex], this._selectedIndex);
            this.requestUpdate('value', oldVal);
        }

        this._syncState();
    }

    _handleKeyDown(e) {
        const buttons = this._buttons;
        if (!buttons.length) return;

        let nextIndex = this._selectedIndex;

        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            nextIndex = (this._selectedIndex + 1) % buttons.length;
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            nextIndex = (this._selectedIndex - 1 + buttons.length) % buttons.length;
        } else if (e.key === 'Home') {
            e.preventDefault();
            nextIndex = 0;
        } else if (e.key === 'End') {
            e.preventDefault();
            nextIndex = buttons.length - 1;
        } else {
            return;
        }

        this._selectIndex(nextIndex);
        buttons[nextIndex].focus();
    }

    _selectIndex(i) {
        if (i == this._selectedIndex || !this._buttons[i]) return;

        this._selectedIndex = i;
        const oldVal = this._value;
        this._value = this._getButtonValue(this._buttons[i], i);
        this.requestUpdate('value', oldVal);

        this._syncState();
        this._emitChange(i);
    }

    _emitChange(i) {
        this.dispatchEvent(
            new CustomEvent('eu-change', {
                detail: {
                    value: this._value,
                    index: i,
                    button: this._buttons[i]
                },
                bubbles: true,
                composed: true
            })
        );
    }

    _syncState() {
        const buttons = this._buttons;
        if (!buttons.length) return;

        buttons.forEach((btn, i) => {
            const isSelected = i === this._selectedIndex;
            btn.setAttribute('aria-checked', String(isSelected));
            btn.tabIndex = isSelected ? 0 : -1;
        });
        requestAnimationFrame(() => this._updateIndicator());
    }

    _updateIndicator() {
        const activeBtn = this._buttons[this._selectedIndex];
        if (activeBtn && this._indicator) {
            if (!this._initialized) this._indicator.style.transition = 'none';
            this._indicator.style.width = `${activeBtn.offsetWidth}px`;
            this._indicator.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
            if (!this._initialized) {
                this._indicator.offsetHeight;
                this._indicator.style.transition = '';
                this._initialized = true;
            }
        }
    }

    render() {
        return html`
            <div class="track" role="radiogroup" @keydown=${this._handleKeyDown}>
                <div class="indicator"></div>
                <slot @slotchange=${this._handleSlotChange}></slot>
            </div>
        `;
    }
}
