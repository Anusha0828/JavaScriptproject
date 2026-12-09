async function displayData() {
    let res = await fetch("https://portal-api-91x5.onrender.com/Friends")
    try {
        if (!res.ok) {
            throw new Error("data not getting...");
        }
        let data = await res.json()
        show(data)
    } catch (error) {

    }

}
async function show(data) {
    let container = document.getElementById("container");
    container.innerHTML = "";
    data.forEach(details => {
        let item = document.createElement("div");
        item.className = "friend-card";
        item.innerHTML = `
            <p>Name : ${details.name}</p>
            <img src="${details.image}" width="100" height="100">
            <p>Alias : ${details.alias}</p>
        `;

        container.appendChild(item);

    });

}
displayData()
