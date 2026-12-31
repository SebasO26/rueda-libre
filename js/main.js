const tarifas = {
    urbanas: {
        "1 hora": 10000,
        "medio día": 30000,
        "día completo": 50000
    },
    montaña: {
        "1 hora": 15000,
        "medio día": 45000,
        "día completo": 70000
    },
    eléctricas: {
        "1 hora": 25000,
        "medio día": 70000,
        "día completo": 110000
    }
};

let continuar;

do {
    console.log("===== RUEDA LIBRE =====");
    console.log("Bienvenido al cotizador de bicicletas");

    const tipo = prompt(
        "Selecciona el tipo de bicicleta:\n" +
        "- Urbanas\n" +
        "- Montaña\n" +
        "- Eléctricas"
    );

    if (tipo === null || tipo.trim().toLowerCase() === "salir") {
        break;
    }

    const tipoNormalizado = tipo.trim().toLowerCase();

    const plan = prompt(
        "Selecciona el plan:\n" +
        "- 1 hora\n" +
        "- Medio día\n" +
        "- Día completo"
    );

    if (plan === null) {
        break;
    }

    const planNormalizado = plan.trim().toLowerCase();

    const cantidadTexto = prompt(
        "¿Cuántas bicicletas deseas alquilar?"
    );

    const cantidad = Number(cantidadTexto);

    const dia = prompt(
        "¿Qué día de la semana deseas alquilar?"
    );

    if (dia === null) {
        break;
    }

    const diaNormalizado = dia.trim().toLowerCase();

    if (
        cantidadTexto === null ||
        cantidadTexto.trim() === "" ||
        Number.isNaN(cantidad) ||
        cantidad < 1 ||
        !Number.isInteger(cantidad)
    ) {
        console.warn("Cantidad inválida. Debes ingresar un número entero mayor a 0.");

        alert("Error: ingresa una cantidad válida de bicicletas.");

        continuar = prompt(
            'Escribe "salir" para terminar o cualquier otra tecla para continuar.'
        );

        continue;
    }

    let tarifa = 0;

    switch (tipoNormalizado) {

        case "urbanas":

            switch (planNormalizado) {
                case "1 hora":
                    tarifa = tarifas.urbanas["1 hora"];
                    break;

                case "medio día":
                case "medio dia":
                    tarifa = tarifas.urbanas["medio día"];
                    break;

                case "día completo":
                case "dia completo":
                    tarifa = tarifas.urbanas["día completo"];
                    break;

                default:
                    tarifa = 0;
            }

            break;

        case "montaña":
        case "montana":

            switch (planNormalizado) {
                case "1 hora":
                    tarifa = tarifas.montaña["1 hora"];
                    break;

                case "medio día":
                case "medio dia":
                    tarifa = tarifas.montaña["medio día"];
                    break;

                case "día completo":
                case "dia completo":
                    tarifa = tarifas.montaña["día completo"];
                    break;

                default:
                    tarifa = 0;
            }

            break;

        case "eléctricas":
        case "electricas":

            switch (planNormalizado) {
                case "1 hora":
                    tarifa = tarifas.eléctricas["1 hora"];
                    break;

                case "medio día":
                case "medio dia":
                    tarifa = tarifas.eléctricas["medio día"];
                    break;

                case "día completo":
                case "dia completo":
                    tarifa = tarifas.eléctricas["día completo"];
                    break;

                default:
                    tarifa = 0;
            }

            break;

        default:
            tarifa = 0;
    }

    if (tarifa === 0) {
        console.warn("Tipo de bicicleta o plan inválido.");

        alert("Error: selecciona un tipo de bicicleta y un plan válidos.");

        continuar = prompt(
            'Escribe "salir" para terminar o cualquier otra tecla para continuar.'
        );

        continue;
    }

    const subtotal = tarifa * cantidad;

    let descuento = 0;
    let promocion = "No aplica promoción";

    if (
        tipoNormalizado === "urbanas" &&
        diaNormalizado === "martes"
    ) {
        const bicicletasPagadas = Math.ceil(cantidad / 2);

        descuento = subtotal - (bicicletasPagadas * tarifa);

        promocion = "Promoción 2x1 en bicicletas urbanas";
    }

    else if (
        (tipoNormalizado === "eléctricas" ||
            tipoNormalizado === "electricas") &&
        ["lunes", "martes", "miércoles", "miercoles", "jueves"].includes(diaNormalizado)
    ) {
        descuento = subtotal * 0.20;

        promocion = "20% de descuento en bicicletas eléctricas";
    }

    const total = subtotal - descuento;

    const formatoMoneda = valor =>
        valor.toLocaleString("es-CO", {
            style: "currency",
            currency: "COP",
            maximumFractionDigits: 0
        });

    const resultado = `
===== RUEDA LIBRE =====

Tipo de bicicleta: ${tipoNormalizado}
Plan: ${planNormalizado}
Cantidad: ${cantidad}
Día: ${diaNormalizado}

Tarifa por bicicleta: ${formatoMoneda(tarifa)}

Subtotal: ${formatoMoneda(subtotal)}

Promoción aplicada:
${promocion}

Descuento: ${formatoMoneda(descuento)}

TOTAL A PAGAR: ${formatoMoneda(total)}

=======================
`;

    console.log(resultado);
    alert(resultado);

    continuar = prompt(
        '¿Deseas realizar otra cotización?\n\n' +
        'Escribe "salir" para finalizar.'
    );

} while (
    continuar === null ||
    continuar.trim().toLowerCase() !== "salir"
);

alert("¡Gracias por utilizar el cotizador de Rueda Libre!");

console.log("Cotizador finalizado. ¡Gracias por tu visita!");