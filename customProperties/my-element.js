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
            :host{
                --primary-color: tomato;
                --secondary-color: salmon;
                --heading-primary: 30px;
                --heading-secondary; 25px;
                display: inline-block;
                width: 100%;
                min-width: 300px;
                max-width: 450px;
                margin: 20px
            }

            ::slotted{
                
            }

            section{
              background: var(--secondary-color);
              padding: 20px; 
              border-radius: 25px
            }

            h1{
                font-size: var(--heading-primary)
            }

            section div{
                background: var(--primary-color);
                text-align: center;
                font-size: var(--heading-secondary);
                border-radius: 25px
            }
        </style>
        `
    }//EL host es el root del componente

    render() {
        this.shadowRoot.appendChild(this.getTemplate().content.cloneNode(true))
    }

    connectedCallback() {
        this.render()
    }
}

customElements.define('my-element', myElement)