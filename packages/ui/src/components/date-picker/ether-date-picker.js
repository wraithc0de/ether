import { EtherDatePicker } from "./EtherDatePicker.js";

if (!customElements.get('eu-date-picker')) {
    customElements.define('eu-date-picker', EtherDatePicker);
}

export { EtherDatePicker };