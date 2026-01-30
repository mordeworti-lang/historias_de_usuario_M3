"use strict";

const inputNota = document.getElementById('inputNota');
const btnAgregar = document.getElementById('btnAgregar');
const listaNotas = document.getElementById('listaNotas');
const btnLimpiarTodo = document.getElementById('btnLimpiarTodo');
const contadorNotas = document.getElementById('contadorNotas');
const emptyState = document.getElementById('emptyState');

let notasArray =   [];

const storageKey = "notas";

function cargarNotasDesdeStorage () {
    try{
        const notasGuardadas = localStorage.getItem(storageKey);

        if (notasGuardadas){
            notasArray = JSON.parse(notasGuardadas);

            notasArray.forEach((nota) => {
                renderizarNota(nota, false);
            });
            actualizarContador();
            actualizarEmptyState();
        } else {
            console.log("  No hay notas guardadas en Local Storage"); 
        }
        
    } catch (error) {
        console.error("Error al cargar notas desde Local Storage:", error);
    }
}

function guardarNotaEnStorage() {
   try{
        localStorage.setItem(storageKey, JSON.stringify(notasArray));

   } catch (error) {
        console.error("Error al guardar nota en Local Storage:", error);
   }
}

function validarInput() {
    const valorInput = inputNota.value.trim(); // Obtener el valor correcto del input y eliminar espacios
    if (valorInput === "") {
        alert("Por favor, escribe una nota antes de agregar");
        inputNota.focus(); // Poner el foco en el input para que el usuario pueda escribir
        return false;
    }
    return true;
}

function renderizarNota(textoNota, guardarEnStorage = true) {
    const li = document.createElement('li');
    li.className = "list-group-item list-group-item-action d-flex justify-content-between align-items-center";

    const spanTexto = document.createElement('span');
    spanTexto.textContent = textoNota;
    spanTexto.className = "fw-medium";

    const btnEliminar = document.createElement('button');
    btnEliminar.className = "btn btn-danger btn-sm";
    btnEliminar.innerHTML = '<i class="bi bi-trash"></i> Eliminar';


    btnEliminar.addEventListener('click', () => {
        eliminarNota(li, textoNota);
    })

    li.appendChild(spanTexto);
    li.appendChild(btnEliminar);

    listaNotas.appendChild(li);
    
    if(guardarEnStorage) {
        notasArray.push(textoNota)
        guardarNotaEnStorage();
    }
}

function agregarNota(){
    if(!validarInput()){
        return;
    }
    const textoNota = inputNota.value.trim();
    renderizarNota(textoNota);
    inputNota.value = "";
    inputNota.focus();

    actualizarContador();
    actualizarEmptyState();
}

function eliminarNota(elementoLi, textoNota) {
   listaNotas.removeChild(elementoLi);
   const indice = notasArray.indexOf(textoNota);
   if(indice > -1){
    notasArray.splice(indice, 1);
    guardarNotaEnStorage();
    }
    actualizarContador();
    actualizarEmptyState();
}

function eliminarTodasLasNotas(){
    if(notasArray.length === 0){
        alert(" no hay notas para eliminar");
        return;
    }
    const confirmarEliminar = confirm(" estas seguro de eliminar todas las notas?");
    
    if(confirmarEliminar){
       notasArray = [];
        const notasActuales = listaNotas.querySelectorAll(".list-group-item-action")
        notasActuales.forEach((nota) => {
        listaNotas.removeChild(nota);
        })
        guardarNotaEnStorage();
        actualizarContador();
        actualizarEmptyState();
    }
}

function actualizarContador(){
    contadorNotas.textContent = notasArray.length;
}

function actualizarEmptyState(){
    emptyState.style.display =
    notasArray.length === 0 ? "block" : "none";
}



btnAgregar.addEventListener("click", agregarNota);

inputNota.addEventListener("keydown", (event) => {
    if(event.key==="Enter"){
        agregarNota();
    }
})
btnLimpiarTodo.addEventListener("click", eliminarTodasLasNotas);

function inicializarApp(){
    cargarNotasDesdeStorage();
    inputNota.focus();
}
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializarApp);
} else {
    inicializarApp();
}