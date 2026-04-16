const template = document.createElement('div')
template.innerHTML = `
    <style>
        p{
            color: blue;
            text-align: center
        }

        .parrafo-dos{
            font-style: italic
        }
    </style>

    <p class='parrafo-dos'>Hola mundo desde template</p>
    <p class='parrafo-dos'>Segundo parrafo desde el Template </p>
`


class myElement extends HTMLElement{
    constructor(){
        super()
        
        this.h1 = document.createElement('h1')
        this.p = document.createElement('p')
    }

    connectedCallback(){
        this.h1.textContent = 'Agregando Titulo'
        this.appendChild(this.h1)
        this.p.textContent = 'Hola Mundo agregado desde JS con Web Components'
        this.appendChild(this.p)
        this.appendChild(template)
    }
}

customElements.define('my-element', myElement)