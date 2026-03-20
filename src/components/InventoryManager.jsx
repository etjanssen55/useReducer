import { useContext, useState } from 'react'
import { InventoryContext } from "../contexts/InventoryContext.jsx"


const InventoryManager = () => {

    const { inventory, dispatch } = useContext(InventoryContext)
    
    const [itemName, setItemName] = useState('')

    const addItem = () => {
        if (!itemName.trim()) return
        dispatch({ type: 'ADD_ITEM', payload: itemName })
        setItemName('')
    }

    return (
        <div>
            <h2>Inventory</h2>
            
            <div>
                <input
                    type="text"
                    value={itemName}
                    onChange={(e) => setItemName(e.target.value)}
                    placeholder="Item name"
                />
                <button onClick={addItem}>Add Item</button>
            </div>

            <ul>
                {inventory.map((item, index) => (
                    <li key={index}>
                        {item}
                        <button onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: index })}>
                            Remove
                        </button>
                    </li>
                ))}
            </ul>

            <p>Total items: {inventory.length}</p>
        </div>
    )
}

export default InventoryManager
