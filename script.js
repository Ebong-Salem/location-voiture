const link = document.querySelectorAll('.links a')
const sections =document.querySelectorAll('section')
const nav =document.querySelector('.navbar')
const openMenu = document.querySelector('.menu')
const menu = document.querySelector('.links')



openMenu.addEventListener('click',()=>{
    menu.classList.toggle('active')
})

if(window.scrollY > 0){
    window.addEventListener('scroll',()=>{
        nav.classList.add('active')
    })
}


const scrollActif=()=>{
    sections.forEach(section =>{
        let top =window.scrollY
        let offset =section.offsetTop - 150
        let height = section.offsetHeight 
        let id = section.getAttribute('id')


        if(top >= offset && top < offset + height ){
            link.forEach(links =>{
                links.classList.remove('actif')
                document.querySelector(` .links a[href*=${id}]`).classList.add('actif')
            } )
        }
    })
}

window.addEventListener('scroll',scrollActif)