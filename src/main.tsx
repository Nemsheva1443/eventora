import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from '@tanstack/react-router'
import { ClerkProvider } from '@clerk/react'
import { router } from './router'
import { queryClient } from './queryClient'
import './index.css'
import { QueryClientProvider } from '@tanstack/react-query'
import { FavoritenProvider } from './context/Favoriten'

const publishableKey =
    import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!publishableKey) {
    throw new Error('Missing Publishable Key')
}

createRoot(document.getElementById('root')!).render(
    <StrictMode>

        <QueryClientProvider client={queryClient}>

            <ClerkProvider
                publishableKey={publishableKey}
                appearance={{
                    variables: {
                        colorPrimary: '#800C2B',
                        colorBackground: '#F9F0E4',
                        colorForeground: '#392317',
                        colorInput: '#FFFAF3',
                        colorInputForeground: '#392317',
                        colorMutedForeground: '#6B6056',
                        colorBorder: '#D8C8B9',
                        borderRadius: '4px',
                        fontFamily: 'Georgia, serif'
                    }
                }}
            >

                <FavoritenProvider>

                    <RouterProvider router={router} />

                </FavoritenProvider>

            </ClerkProvider>

        </QueryClientProvider>

    </StrictMode>
)