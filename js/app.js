const autos = [
    ["Jetta Volkswagen", "1050$ MXN (al día durante 2 años sin intereses)"],
    ["Jeep Wrangler", "2500$ MXN (al día 7.9 años sin intereses)"],
    ["Honda Hybrid", "2200$ MXN (al día 7.7 años sin intereses)"],
    ["Toyota Sienna", "2800$ MXN (al día 7.5 años sin intereses)"],
    ["Kia Seltos", "2000$ MXN (al día 8 años sin intereses)"],
    ["Nissan Magnite", "800$ MXN (al día 10 años sin intereses)"],
    ["Camioneta Ford", "1100$ MXN (al día)"],
    ["Range Rover", "3000$ MXN (al día)"],
    ["Minicooper", "1900$ MXN (al día)"],
    ["Audi A3 Sedán", "1250$ MXN (al día)"],
    ["Hyundai Elantra", "920$ MXN (al día)"],
    ["Cibertrocka", "una milqui y 1000000$ MXN (al dia)"]
];

const listaAutos = document.getElementById("autos-lista");

if (listaAutos) {
    listaAutos.innerHTML = autos.map(([modelo, precio]) => `
        <article>
            <h2>${modelo}</h2>
            <p>Precio: ${precio}</p>
        </article>
    `).join("");
}
