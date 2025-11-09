
let cards = document.getElementById("card");
async function main() {
    let loading
    try{
        loading = true
        console.log("loading...")
        let res = await fetch('https://api.escuelajs.co/api/v1/products')
        let data = await res.json()
        console.log(data)
        let div = document.createElement("div");
        div.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
        cards.appendChild(div);
    }catch(err){
        console.log(err)
    }finally{
        loading = false
        console.log("finaly")
    }
}
main()


