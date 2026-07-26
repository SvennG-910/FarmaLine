let storage = JSON.parse(localStorage.getItem("cart")) || [];

const medicamento = document.getElementById("medicamento"),
      mapa = document.getElementById("mapa"),
      admin = document.getElementById("admin"),
      lista = document.getElementById("lista"),
      contador = document.getElementById("contador"),
      btnCart = document.getElementById("btnCart"),
      btn = document.getElementById("btn");

        contador.textContent = storage.length;

        window.addEventListener("DOMContentLoaded", MostrarMedicamentos);

        async function MostrarMedicamentos () {

            const result = await fetch('http://localhost:3000/farmacia');

            const datos = await result.json();

            console.log(datos);

            datos.forEach(pinta=> {


            const div3 = document.createElement("div");
            const p3 = document.createElement("p");
            const img3 = document.createElement("img");
            div3.className = "tarjeta";
        const AddCartInicio = document.createElement("button");
        AddCartInicio.textContent = "Añadir al carrito";
        AddCartInicio.className = "addcart";
        p3.className = "infoProdu";

            img3.src = `http://localhost:3000/imagenes/${pinta.imagen}`;
            img3.alt = pinta.medicamento;
            img3.width = 200;

            p3.textContent = `Producto: ${pinta.medicamento} - Trata: ${pinta.enfermedad} - Precio: ${pinta.precio} €`;

            div3.appendChild(img3);
            div3.appendChild(p3);

        div3.appendChild(AddCartInicio);

            lista.appendChild(div3);



            AddCartInicio.addEventListener("click", () => {

            const existe = storage.some(rep=> rep.medicamento === pinta.medicamento);

            if(existe){
                alert("Este producto ya esta en el carrito");
                return;
            }

            storage.push(pinta);

            localStorage.setItem("cart", JSON.stringify(storage));

            contador.textContent = storage.length;
        })

    })


        }

      btn.addEventListener("click", CargarDatos);

      async function CargarDatos(){

        const buscar = medicamento.value.trim().toLowerCase();

        if(buscar == "") return;
        
        const resultado = await fetch(`http://localhost:3000/farmacia/${buscar}`);

        const data = await resultado.json();

                 if(!resultado.ok){

            const error = data;

            alert(error.mensaje);

            return;


        }

        console.log(data);

        lista.innerHTML = "";

        const div = document.createElement("div");
        const p = document.createElement("p");
        const img = document.createElement("img");
        const AddCart = document.createElement("button");
        AddCart.textContent = "Añadir al carrito";
        const borrar = document.createElement("button");
        borrar.textContent = "Eliminar";

        img.src = `http://localhost:3000/imagenes/${data.imagen}`;
        img.alt = data.medicamento;
        img.width = 200;

        p.textContent = `Producto: ${data.medicamento} - Trata: ${data.enfermedad} - Precio: ${data.precio} €`;

        div.appendChild(img);

        div.appendChild(p);

        div.appendChild(AddCart);

        div.appendChild(borrar);

        lista.appendChild(div);

        medicamento.value = "";

        AddCart.addEventListener("click", () => {

            const existe = storage.some(rep=> rep.medicamento === data.medicamento);

            if(existe){
                alert("Este producto ya esta en el carrito");
                return;
            }

            storage.push(data);

            localStorage.setItem("cart", JSON.stringify(storage));

            contador.textContent = storage.length;
        })



        borrar.addEventListener("click", () => {

            div.remove();

        })



      }

      btnCart.addEventListener("click", () => {

        lista.innerHTML = "";


        storage.forEach(mostrar=> {

            const div2 = document.createElement("div");
            const p2 = document.createElement("p");
            const img2 = document.createElement("img");
            const EliminarCart = document.createElement("button");
            EliminarCart.textContent = "Eliminar del carrito";
            div2.className = "tarjeta";
            p2.className = "inicioCart";
            EliminarCart.className = "EliminarCart";

            img2.src = `http://localhost:3000/imagenes/${mostrar.imagen}`;
            img2.alt = mostrar.medicamento;
            img2.width = 200;

            p2.textContent = `Producto: ${mostrar.medicamento} - Trata: ${mostrar.enfermedad} - Precio: ${mostrar.precio} €`;

            div2.appendChild(img2);

            div2.appendChild(p2);

            div2.appendChild(EliminarCart);

            lista.appendChild(div2);

            EliminarCart.addEventListener("click", () => {

                div2.remove();

                storage = storage.filter(quedate=>  quedate.id !== mostrar.id);

                localStorage.setItem("cart", JSON.stringify(storage));

                contador.textContent = storage.length;

                   if(storage.length === 0){
                    lista.innerHTML = "";
                 MostrarMedicamentos();
                }
            })



        })


      })

      mapa.addEventListener("click", () => {

        window.location.href = "mapa.html";


      });

      admin.addEventListener("click", () => {

         window.location.href = "index.html";


      })