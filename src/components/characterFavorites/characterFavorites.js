import { LitElement, html } from "lit-element";
import "../characterData/characterData.js"
import styles from "./characterFavorites-styles.js"

class CharacterFavorites extends LitElement {
    constructor() {
        super()
        this.allCharacters = []
        this.favoriteCharacters = []
    }

    static get properties() {
        return {
            allCharacters: { type: Array },
            view: { type: String },
            favoriteCharacters: { type: Array },
        }
    }

    static get is() {
        return "character-favorites"
    }

    static get styles() {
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

    toggleModal(event) {
        this.dispatchEvent(new CustomEvent("toggle-modal", {
            detail: {
                modal: true,
                character: event.detail.character
            },
            bubbles: true,
            composed: true
        }))
    }

    render() {
        console.log("favoritos desde favorites", this.favoriteCharacters)
        return html`
        <section>
        <div class="headerFavorites">
            <h2>Lista de personajes favoritos</h2>
            <button @click="${this.changeView}" class="backButton">Volver a la vista principal</button>
        </div>

        <div class="favoriteCharacters">
            ${this.favoriteCharacters.length === 0 ? html`<p class="noFavorites">No hay personajes favoritos en la lista</p>` : html`
            ${this.favoriteCharacters.map(character => 
                html`
                <character-data class="favoriteCharacter"
                @open-modal="${this.toggleModal}"
                .character="${character}"
                name="${character.name}"
                image="${character.image}">
                </character-data>`)}
            `}
        </div>
        </section>
        `
    }
}

customElements.define(CharacterFavorites.is, CharacterFavorites)
