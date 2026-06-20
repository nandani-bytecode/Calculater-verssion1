import styles from "./Buttons.module.css"


const Buttons = () => {

    const buttonNames = ['C','1','2','+','3','4','-','5','6','*','7','8','/','=','9','0','.']
 return (
    <div class={styles.buttonContainer}>
        {buttonNames.map((items ,index) => (<button key={index} class={styles.button}>{items}</button>))}
                  </div>
 )
}
export default Buttons;