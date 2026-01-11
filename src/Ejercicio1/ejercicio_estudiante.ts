// Mini Sistema de Gestión de Estudiantes
// Programa de consola que permite registrar,
// listar, buscar y procesar estudiantes.

// Importamos readline para poder leer datos
// ingresados por el usuario desde la consola
const readline = require("readline");

// Interfaces

// Interfaz que define la estructura
// que debe tener un estudiante
interface IEstudiante {
    id: number;        // Identificador único
    nombre: string;    // Nombre del estudiante
    edad: number;      // Edad
    carrera: string;   // Carrera que estudia
    activo: boolean;   // Estado (activo / inactivo)
    promedio: number;  // Promedio académico
}

// Clases

// Clase Estudiante que implementa la interfaz
// IEstudiante para asegurar la estructura
class Estudiante implements IEstudiante {
    constructor(
        public id: number,
        public nombre: string,
        public edad: number,
        public carrera: string,
        public activo: boolean,
        public promedio: number
    ) {}
}

// Clase que maneja toda la lógica del sistema
class SistemaEstudiantes {
    // Arreglo privado donde se almacenan los estudiantes
    private estudiantes: Estudiante[] = [];

    // Método para agregar un estudiante
    agregar(est: Estudiante): void {
        // Validar que el ID no esté repetido
        for (let e of this.estudiantes) {
            if (e.id === est.id) {
                console.log("ID repetido.");
                return;
            }
        }

        // Si no está repetido, se agrega al arreglo
        this.estudiantes.push(est);
        console.log("Estudiante agregado.");
    }

    // Mostrar todos los estudiantes registrados
    listar(): void {
        console.log("\nListado de estudiantes:");
        for (let e of this.estudiantes) {
            console.log(e);
        }
    }

    // Buscar un estudiante por su ID
    buscarPorId(id: number): Estudiante | null {
        for (let e of this.estudiantes) {
            if (e.id === id) {
                return e;
            }
        }
        return null; // Si no se encuentra
    }

    // Mostrar solo los estudiantes activos
    listarActivos(): void {
        console.log("\nEstudiantes activos:");
        for (let e of this.estudiantes) {
            if (e.activo) {
                console.log(e);
            }
        }
    }

    // Calcular y mostrar el promedio general del curso
    promedioGeneral(): void {
        let suma = 0;

        // Se suman los promedios de todos los estudiantes
        for (let e of this.estudiantes) {
            suma += e.promedio;
        }

        // Se calcula el promedio total
        let promedio = suma / this.estudiantes.length;
        console.log("\nPromedio general del curso:", promedio);
    }
}

// Configuración de consola

// Crear la interfaz de lectura desde la consola
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Función que permite hacer preguntas al usuario
// y esperar su respuesta de forma asíncrona
function preguntar(pregunta: string): Promise<string> {
    return new Promise(resolve => rl.question(pregunta, resolve));
}

// Ejecución del programa

async function ejecutar() {
    console.log("=== MINI SISTEMA DE GESTIÓN DE ESTUDIANTES ===");

    // Se crea una instancia del sistema
    const sistema = new SistemaEstudiantes();

    // Se solicitan los datos de 3 estudiantes
    for (let i = 1; i <= 3; i++) {
        console.log(`\nEstudiante ${i}`);

        const id = Number(await preguntar("ID: "));
        const nombre = await preguntar("Nombre: ");
        const edad = Number(await preguntar("Edad: "));
        const carrera = await preguntar("Carrera: ");
        const promedio = Number(await preguntar("Promedio: "));

        // Se crea el estudiante y se agrega al sistema
        sistema.agregar(
            new Estudiante(id, nombre, edad, carrera, true, promedio)
        );
    }

    // Listar todos los estudiantes
    sistema.listar();

    // Buscar un estudiante por ID
    const buscarId = Number(await preguntar("\nID a buscar: "));
    const encontrado = sistema.buscarPorId(buscarId);
    console.log(encontrado ? encontrado : "No encontrado");

    // Actualizar el promedio del estudiante encontrado
    const nuevoProm = Number(await preguntar("\nNuevo promedio: "));
    if (encontrado) {
        encontrado.promedio = nuevoProm;
    }

    // Cambiar el estado del estudiante a inactivo
    if (encontrado) {
        encontrado.activo = false;
        console.log("Estado cambiado a inactivo.");
    }

    // Mostrar solo estudiantes activos
    sistema.listarActivos();

    // Mostrar el promedio general del curso
    sistema.promedioGeneral();

    // Cerrar la lectura de consola
    rl.close();
}

// Ejecutar el programa
ejecutar();
