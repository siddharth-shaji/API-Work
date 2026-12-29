async function fetchUser() {
    try {
        alert("Fetching  Srudent data")
        const response = await fetch("file.json");

        const data = await response.json();

        // document.getElementById("info").innerHTML=JSON.stringify(data)
        const div =document.getElementById("info");

        data.forEach((user)=>{
            const uc=document.createElement("div")

            uc.innerHTML=`
            <h2>${user.name} </h2>
            <p>ID: ${user.id}</p>
            <p>Email: ${user.email}</p>
            <p>Phone: ${user.phone}</p>
            <p>City: ${user.city}</p>
            `
            div.appendChild(uc)
        })



    } catch (err) {
        alert("Data fetching faild")
        console.log(err);
    }
}

document.getElementById("load").addEventListener("click", fetchUser);