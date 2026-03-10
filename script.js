function atvalt(){
    const valuta = document.getElementById("valuta").value;
    const url = "https://hexarate.paikama.co/api/rates/HUF/GBP/latest";

    fetch(url)
        .then (response =>{
            if(!response.ok){
                throw new Error("Nem jó a hívás");
            }
            else{
                return response.json();
            }
        })
        .then(data => console.log(data))
        .catch(error => console.error("Valami probléma van", error));
    
    console.log(valuta)
}

