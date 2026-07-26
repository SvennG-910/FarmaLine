const ItemID = document.getElementById("id"),
      TextoPrecio = document.getElementById("precio"),
      btn = document.getElementById("btn");

      btn.addEventListener("click", ModificarDatos);

      async function ModificarDatos () {

        const id = ItemID.value;
        const precio = TextoPrecio.value;

        let NuevoPrecio = {
            precio: Number(precio)
        }


        const resultado = await fetch(`http://localhost:3000/farmacia/${id}`, {

            method: "PUT",
            headers: {
                "Content-Type" : "application/json"
            },

            body: JSON.stringify(NuevoPrecio)


        })

        const data = await resultado.json();
        console.log(data);


      }