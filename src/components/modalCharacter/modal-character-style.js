import { css } from "lit-element";

const styles = css`
    section {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0,0,0,0.7);
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: auto;
  }

  .modal {
    background-color: white;
    padding: 20px;
    border-radius: 8px;
    margin-top: 50px;
    width: 400px;
    background-color: #061B2B;
  }

  .infoModalContainer {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    text-align: center;
    column-gap: 5px;
  }

  .infoModal {
    display: flex;
    flex-direction: column;
    row-gap: 0px;
  }

  .infoModal2 {
    display: flex;
    flex-direction: column;
  }

  .modal h2 {
    color: #F2F3F4;
    margin: 5px 0px;
  }

    p {
    background-color: #F2F3F4;
    padding: 5px 10px;
    border-radius: 20px;
    margin: 7px 0px;
    }

    button {
    cursor: pointer;
    border-radius: 5px;
    background-color: transparent;
    border: 1px solid rgb(237, 237, 237);
    padding: 8px 15px;
    font-size: 1rem;
    width: 50%;
    margin-top: 12px;
    color: white;
    }

    button:hover {
    background-color: #F2F3F4;
    color: #061B2B;
    transition: all 0.3s ease;
    }
`

export default styles