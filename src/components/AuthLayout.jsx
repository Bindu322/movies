import { Link } from 'react-router-dom'

function AuthLayout({ title, subtitle, children, footerText, footerLinkText, footerLinkTo }) {
  return (
    <div className="relative min-h-screen bg-black text-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1800&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-8 sm:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-red-600 sm:text-5xl">NETFLIX</h1>

        <div className="my-auto mx-auto w-full max-w-md rounded-md bg-black/75 px-8 py-10 shadow-2xl ring-1 ring-white/15">
          <h2 className="mb-2 text-3xl font-semibold">{title}</h2>
          <p className="mb-8 text-sm text-zinc-300">{subtitle}</p>
          {children}
          <p className="mt-8 text-sm text-zinc-400">
            {footerText}{' '}
            <Link className="font-semibold text-white hover:underline" to={footerLinkTo}>
              {footerLinkText}
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default AuthLayout
