import { useState } from 'react'
import { validators } from './validate'
import './style.css'

const emptyForm = { name: '', email: '', message: '' }

const ContactForm = () => {
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState(emptyForm)
  const [isSent, setIsSent] = useState(false)

  const changeFn = (event) => {
    const { name, value } = event.target
    setValues({ ...values, [name]: value })
    setIsSent(false)

    // если у поля уже есть ошибка, перепроверяем его во время ввода
    if (errors[name]) {
      setErrors({ ...errors, [name]: validators[name](value) })
    }
  }

  // проверяем поле, когда пользователь из него уходит
  const blurFn = (event) => {
    const { name, value } = event.target
    setErrors({ ...errors, [name]: validators[name](value) })
  }

  const submitFn = (event) => {
    event.preventDefault()
    setIsSent(false)

    const newErrors = {
      name: validators.name(values.name),
      email: validators.email(values.email),
      message: validators.message(values.message),
    }
    setErrors(newErrors)

    const hasError = Object.values(newErrors).some(Boolean)
    if (hasError) return

    console.log(values, 'form data')
    setValues(emptyForm)
    setIsSent(true)
  }

  return (
    <form className="form" onSubmit={submitFn} noValidate>
      <h1>Обратная связь</h1>

      <label htmlFor="name">Имя</label>
      <input
        id="name"
        name="name"
        type="text"
        placeholder="Ваше имя"
        value={values.name}
        onChange={changeFn}
        onBlur={blurFn}
        className={errors.name ? 'invalid' : ''}
      />
      {errors.name && <p className="error">{errors.name}</p>}

      <label htmlFor="email">Почта</label>
      <input
        id="email"
        name="email"
        type="email"
        placeholder="name@example.com"
        value={values.email}
        onChange={changeFn}
        onBlur={blurFn}
        className={errors.email ? 'invalid' : ''}
      />
      {errors.email && <p className="error">{errors.email}</p>}

      <label htmlFor="message">Сообщение</label>
      <textarea
        id="message"
        name="message"
        rows="5"
        placeholder="Напишите сообщение"
        value={values.message}
        onChange={changeFn}
        onBlur={blurFn}
        className={errors.message ? 'invalid' : ''}
      />
      {errors.message && <p className="error">{errors.message}</p>}

      <button type="submit">Отправить</button>
      {isSent && <p className="success">Сообщение отправлено!</p>}
    </form>
  )
}

export default ContactForm
