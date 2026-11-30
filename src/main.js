import './style.css'

const html = document.documentElement

// Botón para alternar
document.querySelector('#tema').addEventListener('click', () => {
  html.classList.toggle('dark')
})