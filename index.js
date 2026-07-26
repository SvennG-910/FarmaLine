const TextoMedicina = document.getElementById("medicamento"),
      select = document.getElementById("enfermedad"),
      TextoPrecio = document.getElementById("precio"),
      file = document.getElementById("file"),
      btn = document.getElementById("btn");

      btn.addEventListener("click", UploadFiles);

      async function UploadFiles(){

        const medicamento = TextoMedicina.value.trim().toLowerCase();
        const precio = TextoPrecio.value;
        const enfermedad = select.value;

        if(medicamento == "") return;

        if(!file.files[0]){alert("Carga un archivo"); return;}

        const datos = new FormData();

        datos.append("imagen", file.files[0]); 

        datos.append("medicamento", medicamento);

        datos.append("enfermedad", enfermedad);

        datos.append("precio", precio);

        const resultado = await fetch('http://localhost:3000/farmacia', {

            method: "POST",
            body: datos


        })

        const data = await resultado.json();
        console.log(data);

        if(!resultado.ok){

            const error = data;

            alert(error.mensaje);

            return;
        }

      }