function iniciarSistema() {
    console.log("=== SISTEMA INTERACTIVO INICIADO ===\n");

    let nombreUsuario = prompt("por favor ingresa tu nombre");
    
    if (!nombreUsuario|| nombreUsuario.trim() === ""){
        console.error("error: debes ingresar un nombre valido");
        alert("error: debes ingresar un nombre valido");
        return;
    }

    let edadUsuarioInicial= prompt("ingresa tu edad");
    let edadUsuario = Number(edadUsuarioInicial);

    if (isNaN(edadUsuario)|| edadUsuarioInicial.trim() ==="" || edadUsuario < 0){
        console.error("error: debe ser un numero valido");
        alert("error: debe ser un numero valido");
        return;
    }

    console.log(`nombre ingresado: ${nombreUsuario}`);
    console.log(`edad ingresada: ${edadUsuario}`);

    let mensajeResultado = (edadUsuario < 18)
        ? `hola ${nombreUsuario},eres menor de edad`
        :`hola ${nombreUsuario},eres mayor de edad`;

        console.log(`\n${mensajeResultado}`);
        alert(mensajeResultado);

        console.log("\n=== SISTEMA INTERACTIVO FINALIZADO ===");
}

iniciarSistema();