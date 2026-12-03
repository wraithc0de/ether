import { EtherCallout } from "./EtherCallout.js";

if (!customElements.get('eu-callout')) {
    customElements.define('eu-callout', EtherCallout);
}

export { EtherCallout };