const characterListDiv = document.getElementById("characterList");
const prevbtn = document.getElementById("prev-btn");
const nextbtn = document.getElementById("next-btn");

let currentPage = 1;

const cargarPersonajes = async () => {
    try {
        const response = await fetch(
            `https://swapi.py4e.com/api/people/?page=${currentPage}`
        );

        const data = await response.json();

        characterListDiv.innerHTML = "";

        data.results.forEach((character) => {
            characterListDiv.innerHTML += `
                <div class="bg-gray-900 rounded-2xl shadow-md p-4 hover:scale-105 hover:shadow-xl transition duration-300">
                    
                    <h2 class="mt-3 text-2xl font-bold text-center text-yellow-400">
                        ${character.name}
                    </h2>   

                </div>
            `;
        });

        prevbtn.disabled = currentPage === 1;
        nextbtn.disabled = !data.next;

    } catch (error) {
        console.error("Error al cargar personajes:", error);
    }
};

prevbtn.addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        cargarPersonajes();
    }
});

nextbtn.addEventListener("click", () => {
    currentPage++;
    cargarPersonajes();
});

cargarPersonajes();