import { EtherToggle } from "./EtherToggle.js";

if (!customElements.get('eu-toggle')) {
    customElements.define('eu-toggle', EtherToggle);
}

export { EtherToggle };