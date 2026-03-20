
import './App.css'
import Character from './components/Character.jsx'
import InventoryManager from './components/InventoryManager.jsx'
import { CharacterProvider } from './contexts/CharacterContext.jsx'
import { InventoryProvider } from './contexts/InventoryContext.jsx'

function App() {

  return (
    <>
      <CharacterProvider>
        <Character />
      </CharacterProvider>
      <InventoryProvider>
        <InventoryManager />
      </InventoryProvider>
      
    </>
  )
}

export default App
