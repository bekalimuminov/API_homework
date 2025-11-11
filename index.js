let cards = document.getElementById("cards");

async function main() {
    let loading;
    try {
        loading = true;
        loading.textContent = "loading..."

        let res = await fetch("https://api.escuelajs.co/api/v1/products");
        let data = await res.json();
        console.log(data);
        wend(data, cards);
    } catch (err) {
        console.log(err);
    } finally {
        loading = false;
        loading.textContent = "loading finish"
    }
}

main();

function wend(data, wrapper) {
    wrapper.innerHTML = "";

    wrapper.classList.add("grid", "grid-cols-1", "sm:grid-cols-2", "md:grid-cols-3", "lg:grid-cols-4", "gap-6", "justify-center", "p-6");

    data.forEach((card) => {
        let div = document.createElement("div");
        div.classList.add("text-center", "font-bold", "rounded-lg", "shadow-sm", "shadow-gray-500", "p-2", "bg-white", "transition", "hover:scale-105");

        div.innerHTML = `
            <img class="w-full h-[250px] object-cover rounded-t-3xl" src="${card.images[0]}" alt="${card.title}">
            <h2 class="mt-2">${card.title}</h2>
            <p class="text-gray-600">$${card.price}</p>
        `;

        wrapper.appendChild(div);
    });
}