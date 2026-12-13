export abstract class AbstractComponent extends HTMLElement {
  static templateURL: URL;
  static fragmentPromise?: Promise<DocumentFragment>;

  static setupFragmentPromise() {
    if (this.fragmentPromise) return;

    this.fragmentPromise = fetch(this.templateURL)
      .then((r) => (r.status === 200 ? r : Promise.reject()))
      .then((r) => r.text())
      .then((s) => new Range().createContextualFragment(s));
  }

  constructor() {
    super();
    (this.constructor as typeof AbstractComponent).setupFragmentPromise();
  }

  connectedCallback(): void {
    if (this.shadowRoot) return;

    const root = this.attachShadow({ mode: "open" });
    (this.constructor as typeof AbstractComponent).fragmentPromise?.then(
      (f) => {
        root.append(f.cloneNode(true));
      },
    );
  }
}
