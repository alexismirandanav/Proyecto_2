class Pregunta {
    constructor(texto, opciones) {
        this.texto = texto;
        this.opciones = opciones;
        this.votos = new Array(opciones.length).fill(0);
    }

    votar(indiceOpcion) {
        if (indiceOpcion >= 0 && indiceOpcion < this.votos.length) {
            this.votos[indiceOpcion]++;
        } else {
            console.log("Opción inválida");
        }
    }

    mostrarResultados() {
        console.log(`Pregunta: ${this.texto}`);
        this.opciones.forEach((opcion, index) => {
            console.log(`  ${index + 1}. ${opcion}: ${this.votos[index]} votos`);
        });
    }

    mostrarOpciones() {
        console.log(`Pregunta: ${this.texto}`);
        this.opciones.forEach((opcion, index) => {
            console.log(`  ${index + 1}. ${opcion}`);
        });
    }
}

class Encuesta {
    constructor() {
        this.preguntas = [];
    }

    agregarPregunta(texto, opciones) {
        const pregunta = new Pregunta(texto, opciones);
        this.preguntas.push(pregunta);
    }

    votar(numPregunta, numOpcion) {
        if (numPregunta >= 0 && numPregunta < this.preguntas.length) {
            this.preguntas[numPregunta].votar(numOpcion);
        } else {
            console.log("Pregunta inválida");
        }
    }

    mostrarResultados() {
        this.preguntas.forEach((pregunta, index) => {
            console.log(`Pregunta ${index + 1}:`);
            pregunta.mostrarResultados();
        });
    }

    mostrarOpciones() {
        this.preguntas.forEach((pregunta, index) => {
            console.log(`Pregunta ${index + 1}:`);
            pregunta.mostrarOpciones();
        });
    }
}

// Función principal
function iniciarEncuesta() {
    const encuesta = new Encuesta();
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
                encuesta.preguntas = []; // Reinicia la encuesta

                const cantidad = parseInt(prompt("¿Cuántas preguntas deseas crear? (mínimo 8):"));
                if (isNaN(cantidad) || cantidad < 8) {
                    console.log("Debes ingresar al menos 8 preguntas.");
                    break;
                }

                for (let i = 0; i < cantidad; i++) {
                    const texto = prompt(`Pregunta ${i + 1}:`);
                    const opcionesTexto = prompt("Opciones separadas por coma (ej: Coca-Cola, Fanta, Sprite)");
                    const opcionesArray = opcionesTexto.split(",").map(op => op.trim());

                    encuesta.agregarPregunta(texto, opcionesArray);
                }

                console.log("Encuesta creada con éxito.");
                break;

            case "2":
                if (encuesta.preguntas.length === 0) {
                    console.log("Primero debes crear una encuesta.");
                    break;
                }

                encuesta.mostrarOpciones();

                const numPregunta = parseInt(prompt("¿En qué pregunta deseas votar? (número):")) - 1;
                const numOpcion = parseInt(prompt("¿Qué opción eliges? (número):")) - 1;

                encuesta.votar(numPregunta, numOpcion);
                break;

            case "3":
                if (encuesta.preguntas.length === 0) {
                    console.log("No hay resultados porque no se ha creado una encuesta.");
                } else {
                    encuesta.mostrarResultados();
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
