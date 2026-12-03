import GoogleConnection from '../auth/GoogleConnection'
import { useSession, type SessionUser } from '../contexts/SessionContext'

export default function AuthModal({ onClose }: { onClose: () => void }) {
  const { isLoading, error, startLogin, onLoginCompleted, onLoginFailure } = useSession()

  const handleSuccess = (user: SessionUser, token: string) => {
    onLoginCompleted(user, token)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-navy-900/60 p-5" onClick={onClose}>
      <div
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        className="relative flex w-[420px] max-w-full flex-col gap-5 rounded-3xl bg-white p-8 text-ink dark:bg-[#12243a] dark:text-white"
      >
        <button type="button" onClick={onClose} aria-label="Fechar" className="absolute right-3 top-3 size-11 text-2xl text-slate">×</button>
        <h2 className="font-display text-3xl">Bem-vindo a casa</h2>
        <p className="text-sm text-slate dark:text-white/70">
          Inicie sessão com a sua conta Google para continuar.
        </p>
        {error && (
          <div role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/40 dark:bg-red-950/40 dark:text-red-200">
            {error}
          </div>
        )}
        <div className="flex justify-center pt-1">
          <GoogleConnection
            isLoading={isLoading}
            disabled={isLoading}
            onLoginStart={startLogin}
            onLoginSuccess={handleSuccess}
            onLoginFailure={onLoginFailure}
          />
        </div>
      </div>
    </div>
  )
}
