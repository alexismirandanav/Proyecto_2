// Función para crear pregunta de encuesta
function crearPregunta(texto, opciones) {
    return {
        texto,
        opciones,
        votos: new Array(opciones.length).fill(0)
    };
}

// Función para votar en una pregunta específica
function votarEnPregunta(pregunta, indiceOpcion) {
    if (indiceOpcion >= 0 && indiceOpcion < pregunta.votos.length) {
        const nuevosVotos = pregunta.votos.map((voto, index) =>
            index === indiceOpcion ? voto + 1 : voto
        );
        return { ...pregunta, votos: nuevosVotos };
    } else {
        console.log("Opción inválida");
        return pregunta;
    }
}

// Mostrar resultados de todas las preguntas
function mostrarResultados(encuesta) {
    encuesta.forEach((pregunta, i) => {
        console.log(`Pregunta ${i + 1}: ${pregunta.texto}`);
        pregunta.opciones.forEach((opcion, index) => {
            console.log(`  ${index + 1}. ${opcion}: ${pregunta.votos[index]} votos`);
        });
    });
}

// Función principal
function iniciarEncuesta() {
    let encuesta = [];
    let salir = false;

    while (!salir) {
        const opcion = prompt(
            "Menú de Encuesta:\n" +
            "1. Crear encuesta (mínimo 8 preguntas)\n" +
            "2. Votar (Por consola)\n" +
            "3. Ver resultados (Por consola)\n" +
            "4. Salir"
        );

        switch (opcion) {
            case "1":
                encuesta = []; // Reinicia la encuesta

                const cantidad = parseInt(prompt("¿Cuántas preguntas deseas crear? (mínimo 8):"));
                if (isNaN(cantidad) || cantidad < 8) {
                    console.log("Debes ingresar al menos 8 preguntas.");
                    break;
                }

                for (let i = 0; i < cantidad; i++) {
                    const texto = prompt(`Pregunta ${i + 1}:`);
                    const opcionesTexto = prompt("Opciones separadas por coma (ej: Coca-Cola, Fanta, Sprite)");
                    const opcionesArray = opcionesTexto.split(",").map(op => op.trim());

                    encuesta.push(crearPregunta(texto, opcionesArray));
                }

                console.log("Encuesta creada con éxito.");
                break;

            case "2":
                if (encuesta.length === 0) {
                    console.log("Primero debes crear una encuesta.");
                    break;
                }

                encuesta.forEach((pregunta, i) => {
                    console.log(`Pregunta ${i + 1}: ${pregunta.texto}`);
                    pregunta.opciones.forEach((opcion, index) => {
                        console.log(`  ${index + 1}. ${opcion}`);
                    });
                });

                const numPregunta = parseInt(prompt("¿En qué pregunta deseas votar? (número):")) - 1;
                const numOpcion = parseInt(prompt("¿Qué opción eliges? (número):")) - 1;

                encuesta[numPregunta] = votarEnPregunta(encuesta[numPregunta], numOpcion);
                break;

            case "3":
                if (encuesta.length === 0) {
                    console.log("No hay resultados porque no se ha creado una encuesta.");
                } else {
                    mostrarResultados(encuesta);
                }
                break;

            case "4":
                salir = true;
                console.log("¡Gracias por participar!");
                break;

            default:
                console.log("Opción no válida");
        }
    }
}

// Ejecutar el programa
iniciarEncuesta();
