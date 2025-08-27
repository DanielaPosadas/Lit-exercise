import { LitElement, html } from "lit-element";
import styles from "./character-data-styles.js"

class CharacterData extends LitElement {
    constructor() {
        super()
        this.name = ""
        this.image = ""
        this.character = {}
        this.view = "character-favorites"
    }

    static get properties() {
        return {
            view: { type: String },
            name: { type: String },
            image: { type: String },
            character: { type: Object },
        }
    }

    static get is() {
        return "character-data"
    }

    static get styles(){
        return styles
    }

    changeView() {
        this.dispatchEvent(new CustomEvent("change-view", {
            detail: {
                view: this.view,
            },
            bubbles: true,
            composed: true
        }))
    }


    openModal(){
        const event = new CustomEvent("open-modal", {
            detail: {
                modal: true,
                character: this.character
            },
            bubbles: true,
            composed: true
        })
        this.dispatchEvent(event)
    }

    sendToFavorite() {
        const event = new CustomEvent("send-to-favorite", {
            detail: {
                character: this.character
            },
            bubbles: true,
            composed: true
        })
        this.dispatchEvent(event)
    }

    deleteFavorites() {
        const event = new CustomEvent("delete-from-favorites", {
            detail: {
                character: this.character.id
            },
            bubbles: true,
            composed: true
        })
        this.dispatchEvent(event)
    }
    

    render() {
        return html`
            <div class="characterContainer">
                <div @click="${this.openModal}" class="infoContainer">
                    <img src="${this.image}" alt="${this.name}" class="characterImage">
                    <h2 class="characterName">${this.name}</h2>
                </div>
                ${this.view === "character-favorites" ? html`
                <img src="/public/trash-white.png"
                alt="${this.name}"
                class="icon"
                @click="${this.deleteFavorites}">` :
                html`
                <img src="/public/heart-white.webp"
                alt="${this.name}"
                class="icon"
                @click="${this.sendToFavorite}">
                `}
            </div>
        `
    }
}

customElements.define(CharacterData.is, CharacterData)

    