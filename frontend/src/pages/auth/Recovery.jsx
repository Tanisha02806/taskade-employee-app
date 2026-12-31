import { useNavigate, useSearchParams, Navigate } from 'react-router'
import { AuthLayout, Title, Field, Button, TextLink } from '../../components/common/AuthUI'
import { useForgotMutation, useVerifyMutation, useResetMutation } from '../../services/api/api'
import { useState } from 'react'

const back = <TextLink to="/login">Back to login</TextLink>
const read = (event) => {
  event.preventDefault()
  return Object.fromEntries(new FormData(event.target))
}
const message = (error) => error && (error.data?.message ?? 'Cannot reach the server.')

export function Forgot() {
  const navigate = useNavigate()
  const [forgot, { error }] = useForgotMutation()
  const submit = async (e) => {
    const result = await forgot(read(e))
    if (!result.error) navigate('/link-sent')
  }
  return (
    <AuthLayout>
      <form onSubmit={submit}>
        <Title>Enter your email to reset your password</Title>
        <Field label="Email" name="email" type="email" placeholder="name@company.com" error={message(error)} required />
        <Button>Send reset link</Button>
        {back}
      </form>
    </AuthLayout>
  )
}

export function LinkSent() {
  return (
    <AuthLayout>
      <Title>Check your email for a link to reset your password.</Title>
      {back}
    </AuthLayout>
  )
}

export function Verify() {
  const navigate = useNavigate()
  const email = useSearchParams()[0].get('email')
  const [verify, { error }] = useVerifyMutation()
  const [forgot] = useForgotMutation()
  if (!email) return <Navigate to="/forgot-password" replace />
  const submit = async (e) => {
    const result = await verify({ email, ...read(e) })
    if (!result.error) navigate('/new-password')
  }
  return (
    <AuthLayout>
      <form onSubmit={submit}>
        <Title>Enter the 6-digit code sent to your email.</Title>
        <Field label="Verification code" name="code" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} placeholder="000000" error={message(error)} required />
        <Button>Verify</Button>
        {back}
        <button type="button" onClick={() => forgot({ email })} className="mt-4 block w-full text-sm text-[#0d6efd]">Resend code</button>
      </form>
    </AuthLayout>
  )
}

export function NewPassword() {
  const navigate = useNavigate()
  const [reset, { error }] = useResetMutation()
  const [local, setLocal] = useState('')
  const submit = async (e) => {
    const { password, confirm } = read(e)
    if (!/^(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(password)) return setLocal('Password does not meet the rule below.')
    if (password !== confirm) return setLocal('Passwords do not match.')
    setLocal('')
    const result = await reset({ password })
    if (!result.error) navigate('/password-updated')
  }
  return (
    <AuthLayout>
      <form onSubmit={submit}>
        <Title>Create a new password</Title>
        <Field label="New password" name="password" type="password" placeholder="************" required />
        <Field label="Confirm password" name="confirm" type="password" placeholder="************" error={local || message(error)} required />
        <p className="mt-4 text-xs">At least 8 characters, with one number and one symbol.</p>
        <Button>Update password</Button>
        {back}
      </form>
    </AuthLayout>
  )
}

export function Updated() {
  return (
    <AuthLayout>
      <Title>Your password has been updated.</Title>
      {back}
    </AuthLayout>
  )
}