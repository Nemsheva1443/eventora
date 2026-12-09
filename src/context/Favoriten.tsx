import { createContext, useState, useEffect } from 'react'
import { useUser } from '@clerk/react'

export const FavoritenContext = createContext(null)

export function FavoritenProvider({ children }) {

    const { user } = useUser()

    const [favoriten, setFavoriten] = useState([])

    useEffect(() => {
        setFavoriten([])
    }, [user?.id])

    return (
        <FavoritenContext.Provider value={{ favoriten, setFavoriten }}>
            {children}
        </FavoritenContext.Provider>
    )
}