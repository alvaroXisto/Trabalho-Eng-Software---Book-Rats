import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout.jsx'
import FormField from '../components/FormField.jsx'
import { cadastrarUsuario } from '../services/authService.js'

const SPECIAL_CHAR_REGEX = /[!@#$%^&*(),.?":{}|<>_\-+=[\]/\\;'`~]/
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const INITIAL_FORM = {
  email: '',
  nome: '',
  sobrenome: '',
  senha: '',
  confirmarSenha: '',
}

function validate(form) {
  const errors = {}

  if (!form.email.trim()) {
    errors.email = 'Informe seu e-mail.'
  } else if (!EMAIL_REGEX.test(form.email)) {
    errors.email = 'Informe um e-mail válido.'
  }

  if (!form.nome.trim()) {
    errors.nome = 'Informe seu nome.'
  } else if (form.nome.length > 50) {
    errors.nome = 'O nome deve ter no máximo 50 caracteres.'
  }

  if (!form.sobrenome.trim()) {
    errors.sobrenome = 'Informe seu sobrenome.'
  } else if (form.sobrenome.length > 50) {
    errors.sobrenome = 'O sobrenome deve ter no máximo 50 caracteres.'
  }

  if (!form.senha) {
    errors.senha = 'Informe uma senha.'
  } else if (!SPECIAL_CHAR_REGEX.test(form.senha)) {
    errors.senha = 'A senha deve conter pelo menos um caractere especial.'
  }

  if (!form.confirmarSenha) {
    errors.confirmarSenha = 'Confirme sua senha.'
  } else if (form.confirmarSenha !== form.senha) {
    errors.confirmarSenha = 'As senhas não coincidem.'
  }

  return errors
}

export default function Cadastro() {
  const navigate = useNavigate()
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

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
      await cadastrarUsuario(form)
      setSuccess(true)
    } catch (error) {
      setSubmitError(
        error?.message ||
          'Não foi possível concluir o cadastro. Tente novamente.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <AuthLayout>
        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="text-2xl font-semibold text-charcoal">Conta criada!</h1>
          <p className="max-w-sm text-charcoal/70">
            O cadastro de <strong>{form.email}</strong> foi registrado com
            status <strong>não validado</strong>. Nesta versão acadêmica o
            e-mail de verificação ainda não é enviado; a conta já pode ser
            usada para demonstração na tela de login.
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="rounded-full bg-steel px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-charcoal"
          >
            Voltar
          </button>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout>
      <div className="flex w-full max-w-md flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold text-charcoal">Criar conta</h1>
          <p className="text-sm text-charcoal/70">
            Cadastre-se para começar a acompanhar suas leituras no Book Rats.
          </p>
        </div>

        <form
          className="flex flex-col gap-3"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="grid grid-cols-2 gap-3">
            <FormField
              label="Nome"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              error={errors.nome}
              maxLength={50}
              autoComplete="given-name"
            />
            <FormField
              label="Sobrenome"
              name="sobrenome"
              value={form.sobrenome}
              onChange={handleChange}
              error={errors.sobrenome}
              maxLength={50}
              autoComplete="family-name"
            />
          </div>
          <FormField
            label="Email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
            autoComplete="email"
          />
          <div className="grid grid-cols-2 gap-3">
            <FormField
              label="Senha"
              type="password"
              name="senha"
              value={form.senha}
              onChange={handleChange}
              error={errors.senha}
              autoComplete="new-password"
            />
            <FormField
              label="Confirmar Senha"
              type="password"
              name="confirmarSenha"
              value={form.confirmarSenha}
              onChange={handleChange}
              error={errors.confirmarSenha}
              autoComplete="new-password"
            />
          </div>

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
              {submitting ? 'Criando conta...' : 'Criar nova conta'}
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
          Já possui uma conta?{' '}
          <Link
            to="/login"
            className="font-semibold text-steel hover:text-charcoal"
          >
            Clique aqui para entrar
          </Link>
        </p>
      </div>
    </AuthLayout>
  )
}
