"use strict";

// Esto es generado por TypeScript para manejar los módulos
Object.defineProperty(exports, "__esModule", { value: true });

// Importamos readline para poder leer datos desde la consola
var readline = require("readline");

// Clase Estudiante
// Representa a un estudiante con sus datos básicos
var Estudiante = /** @class */ (function () {
    function Estudiante(id, nombre, edad, carrera, activo, promedio) {
        // Asignamos los valores recibidos al objeto
        this.id = id;
        this.nombre = nombre;
        this.edad = edad;
        this.carrera = carrera;
        this.activo = activo;
        this.promedio = promedio;
    }
    return Estudiante;
}());

// Clase SistemaEstudiantes
// Maneja todas las operaciones del sistema
var SistemaEstudiantes = /** @class */ (function () {
    function SistemaEstudiantes() {
        // Arreglo donde se guardan los estudiantes
        this.estudiantes = [];
    }

    // Método para agregar un estudiante
    SistemaEstudiantes.prototype.agregar = function (est) {
        this.estudiantes.push(est);
        console.log("Estudiante agregado.");
    };

    // Método para listar todos los estudiantes
    SistemaEstudiantes.prototype.listar = function () {
        console.log("\nListado de estudiantes:");
        this.estudiantes.forEach(function (e) {
            console.log(e);
        });
    };

    // Busca un estudiante por su ID
    SistemaEstudiantes.prototype.buscarPorId = function (id) {
        return this.estudiantes.find(function (e) {
            return e.id === id;
        }) || null;
    };

    // Lista solo los estudiantes activos
    SistemaEstudiantes.prototype.listarActivos = function () {
        console.log("\nEstudiantes activos:");
        this.estudiantes
            .filter(function (e) { return e.activo; })
            .forEach(function (e) {
                console.log(e);
            });
    };

    // Calcula y muestra el promedio general del curso
    SistemaEstudiantes.prototype.promedioGeneral = function () {
        var suma = this.estudiantes.reduce(function (a, b) {
            return a + b.promedio;
        }, 0);
        console.log("\nPromedio general:", suma / this.estudiantes.length);
    };

    return SistemaEstudiantes;
}());

// Configuración de readline
// Permite ingresar datos por consola
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Función para hacer preguntas en consola y esperar respuesta
function preguntar(p) {
    return new Promise(function (r) {
        return rl.question(p, r);
    });
}

// Función principal del programa
async function ejecutar() {
    console.log("=== MINI SISTEMA DE GESTIÓN DE ESTUDIANTES ===");

    // Creamos el sistema
    var sistema = new SistemaEstudiantes();

    // Ingresamos 3 estudiantes desde consola
    for (var i = 1; i <= 3; i++) {
        console.log("\nEstudiante " + i);

        var id = Number(await preguntar("ID: "));
        var nombre = await preguntar("Nombre: ");
        var edad = Number(await preguntar("Edad: "));
        var carrera = await preguntar("Carrera: ");
        var promedio = Number(await preguntar("Promedio: "));

        sistema.agregar(
            new Estudiante(id, nombre, edad, carrera, true, promedio)
        );
    }

    // Mostramos todos los estudiantes
    sistema.listar();

    // Buscamos un estudiante por ID
    var buscarId = Number(await preguntar("\nID a buscar: "));
    var est = sistema.buscarPorId(buscarId);
    console.log(est || "No encontrado");

    // Si existe, se actualiza el promedio y se cambia a inactivo
    if (est) {
        var nuevo = Number(await preguntar("\nNuevo promedio: "));
        est.promedio = nuevo;
        est.activo = false;
        console.log("Promedio actualizado y estado cambiado a inactivo.");
    }

    // Mostramos solo los estudiantes activos
    sistema.listarActivos();

    // Mostramos el promedio general del curso
    sistema.promedioGeneral();

    // Cerramos la consola
    rl.close();
}

// Ejecutamos el programa
ejecutar();
