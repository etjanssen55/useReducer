import { createContext, useReducer } from 'react'

export const InventoryContext = createContext()

const initialState = []

const inventoryReducer = (state, action) => {

    switch(action.type) {
        case 'ADD_ITEM': 
            return [...state, action.payload]
        case 'REMOVE_ITEM': 
            return state.filter((_, index) => index !== action.payload)
        default: 
            return state
    }
}

export const InventoryProvider = ({ children }) => {

    const [ inventory, dispatch ] = useReducer( inventoryReducer, initialState)

    return (
    <InventoryContext.Provider value={{inventory, dispatch}}>
        {children}
    </InventoryContext.Provider>
    )
}
