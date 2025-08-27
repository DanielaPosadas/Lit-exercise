import { css } from "lit-element";

const styles = css`
    .characterContainer {
    border-radius: 20px;
    background-color: #061B2B;
    padding: 20px;
}

img .characterImage {
object-fit: contain;
border-radius: 20px;
}

.characterName {
    color: #F2F3F4;
}
    
    .icon {
        width: 25px;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .icon:hover {
        transform: scale(1.2);
    }
`

export default styles