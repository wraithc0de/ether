import { EtherContentSwitcher } from "./EtherContentSwitcher.js";

if (!customElements.get('eu-content-switcher')) {
    customElements.define('eu-content-switcher', EtherContentSwitcher);
}

export { EtherContentSwitcher };