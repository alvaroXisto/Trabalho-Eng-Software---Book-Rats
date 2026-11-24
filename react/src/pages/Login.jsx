import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout.jsx'
import FormField from '../components/FormField.jsx'
import { autenticarUsuario } from '../services/authService.js'
import { salvarSessao } from '../services/sessionService.js'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const INITIAL_FORM = {
  email: '',
  senha: '',
}

function validate(form) {
  const errors = {}

  if (!form.email.trim()) {
    errors.email = 'Informe seu e-mail.'
  } else if (!EMAIL_REGEX.test(form.email)) {
    errors.email = 'Informe um e-mail válido.'
  }

  if (!form.senha) {
    errors.senha = 'Informe sua senha.'
  }

  return errors
}

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [usuario, setUsuario] = useState(null)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const validationErrors = validate(form)
    setErrors(validationErrors)
    setSubmitError(null)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    setSubmitting(true)
    try {
      const usuarioAutenticado = await autenticarUsuario(form)
      salvarSessao(usuarioAutenticado)
      setUsuario(usuarioAutenticado)
    } catch (error) {
      setSubmitError(
        error?.code === 'CREDENCIAIS_INVALIDAS'
          ? 'E-mail ou senha inválidos.'
          : error?.message ||
              'Não foi possível entrar. Tente novamente em instantes.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (usuario) {
    return (
      <AuthLayout>
        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="text-2xl font-semibold text-charcoal">
            Login realizado!
          </h1>
          <p className="max-w-sm text-charcoal/70">
            Bem-vindo(a), <strong>{usuario.nome}</strong>. Sua sessão foi
            iniciada nesta aba.
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="rounded-full bg-steel px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-charcoal"
          >
            Ir para o início
          </button>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout>
      <div className="flex w-full max-w-md flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold text-charcoal">Entrar</h1>
          <p className="text-sm text-charcoal/70">
            Acesse sua conta para acompanhar suas leituras no Book Rats.
          </p>
        </div>

        <form
          className="flex flex-col gap-3"
          onSubmit={handleSubmit}
          noValidate
        >
          <FormField
            label="Email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
            autoComplete="email"
          />
          <FormField
            label="Senha"
            type="password"
            name="senha"
            value={form.senha}
            onChange={handleChange}
            error={errors.senha}
            autoComplete="current-password"
          />

          {submitError && (
            <p role="alert" className="text-sm font-medium text-erro">
              {submitError}
            </p>
          )}

          <div className="flex items-center gap-3 pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="rounded-full bg-steel px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-charcoal disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? 'Entrando...' : 'Entrar'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="rounded-full px-4 py-2.5 text-sm font-medium text-moss hover:text-charcoal"
            >
              Voltar
            </button>
          </div>
        </form>

        <p className="text-sm text-charcoal/70">
          Ainda não possui uma conta?{' '}
          <Link
            to="/cadastro"
            className="font-semibold text-steel hover:text-charcoal"
          >
            Cadastre-se aqui
          </Link>
        </p>
      </div>
    </AuthLayout>
  )
}
