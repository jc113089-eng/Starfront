const planetListDiv = document.getElementById("characterList")
const prevbtn = document.getElementById("prev-btn")
const nextbtn = document.getElementById("next-btn")

let currentPage = 1

const imagenesPlanetas = [
    "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1200&auto=format&fit=crop",

    "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=1200&auto=format&fit=crop",

    "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop",

    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",

    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=1200&auto=format&fit=crop",

    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",

    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",

    "https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?q=80&w=1200&auto=format&fit=crop",
]

const cargarPlanetas = async () => {

    const response = await fetch(`https://swapi.py4e.com/api/planets/?page=${currentPage}`)
    const data = await response.json()
    const planets = data.results

    planetListDiv.innerHTML = ""

    planets.forEach((planet, index) => {

        planetListDiv.innerHTML += `

        <div class="bg-gray-900 rounded-2xl shadow-md p-4 hover:scale-105 hover:shadow-xl transition duration-300 cursor-pointer">
            <img class="w-full h-60 object-cover rounded-xl"
            src="${imagenesPlanetas[index % imagenesPlanetas.length]}"
        </div>

        <h2 class="mt-3 text-2xl font-bold text-center text-yellow-400">
        ${planet.name}
        </h2>
        `
    })

}

prevbtn.addEventListener("click", () => {

    if (currentPage > 1) {
        currentPage--
        cargarPlanetas()
    }

})

nextbtn.addEventListener("click", () => {

    currentPage++
    cargarPlanetas()

})

cargarPlanetas(swapi.info/api/planets)