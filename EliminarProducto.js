const ItemID = document.getElementById("id"),
      btn = document.getElementById("btn");

      btn.addEventListener("click", EliminarProducto);

      async function EliminarProducto(){

        const identificador = ItemID.value;

        if(identificador == "") return;

        const resultado = await fetch(`http://localhost:3000/farmacia/${identificador}`, {

            method: "DELETE",
            headers: {
                "Content-Type" : "application/json"
            }


        });

        const data = await resultado.json();
        console.log(data);

        if(!resultado.ok){
            const error = data;

            alert(error.mensaje);

            return;
        }

      }