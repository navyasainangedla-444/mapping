var btn=document.querySelector('#btn')
var contanier=document.querySelector('#contanier')
var cards=[
    {
        banner:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7rXHh2X3JUdIyvAZmuUrVT4JXaxPznK-6_g&s',
        Name:'Taj Mahal ',
        About:'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Officia, consectetur iste quia, inventore illum nisi eveniet qui ipsam minima, aut velit maiores voluptatibus. Vitae maxime, eveniet quidem molestiae sint sapiente!',
    },
    {
        banner:'https://tse4.mm.bing.net/th/id/OIP.9aP2gM4RozZ77S9F4RvfVgHaFj?pid=Api&P=0&h=180',
        Name:'loctus temple  ',
        About:'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Officia, consectetur iste quia, inventore illum nisi eveniet qui ipsam minima, aut velit maiores voluptatibus. Vitae maxime, eveniet quidem molestiae sint sapiente!',
    },
    {
        banner:'https://assets.cntraveller.in/photos/60c07fa11393a40ce8d810b0/master/pass/D8R9MT.jpg',
        Name:'Golden temple ',
        About:'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Officia, consectetur iste quia, inventore illum nisi eveniet qui ipsam minima, aut velit maiores voluptatibus. Vitae maxime, eveniet quidem molestiae sint sapiente!',
    }
]
console.log(cards)
btn.addEventListener('click',()=>{
    
    cards.forEach((card,idx)=>{
        let div=document.createElement('div')
        div.classList.add('card')
        // create img
        let img=document.createElement('img')
        img.src=card.banner
        div.appendChild(img)
        //// create title
        let title=document.createElement("h3")
        title.innerHTML=card.Name
        div.appendChild(title)
        //// create about
        let about=document.createElement('p')
        about.innerHTML=card.About
        div.appendChild(about)
        contanier.appendChild(div)

    })
})