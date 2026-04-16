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
                display: inline-block;
                width: 100%;
                min-width: 300px;
                max-width: 450px;
                margin: 24px auto;
                font-size: 20px;
                background: gray;
                border-radius: 25px;
                padding: 12px;
            } 
            :host(.blue){
                background: blue;
                color: white
            }

            :host([yellow]){
                background: yellow;

            }

            :host([yellow]) h1{
                color: pink
            }

            :host-context(article.card){
                display: flex;
                color: red;
                align-items: center;
                justify-content: center;
                background: black;
                text-align: center;
            }
        </style>
        `
    }//Estilos al componente mismo

    /**
     * :host Elemento al componente Default
     * :host(.blue) Elementos por clase
     * :host([yellow]) Elementos Por Atributo
     * :host-context(article.card) Ubicamos al padre o hijo del lugar donde esta la instancia
     */

    render() {
        this.shadowRoot.appendChild(this.getTemplate().content.cloneNode(true))
    }

    connectedCallback() {
        this.render()
    }
}

customElements.define('my-element', myElement)