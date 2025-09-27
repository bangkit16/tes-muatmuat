import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Layout from './layouts/Layout'
import '@mantine/core/styles.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import { MantineProvider } from '@mantine/core'

const queryClient = new QueryClient()

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <MantineProvider>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
            </Route>

            <Route path="/about" element={<h1>About</h1>} />
          </Routes>
        </MantineProvider>
      </QueryClientProvider>
    </>
  )
}

export default App
