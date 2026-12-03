import { EtherLoader } from "./EtherLoader.js";

if (!customElements.get('eu-loader')) {
    customElements.define('eu-loader', EtherLoader);
}

export { EtherLoader };