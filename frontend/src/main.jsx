import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { api } from './services/api/api'
import App from './App'
import './index.css'

const store = configureStore({
  reducer: { [api.reducerPath]: api.reducer },
  middleware: (defaults) => defaults().concat(api.middleware),
})

createRoot(document.getElementById('root')).render(
  <Provider store={store}><App /></Provider>
)
