import Display from './components/Display'
import styles from './App.module.css'
import Buttons from './components/Buttons'

function App() {
   return (
    <div className={styles.mainContainer}>
       <div class={styles.calculater}>
              <div className={styles.flex}>
               <Display></Display>
               <Buttons></Buttons>
          
        </div>
       </div>
  </div>
   ) 
}

export default App
