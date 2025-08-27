import { css } from "lit-element";

const styles = css `

.favoriteCharacters {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
    justify-content: center;
    text-align: center;
    width: 100%;
    margin: 0px auto;
}
    
.backButton {
    cursor: pointer;
    border-radius: 5px;
    background-color: transparent;
    border: 1px solid rgb(237, 237, 237);
    padding: 8px 15px;
    font-size: 1rem;
}
.backButton:hover {
    background-color: #061B2B;
    color: #F2F3F4;
    transition: all 0.3s ease;
}
    
.headerFavorites {
    margin-bottom: 20px;
}

.noFavorites {
    text-align: center;
    margin-top: 50px;
}
`

export default styles
