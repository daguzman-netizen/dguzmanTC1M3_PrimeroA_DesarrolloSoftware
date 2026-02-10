"use strict";
const readline = require("readline");

interface IEstudiante {
    id: number;
    nombre: string;
    edad: number;
    carrera: string;
    activo: boolean;
    promedio: number;
}

interface IResultado<T> {
    ok: boolean;
    mensaje: string;
    data?: T;
}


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

class SistemaEstudiantes {
    private estudiantes: Estudiante[] = [];

    agregar(est: Estudiante): IResultado<Estudiante> {
        for (let e of this.estudiantes) {
            if (e.id === est.id) {
                return { ok: false, mensaje: "ID repetido." };
            }
        }

        if (est.edad < 15 || est.edad > 80) {
            return { ok: false, mensaje: "Edad inválida (15 a 80)." };
        }

        if (est.promedio < 0 || est.promedio > 10) {
            return { ok: false, mensaje: "Promedio inválido (0 a 10)." };
        }

        this.estudiantes.push(est);
        return { ok: true, mensaje: "Estudiante agregado.", data: est };
    }

    listar(): Estudiante[] {
        return this.estudiantes;
    }

    buscarPorId(id: number): IResultado<Estudiante> {
        for (let e of this.estudiantes) {
            if (e.id === id) {
                return { ok: true, mensaje: "Estudiante encontrado.", data: e };
            }
        }
        return { ok: false, mensaje: "Estudiante no encontrado." };
    }

    actualizarPromedio(id: number, nuevoPromedio: number): IResultado<Estudiante> {
        if (nuevoPromedio < 0 || nuevoPromedio > 10) {
            return { ok: false, mensaje: "Promedio inválido." };
        }

        const res = this.buscarPorId(id);
        if (!res.ok) return res;

        res.data!.promedio = nuevoPromedio;
        return { ok: true, mensaje: "Promedio actualizado.", data: res.data! };
    }

    cambiarEstado(id: number, activo: boolean): IResultado<Estudiante> {
        const res = this.buscarPorId(id);
        if (!res.ok) return res;

        res.data!.activo = activo;
        return { ok: true, mensaje: "Estado actualizado.", data: res.data! };
    }

    listarActivos(): Estudiante[] {
        const activos: Estudiante[] = [];
        for (let e of this.estudiantes) {
            if (e.activo) activos.push(e);
        }
        return activos;
    }

    promedioGeneral(): number {
        let suma = 0;
        for (let e of this.estudiantes) {
            suma += e.promedio;
        }
        return this.estudiantes.length > 0 ? suma / this.estudiantes.length : 0;
    }
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function preguntar(p: string): Promise<string> {
    return new Promise(resolve => rl.question(p, resolve));
}

async function leerNumero(
    texto: string,
    min?: number,
    max?: number
): Promise<number> {
    while (true) {
        const valor = Number(await preguntar(texto));

        if (isNaN(valor)) {
            console.log("Debe ingresar un número.");
            continue;
        }

        if (min !== undefined && valor < min) {
            console.log("El valor debe ser >= menor o igual.");
            continue;
        }

        if (max !== undefined && valor > max) {
            console.log("El valor debe ser <= mayor o igual.");
            continue;
        }

        return valor;
    }
}

async function leerIdExistente(
    sistema: SistemaEstudiantes
): Promise<number> {
    while (true) {
        const id = await leerNumero("ID del estudiante: ");
        const res = sistema.buscarPorId(id);

        if (!res.ok) {
            console.log("Estudiante no encontrado. Intente nuevamente.");
            continue;
        }

        return id;
    }
}

function mostrarMenu(): void {
    console.log(`
MENÚ DEL SISTEMA 
1. Agregar estudiantes
2. Listar todos
3. Buscar por ID
4. Actualizar promedio
5. Cambiar estado a inactivo
6. Listar activos
7. Promedio general
`);
}

async function ejecutarDemo(sistema: SistemaEstudiantes): Promise<void> {
    console.log("MINI SISTEMA DE GESTIÓN DE ESTUDIANTES");

    for (let i = 1; i <= 3; i++) {
        console.log("Estudiante: ");

        const id = await leerNumero("ID: ");
        const nombre = await preguntar("Nombre: ");
        const edad = await leerNumero("Edad: ", 15, 80);
        const carrera = await preguntar("Carrera: ");
        const promedio = await leerNumero("Promedio: ", 0, 10);

        const res = sistema.agregar(
            new Estudiante(id, nombre, edad, carrera, true, promedio)
        );

        console.log(res.mensaje);
        if (!res.ok) i--;
    }

    console.log("Listado de estudiantes:");
    console.log(sistema.listar());

    console.log("Buscar estudiante");
    const idValido = await leerIdExistente(sistema);
    const encontrado = sistema.buscarPorId(idValido);
    console.log(encontrado.data);

    const nuevoProm = await leerNumero("Nuevo promedio: ", 0, 10);
    console.log(sistema.actualizarPromedio(idValido, nuevoProm).mensaje);

    console.log(sistema.cambiarEstado(idValido, false).mensaje);

    console.log("Estudiantes activos:");
    console.log(sistema.listarActivos());

    console.log("Promedio general del curso:");
    console.log(sistema.promedioGeneral());

    rl.close();
}

async function main() {
    const sistema = new SistemaEstudiantes();
    mostrarMenu();
    await ejecutarDemo(sistema);
}

main();
