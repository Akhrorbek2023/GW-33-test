const nav = document.querySelector("#navbar")
const hero = document.querySelector("#hero")
const btn = document.querySelector("#btn")
const sun = document.querySelector("#sun")
const moon = document.querySelector("#moon")


const mode = () => {
   sun.classList.toggle('hidden')
   moon.classList.toggle("hidden")

   nav.classList.toggle('bg-gray-900')
   nav.classList.toggle('text-white')

   hero.classList.toggle("bg-slate-800")
}


btn.addEventListener('click', mode)