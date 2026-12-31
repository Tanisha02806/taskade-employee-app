import { useState } from 'react'
import { AuthLayout, Title, Field, Button, TextLink } from '../../components/common/AuthUI'

export default function Login() {
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    // Preview only: real login comes in Part 2
    setError('Email or password is incorrect.')
  }

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit}>
        <Title>Sign in to your workspace</Title>
        <Field label="Email" type="email" placeholder="name@company.com" error={error} required />
        <Field label="Password" type="password" placeholder="Enter your password" required />
        <TextLink to="/forgot-password">Forgot password?</TextLink>
        <Button>Log in</Button>
        {!error && (
          <button type="button" className="mt-4 h-10 w-full rounded-[10px] bg-white text-sm font-bold">
            Continue with company account
          </button>
        )}
      </form>
    </AuthLayout>
  )
}