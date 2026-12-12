import { EtherInput } from "./EtherInput.js";

if (!customElements.get('eu-input')) {
    customElements.define('eu-input', EtherInput);
}

export { EtherInput };