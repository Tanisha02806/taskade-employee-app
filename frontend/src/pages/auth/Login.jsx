import { useNavigate } from 'react-router'
import { useLoginMutation } from '../../services/api/api'
import { AuthLayout, Title, Field, Button, TextLink } from '../../components/common/AuthUI'

export default function Login() {
  const navigate = useNavigate()
  const [login, { error: failure }] = useLoginMutation()
  const error = failure && (failure.data?.message ?? `Server error (${failure.status})`)

  async function handleSubmit(event) {
    event.preventDefault()
    const body = Object.fromEntries(new FormData(event.target))
    const result = await login(body)
    if (!result.error) navigate('/home')
  }

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit}>
        <Title>Sign in to your workspace</Title>
        <Field label="Email" name="email" type="email" placeholder="name@company.com" error={error} required />
        <Field label="Password" name="password" type="password" placeholder="Enter your password" required />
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