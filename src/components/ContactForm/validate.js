// Каждая функция возвращает текст ошибки или пустую строку, если всё верно
export const validators = {
  name: (value) => {
    const name = value.trim()
    if (!name) return 'Введите имя'
    if (name.length < 2) return 'Имя должно быть не короче 2 букв'
    if (!/^[\p{L}\s'-]+$/u.test(name)) return 'В имени могут быть только буквы'
    return ''
  },
  email: (value) => {
    const email = value.trim()
    if (!email) return 'Введите почту'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return 'Почта должна быть в формате name@example.com'
    }
    return ''
  },
  message: (value) => {
    const message = value.trim()
    if (!message) return 'Введите сообщение'
    if (message.length < 10) return 'Сообщение должно быть не короче 10 символов'
    if (message.length > 500) return 'Сообщение должно быть не длиннее 500 символов'
    return ''
  },
}
