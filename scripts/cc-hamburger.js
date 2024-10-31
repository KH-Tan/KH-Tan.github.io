// ------------------------------------
// cc-humburger.js
// ------------------------------------

const ccHamburger = document.getElementById('cc-hamburger')
const ccMenu = document.getElementById('cc-menu')

ccHamburger.addEventListener('click', ()=> {
  ccHamburger.classList.toggle('active')
  ccMenu.classList.toggle('active')
})

document.querySelectorAll('a')
    .forEach(i => i.addEventListener('click', ()=> {
      ccHamburger.classList.remove('active')
      ccMenu.classList.remove('active')
    }))



const ccMediaChange = window.matchMedia('(width < 680px)')

ccMediaChange.addEventListener('change', ()=> {
  ccHamburger.classList.remove('active')
  ccMenu.classList.remove('active')
})


// ------------------------------------
