import { EtherCard } from "./EtherCard.js";

if (!customElements.get('eu-card')) {
    customElements.define('eu-card', EtherCard);
}

export { EtherCard };