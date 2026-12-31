import { Navigate } from 'react-router'
import { useDispatch } from 'react-redux'
import { api, useMeQuery, useLogoutMutation } from '../services/api/api'

export default function Home() {
  const dispatch = useDispatch()
  const { data, isLoading, isError } = useMeQuery()
  const [logout] = useLogoutMutation()

  if (isLoading) return <p className="p-8">Loading...</p>
  if (isError) return <Navigate to="/login" replace />

  async function handleLogout() {
    await logout().unwrap()
    dispatch(api.util.resetApiState())
    window.location.replace('/login')
  }

  return (
    <main className="p-8">
      <p>Welcome, {data?.name}</p>
      <button onClick={handleLogout} className="mt-4 underline">Log out</button>
    </main>
  )
}
