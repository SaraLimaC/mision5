import './style.css'

const html = document.documentElement
const temaGuardado = localStorage.getItem('tema')
const prefiereOscuro = window.matchMedia('(prefers-color-scheme: dark)').matches

// Aplicar tema inicial al cargar la página
if (temaGuardado === 'dark' || (!temaGuardado && prefiereOscuro)) {
  html.classList.add('dark')
}

// Botón para alternar
document.querySelector('#tema').addEventListener('click', () => {
  html.classList.toggle('dark')
  localStorage.setItem('tema', html.classList.contains('dark') ? 'dark' : 'light')
})