import { AbstractComponent } from "../abstract.component";

class ComponenteA extends AbstractComponent {
  static templateURL = new URL("componente-a.html", import.meta.url);
  static fragmentPromise?: Promise<DocumentFragment>;
}

customElements.define("componente-a", ComponenteA);
