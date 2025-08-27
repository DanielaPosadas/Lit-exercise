import { LitElement, html } from "lit-element";
import styles from "./modal-character-style.js"

class ModalCharacter extends LitElement {
    constructor() {
        super()
        this.character = {};
    }

    static get is() {
        return "modal-character"
    }

    static get properties() {
        return {
            character: { type: Object }
        }
    }

    static get styles() {
        return styles
    }

    closeModal() {
        const event = new CustomEvent("close-modal", {
            detail: {
                modal: false
            },
            bubbles: true,
            composed: true
        })
        this.dispatchEvent(event)
    }

    render() {
        return html`
            <section>
                <div class="modal">
                    <h2>${this.character?.name}</h2>
                    <img src="${this.character?.image}" alt="${this.character?.name}">
                    <div class="infoModalContainer">
                    <div class="infoModal">
                    <p>Estado: ${this.character?.status}</p>
                    <p>Especie: ${this.character?.species}</p>
                    </div>
                    <div class="infoModal2">
                    <p>Género: ${this.character?.gender}</p>
                    <p>Origen: ${this.character?.origin?.name}</p>
                    </div>
                    <p>Ubicación: ${this.character?.location?.name}</p>
                    </div>
                    <button @click="${this.closeModal}">Cerrar</button>
                </div>
            </section>
        `
    }
}

customElements.define(ModalCharacter.is, ModalCharacter)