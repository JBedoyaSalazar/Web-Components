class myElement extends HTMLElement {
    constructor() {
        super()
        this.attachShadow({ mode: 'open' })

        this.title = this.getAttribute('title')
        this.paragraph = this.getAttribute('paragraph')
        this.image = this.getAttribute('image')
    }

    getTemplate() {
        const template = document.createElement('template')
        template.innerHTML = `
            <section>
                <h2>${this.title}</h2>

                <div>
                    <p>${this.paragraph}</p>
                    <img src=${this.image} />
                </div>
            </section>

            ${this.getStyles()}
        `
        return template
    }

    getStyles() {
        return `
            <style>
                h2{
                    color: red;
                    font-size: 30px
                }
            </style>
        `
    }

    render() {
        this.shadowRoot.appendChild(this.getTemplate().content.cloneNode(true))
    }

    connectedCallback() {
        this.render()
    }
}

customElements.define('my-element', myElement)