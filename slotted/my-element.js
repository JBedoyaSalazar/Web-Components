class myElement extends HTMLElement {
    constructor() {
        super()
        this.attachShadow({ mode: 'open' })
    }

    getTemplate() {
        const template = document.createElement('template')
        template.innerHTML = `
            <section>
                <h1>
                    <slot name='title'></slot>
                </h1>

                <div>
                    <p>
                        <slot name='parrafo'></slot>
                    </p>
                </div>
            </section>

            ${this.getStyles()}
        `
        return template
    }

    getStyles() {
        return `
        <style>
            ::slotted(span){
                font-size: 30px;
                color: blue;
            }

            ::slotted(.text){
                text-align: center;
                color: black;
                width: 100%
            }
        </style>
        `
    }//Solo usando el Shadow Dom

    render() {
        this.shadowRoot.appendChild(this.getTemplate().content.cloneNode(true))
    }

    connectedCallback() {
        this.render()
    }
}

customElements.define('my-element', myElement)