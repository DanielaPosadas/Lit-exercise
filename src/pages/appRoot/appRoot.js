import { LitElement, html } from "lit-element";
import styles from "./appRoot-styles"
import "../../components/characterFavorites/characterFavorites"
import "../../components/characterData/characterData"
import "../../components/modalCharacter/modal-character"

class AppRoot extends LitElement {
    constructor() {
        super()
        this.view = "character-data"
        this.allCharacters = []
        this.favoriteCharacters = []
        this.selectedCharacter = {}
        this.modal = false
        this.showView = true
        this.viewAllCharacters = "character-data"
        this.viewFavorites = "character-favorites"
    }

    static get is() {
        return "app-root"
    }

    static get properties() {
        return {
            view: { type: String },
            allCharacters: { type: Array },
            favoriteCharacters: { type: Array },
            selectedCharacter: { type: Object },
            modal: { type: Boolean },
            showView: { type: Boolean },
        }
    }

    static get styles() {
        return styles
    }

    firstUpdated() {
        this.getAllCharacters();
    }

    async getAllCharacters() {
        const response = await fetch("https://rickandmortyapi.com/api/character/");
        const data = await response.json();
        this.allCharacters = JSON.parse(JSON.stringify(data.results));
    }

    navigate(view) {
        this.view = view
    }

    changeView(event) {
        this.view = event.detail.view
    }

    toggleModal(event) {
        this.modal = event.detail.modal;
        this.selectedCharacter = event.detail.character;

        if(this.modal) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    }

    addToFavorite(event) {
        const character = event.detail.character
        this.favoriteCharacters = [...this.favoriteCharacters, character]
    }

    deleteFavorites(event) {
        const characterToRemove = event.detail.character
        this.favoriteCharacters = this.favoriteCharacters.filter(character => character.id !== characterToRemove)
    }

    updated(changedProperties) {
        if(changedProperties.has("view")) {
            if(this.view === this.viewFavorites) {
                this.showView = false
            } else {
                this.showView = true
            }
        }
    }

    render() {
        return html`
            <header>
                <img src="./public/logotype.png" />
                <div>
                    <img src="./public/list-heart.png" class="heart" alt="Lista de favoritos" @click="${() => this.navigate('character-favorites')}">
                    <h1>Training</h1>
                </div>
            </header>
            <main>
                ${this.showView ? html`${this.allCharacters.map(character => html`<character-data
                    @open-modal="${this.toggleModal}"
                    name="${character.name}"
                    image="${character.image}"
                    .character="${character}"
                    @send-to-favorite="${this.addToFavorite}"
                    @delete-from-favorites="${this.deleteFavorites}"
                    @change-view="${this.changeView}"
                    .view="${this.view}">
                </character-data>`)}` : ""}

                ${this.modal ? html`<modal-character
                    @close-modal="${this.toggleModal}"
                    .character="${this.selectedCharacter}">
                </modal-character>` : ""}

                ${this.view === this.viewFavorites? html`<character-favorites 
                    .allCharacters="${this.allCharacters}" 
                    @change-view="${this.changeView}" 
                    .favoriteCharacters="${this.favoriteCharacters}"
                    @delete-from-favorites="${this.deleteFavorites}"
                    @toggle-modal="${this.toggleModal}">
                </character-favorites>` : ""}
            </main>
        `
    }
}

customElements.define(AppRoot.is, AppRoot)