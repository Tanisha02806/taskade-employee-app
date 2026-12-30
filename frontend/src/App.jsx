import { useEffect, useState } from "react";

export default function App() {
  const [status, setStatus] = useState('Checking...')

  useEffect(() => {
    fetch('/api/health')
    .then((res) => res.json())
    .then((data) => setStatus(data.database))
    .catch(() => setStatus('Backend not reachable'))
  }, [])

  return <h1 className="p-8 text-2xl font-bold">Database: {status}</h1>
}