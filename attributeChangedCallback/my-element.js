class myElement extends HTMLElement {
    constructor() {
        super()
        this.attachShadow({ mode: 'open' })
    }

    static get observedAttributes() {
        return ['title', 'paragraph', 'image']
    }

    attributeChangedCallback(attr, oldValue, newValue) {

        if (oldValue === newValue) return

        const map = {
            title: 'title',
            paragraph: 'paragraph',
            image: 'image'
        }

        if (map[attr]) {
            this[map[attr]] = newValue
        }
    }

    getTemplate() {
        const template = document.createElement('template')
        template.innerHTML = `
            <section>
                <h2>${this.title}</h2>

                <div>
                    <p>${this.paragraph}</p>
                    <img src=${this.image}/>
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