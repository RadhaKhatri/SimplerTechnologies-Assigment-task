import { useState } from 'react'

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i

export default function SignUp({ onSuccess }) {
  const [values, setValues] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})

  function validate(v) {
    const e = {}
    if (!v.name || v.name.trim().length < 2) e.name = 'Enter your full name (min 2 characters).'
    if (!v.email || !emailRegex.test(v.email)) e.email = 'Enter a valid email address.'
    if (!v.password || v.password.length < 6) e.password = 'Password must be at least 6 characters.'
    return e
  }

  function handleChange(ev) {
    const { name, value } = ev.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(ev) {
    ev.preventDefault()
    const e = validate(values)
    setErrors(e)
    if (Object.keys(e).length === 0) {
      // Simulate sending to backend and clear the form
      if (onSuccess) onSuccess({ name: values.name.trim(), email: values.email.trim() })
      setValues({ name: '', email: '', password: '' })
      alert('Sign-up successful (client-side demo).')
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="name">Full Name</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Jane Doe"
          value={values.name}
          onChange={handleChange}
          aria-invalid={!!errors.name}
          aria-describedby="name-error"
          required
        />
        {errors.name && <p id="name-error" className="error">{errors.name}</p>}
      </div>

      <div className="field">
        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="jane@example.com"
          value={values.email}
          onChange={handleChange}
          aria-invalid={!!errors.email}
          aria-describedby="email-error"
          required
        />
        {errors.email && <p id="email-error" className="error">{errors.email}</p>}
      </div>

      <div className="field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="••••••"
          value={values.password}
          onChange={handleChange}
          aria-invalid={!!errors.password}
          aria-describedby="password-error"
          required
        />
        {errors.password && <p id="password-error" className="error">{errors.password}</p>}
      </div>

      <button className="btn" type="submit">Create account</button>
    </form>
  )
}