import Data from "../public/assets/json/ninjas.json"

export function Ninja() {

    // text div
    const ninjaCard = document.createElement('div')
    ninjaCard.className ='ml-8 w-100'
    const ninjaTitle = document.createElement('h1')
    ninjaTitle.innerHTML = "I'm <span style='color: black;'>a ninja</span>";
    ninjaTitle.className = 'text-8xl font-[1000] font-bebas absolute top-0 left-0 pl-8 pt-8'

    const ninjaH2 = document.createElement('h2')
    ninjaH2.innerHTML = Data.ninjas[0].title;
    ninjaH2.className = 'text-5xl font-[700] font-bebas'

    const ninjaP = document.createElement('p')
    ninjaP.innerHTML = Data.ninjas[0].text;
    ninjaP.className = 'font-semibold'

    // ninja img
    const realNinja = document.createElement('div')
    const img = document.createElement('img')
    img.className = 'ml-45 w-200'
    img.src = '/assets/images/little_substance.png'
    img.alt = 'Ninja'



    //text
    ninjaCard.appendChild(ninjaTitle)
    ninjaCard.appendChild(ninjaH2)
    ninjaCard.appendChild(ninjaP)
    document.body.appendChild(ninjaCard)
    //ninja
    realNinja.appendChild(img)
    document.body.appendChild(realNinja)
    
}