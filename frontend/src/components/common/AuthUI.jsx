import { Link } from 'react-router'
import { CircleAlert } from 'lucide-react'

export function AuthLayout({ children }) {
  return (
    <main className="auth-bg flex flex-col items-center px-4 pt-[26vh] pb-10">
      <img src="/taskade-logo.svg" alt="Taskade" className="w-[412px] max-w-full" />
      <div className="mt-6 w-full max-w-96 rounded-2xl bg-white/80 p-8 shadow-xl">
        {children}
      </div>
    </main>
  )
}

export const Title = ({ children }) => (
  <p className="text-center text-sm leading-6">{children}</p>
)

export function Field({ label, error, ...props }) {
  return (
    <label className="mt-4 block text-xs">
      {label}
      <input
        {...props}
        className={`mt-2 h-10 w-full rounded-[10px] border bg-white px-3 text-sm outline-none placeholder:text-gray-500 focus:ring-2 focus:ring-red-300 ${error ? 'border-[#b80000]' : 'border-gray-200'}`}
      />
      {error && (
        <span role="alert" className="mt-2 flex items-center gap-1 text-[#b80000]">
          <CircleAlert size={12} /> {error}
        </span>
      )}
    </label>
  )
}

export const Button = ({ children }) => (
  <button type="submit" className="mt-4 h-10 w-full cursor-pointer rounded-[10px] bg-[#eb0000] text-sm font-bold text-white">
    {children}
  </button>
)

export const TextLink = ({ to, children }) => (
  <Link to={to} className="mt-5 block text-center text-sm text-[#0d6efd]">
    {children}
  </Link>
)