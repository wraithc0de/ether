import { EtherStepper } from "./EtherStepper.js";

if (!customElements.get('eu-stepper')) {
    customElements.define('eu-stepper', EtherStepper);
}

export { EtherStepper };