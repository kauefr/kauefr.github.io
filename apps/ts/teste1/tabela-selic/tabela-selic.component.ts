import { BehaviorSubject } from "rxjs";
import template from "./tabela-selic.html?raw";

class TabelaSelic extends HTMLElement {
  static templateURL = new URL("tabela-selic.html", import.meta.url);
  static fragmentPromise?: Promise<DocumentFragment>;

  static template = new Range().createContextualFragment(template);

  static observedAttributes = ["rows"];

  rows: HTMLTableRowElement[] = [];

  state = new BehaviorSubject({ rows: "" });

  constructor() {
    super();
    this.state.subscribe((s) => console.log(s));
  }

  connectedCallback(): void {
    if (this.shadowRoot) return;

    this.attachShadow({ mode: "open" }).append(
      (this.constructor as typeof TabelaSelic).template.cloneNode(true),
    );
  }

  attributeChangedCallback(
    name: string,
    _oldValue: string | null,
    newValue: string | null,
  ) {
    if (name in this.state.getValue()) {
      this.state.next({ ...this.state.getValue(), [name]: newValue });
    }
  }
}

customElements.define("tabela-selic", TabelaSelic);
