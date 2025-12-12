const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let estudiantes = [];


function registrarEstudiante(nombre, edad, nota) {
  estudiantes.push({
    nombre,
    edad: parseInt(edad),
    nota: parseFloat(nota)
  });
}

function mostrarListado() {
  console.log("\n📋 LISTADO GENERAL DE ESTUDIANTES:");
  estudiantes.forEach((e, i) => {
    console.log(`${i + 1}. ${e.nombre} | Edad: ${e.edad} | Nota: ${e.nota}`);
  });
}


function calcularPromedios() {
  if (estudiantes.length === 0) {
    console.log("No hay estudiantes registrados.");
    return;
  }

  let sumaNotas = 0;
  let aprobados = 0;
  let reprobados = 0;

  estudiantes.forEach(e => {
    sumaNotas += e.nota;
    if (e.nota >= 6) aprobados++;
    else reprobados++;
  });

  let promedio = sumaNotas / estudiantes.length;

  console.log("\n📊 RESULTADOS:");
  console.log("Promedio general:", promedio.toFixed(2));
  console.log("Aprobados:", aprobados);
  console.log("Reprobados:", reprobados);
}


function buscarPorNombre(nombreBuscado) {
  const encontrado = estudiantes.find(
    e => e.nombre.toLowerCase() === nombreBuscado.toLowerCase()
  );

  if (encontrado) {
    console.log(`\n🔍 Estudiante encontrado:`);
    console.log(`Nombre: ${encontrado.nombre}`);
    console.log(`Edad: ${encontrado.edad}`);
    console.log(`Nota: ${encontrado.nota}`);
  } else {
    console.log(`\n❌ No se encontró el estudiante "${nombreBuscado}".`);
  }
}


function mostrarMenu() {
  console.log(`
=============================
  SISTEMA DE ESTUDIANTES
=============================
1. Registrar estudiante
2. Mostrar listado general
3. Calcular promedio y aprobacion
4. Buscar estudiante por nombre
5. Salir
`);
}

function iniciarMenu() {
  mostrarMenu();

  rl.question("Seleccione una opcion: ", (opcion) => {

    switch (opcion) {

      case "1":
        rl.question("Nombre: ", (nombre) => {
          rl.question("Edad: ", (edad) => {
            rl.question("Nota: ", (nota) => {
              registrarEstudiante(nombre, edad, nota);
              console.log("\n✔ Estudiante registrado correctamente.\n");
              iniciarMenu();
            });
          });
        });
        break;

      case "2":
        mostrarListado();
        iniciarMenu();
        break;

      case "3":
        calcularPromedios();
        iniciarMenu();
        break;

      case "4":
        rl.question("Ingrese el nombre a buscar: ", (nombreBuscado) => {
          buscarPorNombre(nombreBuscado);
          iniciarMenu();
        });
        break;

      case "5":
        console.log("Saliendo del sistema");
        rl.close();
        break;

      default:
        console.log("Opcion no valida. Intente de nuevo.\n");
        iniciarMenu();
        break;
    }
  });
}

iniciarMenu();