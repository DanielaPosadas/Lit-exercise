import { css } from "lit-element";

const styles = css`

  h1 {
    font-size: 1.2rem;
  }

  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 30px;
    background-color: #061B2B;
    color: #F2F3F4;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 1000;
    box-sizing: border-box;
  }

  header img {
    width: 200px;
  }

  .heart {
    width: 30px;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .heart:hover {
    transform: scale(1.2);
  }

  header div {
    display: flex;
    align-items: center;
    gap: 20px;
  }

  main {
    max-width: 90%;
    margin: 0px auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px;
    text-align: center;
    margin-top: 100px;
  }

  section {
    margin-top: 20px;
  }
`

export default styles
