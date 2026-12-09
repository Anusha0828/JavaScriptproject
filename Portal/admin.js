
async function searchData() {
    try {
        let res = await fetch("https://portal-api-91x5.onrender.com/Friends");
        if (!res.ok) {
            throw new Error("Data not found");
        }
        let data = await res.json();
        showData(data);

    } catch (error) {
        console.log(error.message);
    }
}

async function showData(data) {

    let container = document.getElementById("container");

    container.innerHTML = "";

    data.forEach(details => {

        let item = document.createElement("div");

        item.className = "friend-card";

        item.innerHTML = `
            <p>Id : ${details.id}</p>
            <p>Name : ${details.name}</p>
            <img src="${details.image}" width="100" height="100">
            <p>Alias : ${details.alias}</p>
            <button id='delete ${details.id}'>Delete</button>
            <button id='update ${details.id}'>Update</button>
        `;

        container.appendChild(item);

        let deletebtn = document.getElementById(`delete ${details.id}`);
        let updatebtn = document.getElementById(`update ${details.id}`);

        deletebtn.onclick = () => {
            deleteData(details.id);
        };

        updatebtn.onclick = () => {
            updateData(details.id);
        };

    });
}

async function deleteData(id){
    let res=await fetch(`https://portal-api-91x5.onrender.com/Friends/${id}`,{"method":"DELETE"})
    try{
        if(!res.ok){
            throw new Error("Error while deleting data")
        }
        alert("data deleted succesfully")
    }catch(error){
        console.log(error.message)
    }
}

async function updateData(id){
    let fid=document.getElementById("id");
    let fname=document.getElementById("name");
    let image=document.getElementById("link");
    let alias=document.getElementById("alias");
    let res=await fetch(`https://portal-api-91x5.onrender.com/Friends/${id}`)
    try{
        if(!res.ok){
        throw new Error("Updating error")
    }
    let data=await res.json()
    fid.value=data.id
    fname.value=data.name
    image.value=data.image
    alias.value=data.alias

    }catch(error){
        console.log(error.message)
    }

}

async function saveData() {
    let fid=document.getElementById("id").value;
    let fname=document.getElementById("name").value;
    let image=document.getElementById("link").value;
    let alias=document.getElementById("alias").value;
    let obj={
        "name":fname,
        "image":image,
        "alias":alias
    }
    let fData = fid ? "PUT" : "POST"
    let url=fid?`https://portal-api-91x5.onrender.com/Friends/${fid}`: "https://portal-api-91x5.onrender.com/Friends"

    let res=await fetch(url,{
        "method":fData,
        "headers":{
            "Content-Type":"application/json"
        },
        "body":JSON.stringify(obj)
    })
    try{
        if(!res.ok){
            throw new Error("updating issue")
        }
        alert("data updated successfully...")
    }catch(error){
        console.log(error.message)
    }
  
}

document.addEventListener("DOMContentLoaded",searchData);
