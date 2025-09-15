//Realizado por Martin Stein(280739) y Maximo Greiver(290017)
let sistema = new Sistema();
let CargarLasPreguntas = prompt("¿Desea cargar preguntas?");

window.addEventListener("load", inicio);


function inicio() {

  document.getElementById("MenuDG").addEventListener("click", verPrimerPestana);
  document.getElementById("MenuGestion").addEventListener("click", verSegundaPestana);
  document.getElementById("MenuJugar").addEventListener("click", verTerceraPestana);

  verPrimerPestana();
  document
    .getElementById("idBotonAgregarTemas")
    .addEventListener("click", agregarTema);
  document
    .getElementById("idBotonAgregarPregunta")
    .addEventListener("click", agregarPregunta);
  document
    .getElementById("ordenCrecienteRadio")
    .addEventListener("click", cargarTabla);  
  document
    .getElementById("ordenDecrecienteRadio")
    .addEventListener("click", cargarTabla);
  document
    .getElementById("idEmpezarAJugar")
    .addEventListener("click", Ajugar);
  document
    .getElementById("botonAyuda")
    .addEventListener("click", pista)
  
  document
    .getElementById("botonSiguiente")
    .addEventListener("click", siguientePregunta )
  
  document
    .getElementById("botonTerminar")
    .addEventListener("click", tuPuntajeTotal)

    if ((CargarLasPreguntas.toUpperCase() === "SI")) {
      cargarPreguntasEnSistema(preguntas);
      verPrimerPestana();
    } else if ((CargarLasPreguntas.toUpperCase() === "NO")) {
      verPrimerPestana();
    } else {
      CargarLasPreguntas
    }
}

function cargarPreguntasEnSistema(preguntas) {
    for (let i = 0; i < preguntas.length; i++) {
      let pregunta= preguntas[i]
      let tema = pregunta.tema;
      if (!sistema.estaTema(tema.nombre)){
        sistema.agregarTema(tema)
      }
      sistema.agregarPregunta(pregunta)
    } 
  actualizarTemas()
  cargarTabla()
}

function ocultar (clase) {
  let elementos = document.getElementsByClassName(clase);
  for (let i = 0; i < elementos.length; i++) {
    elementos[i].style.display = "none";
  }
}

function mostrar(clase) {
  let elementos = document.getElementsByClassName(clase);
  for (let i = 0; i < elementos.length; i++) {
    elementos[i].style.display = "block";
  }
}

function verPrimerPestana() {
  mostrar("S-DescripcionGeneral");
  ocultar("S-GTyP");
  ocultar("S-InicioJugar");
  ocultar("S-Jugar");
  terminar()
}

function verSegundaPestana() {
  ocultar("S-DescripcionGeneral");
  mostrar("S-GTyP");
  ocultar("S-InicioJugar");
  ocultar("S-Jugar");
  terminar()
}

function verTerceraPestana() {
  ocultar("S-DescripcionGeneral");
  ocultar("S-GTyP");
  mostrar("S-InicioJugar");
  ocultar("S-Jugar");
}

function verPestanaJugar() {
  ocultar("S-DescripcionGeneral");
  ocultar("S-GTyP");
  mostrar("S-Jugar");
  mostrar("S-InicioJugar");
}

function agregarTema() {
  let form1 = document.getElementById("idFormAltaTemas");
  if (form1.reportValidity()) {
    let nombre = document.getElementById("idNombre").value;
    let descripcion = document.getElementById("idDescripcion").value;
    let nuevoTema = new Tema(nombre, descripcion)
    if (!sistema.estaTema(nombre)) {
      sistema.agregarTema(nuevoTema);
      form1.reset();
      actualizarTemas();
    } else {
      alert("Este tema ya fue ingresado");
    }
  }
}

function actualizarTemas(){
  cargarTemas();
  cargarTemasSP();
  cargarComboJugar();
  promedio();
}

function cargarTemas() {
  let todosT = sistema.darTodosTemas(); 

  let comboTemas1 = document.getElementById("idSelectorTema");
  comboTemas1.innerHTML = "";

  
  let listaTemas = document.getElementById("idListaDeTemas");
  listaTemas.innerHTML = "";

  for (let elem of todosT) {

    let nodoS1 = document.createElement("option");
    let nodoTextoS1 = document.createTextNode(elem.nombre);
    nodoS1.appendChild(nodoTextoS1);
    comboTemas1.appendChild(nodoS1);

    
    let nodoL = document.createElement("li");
    let nodoTextoL = document.createTextNode(elem.nombre + " : " +elem.descripcion);
    nodoL.appendChild(nodoTextoL);
    listaTemas.appendChild(nodoL);

  }
  let spanTemas = document.getElementById("spanTTemas");
  spanTemas.textContent = todosT.length;
  
}

function cargarTemasSP(){
  let temasSin = sistema.temasSinPreguntas() //array
  let listaTemasSP =  document.getElementById("idListaTemasSP")
  listaTemasSP.innerHTML = ""

  for (let elem of temasSin){
    let nodo = document.createElement("li");
    let nodoTexto = document.createTextNode(elem.toString());
    nodo.appendChild(nodoTexto);
    listaTemasSP.appendChild(nodo);
  }
  if (temasSin.length == 0){
    let nodoV = document.createElement("li");
    let nodoTextoV = document.createTextNode("Sin datos");
    nodoV.appendChild(nodoTextoV);
    listaTemasSP.appendChild(nodoV);
  }
}

function cargarComboJugar(){

  let temasCon = sistema.temasConPreguntas() // es un array
  let comboTemas2 = document.getElementById("idTemaJugar");
  comboTemas2.innerHTML = "";

  for (let elem of temasCon){
    let nodoS2 = document.createElement("option");
    let nodoTextoS2 = document.createTextNode(elem.nombre);
    nodoS2.appendChild(nodoTextoS2);
    comboTemas2.appendChild(nodoS2);
  }
}

function promedio(){
  let spanPromedio = document.getElementById("promedioTP");
  let temas = sistema.darTodosTemas()
  let preguntas= sistema.darTodasPreguntas()
  let promedio = preguntas.length / temas.length
  spanPromedio.textContent = promedio.toFixed(2);
}

function agregarPregunta() {
  let form2 = document.getElementById("idFormAltaPregunta");
  if (form2.reportValidity()) {
    let nombre = document.getElementById("idSelectorTema").value;
    let nivel = parseInt(document.getElementById("idNivel").value);
    let texto = document.getElementById("idTextopregunta").value;
    let respuestaCorrecta = document.getElementById("idTextoRespuestaCorrecta").value;
    let respuestasIncorrectas = document.getElementById("idTextoRespuestaIncorrecta").value; 
    let objetoTema= sistema.obtenerTemaPorNombre(nombre)//
    let preguntaingresada = (new Pregunta(objetoTema , nivel, texto, respuestaCorrecta, respuestasIncorrectas))
    if (preguntaingresada.respuestasDuplicadas()){
      alert("Las respuestas incorrectas no pueden estar duplicadas o incluiste la respuesta correcta en las incorrectas.")
    }
    else if ((!sistema.estaPregunta(texto))){
      sistema.agregarPregunta(preguntaingresada);
      form2.reset();
      cargarTabla();
      actualizarTemas()
    } else {
      alert("Esta pregunta ya fue ingresada");
    }
  }
}

let colorMap = new Map();
let colorIndex = 0;
let colorPalette = [
  "#FFFE14",
  "#E6E67A", 
  "#FFFFB8", 
  "#EBC34D", 
  "#EBA120", 
  "#C27C02", 
  "#955F00", 
  "#634003"  
  
];

function getColorForTema(tema) {
  if (!colorMap.has(tema)) {
    let color = colorPalette[colorIndex % colorPalette.length];
    colorMap.set(tema, color);
    colorIndex++;
  }
  return colorMap.get(tema);
}

function cargarTabla() {

  let tbody = document.getElementById("idTbody");
  tbody.innerHTML = "";
  let preguntas= sistema.darTodasPreguntas();

  if (document.getElementById("ordenCrecienteRadio").checked){
    preguntas= Creciente()
  } else if (document.getElementById("ordenDecrecienteRadio").checked){
    preguntas= Decreciente()
  } else{
    preguntas = sistema.darTodasPreguntas()
  }

  if (preguntas.length > 0) {
    for (let elem of preguntas) {
      let fila = tbody.insertRow();
      let celda1 = fila.insertCell();
      celda1.innerHTML = elem.tema.nombre;
      let celda2 = fila.insertCell();
      celda2.innerHTML = elem.nivel;
      let celda3 = fila.insertCell();
      celda3.innerHTML = elem.texto;
      let celda4 = fila.insertCell();
      celda4.innerHTML = elem.respuestaCorrecta;
      let celda5 = fila.insertCell();
      celda5.innerHTML = elem.respuestasIncorrectas;

      let color = getColorForTema(elem.tema.nombre);
      fila.style.backgroundColor = color;
    }

    let spanTemas = document.getElementById("spanTPreguntas");
    spanTemas.textContent = preguntas.length;
  } 
    else {
    tbody.innerHTML = "";
    spanTemas.textContent = 0;
  } 
}

function Creciente(){
  let preguntas = sistema.darTodasPreguntas();
  if (document.getElementById("ordenCrecienteRadio").checked) {
    return preguntas.sort(function (a,b) {
      return sistema.ordenTemaCreciente(a,b)
    })
  }
}

function Decreciente(){
  let preguntas = sistema.darTodasPreguntas()
  if (document.getElementById("ordenDecrecienteRadio").checked) {
    return preguntas.sort(function(a,b) {
      return sistema.ordenTemaDecreciente(a,b)
    });
  }
}

let preguntasRestantes=[]
let puntaje = 0
let max=0

function Ajugar(){
  let form3 = document.getElementById("idFormJugar");
  if (form3.reportValidity()) {

    verPestanaJugar()

    document.getElementById("idEmpezarAJugar").style.display= "none"
    let textoTemaSeleccionado = document.getElementById("idTemaJugar").value;
    let nivelSeleccionado = parseInt(document.getElementById("idNivelJugar").value);
    let botonSiguiente=  document.getElementById("botonSiguiente")

    preguntasRestantes = sistema.buscarPreguntas(textoTemaSeleccionado, nivelSeleccionado); // ya me lo devuelve desordenado
    

    let textoPregunta = document.getElementById("idTexto-De-Pregunta");
    textoPregunta.innerHTML="";

    mostrarPregunta();
    cargarRespuestas();
    actualizarPuntajes(puntaje);

    if (preguntasRestantes.length === 1 ){
      botonSiguiente.disabled = true;
    } else  if (preguntasRestantes.length > 1) {
        botonSiguiente.disabled = false;
        preguntasRestantes.shift()
    } else {
      terminar()
    }
  }
}

function mostrarPregunta(){
  let textoPregunta = document.getElementById("idTexto-De-Pregunta");
  let textoTemaSeleccionado = document.getElementById("idTemaJugar").value;

  if (preguntasRestantes.length > 0 ){
    textoPregunta.innerHTML = preguntasRestantes[0].texto;
    let color=getColorForTema(textoTemaSeleccionado)
    textoPregunta.style.backgroundColor= color
    document.getElementById("idTemaJugar").disabled = true;
    document.getElementById("idNivelJugar").disabled = true;
    document.getElementById("idEmpezarAJugar").disabled = true;
  } else{
    alert("No hay pregunta para el tema y nivel seleccionados")
    terminar()
  }

}


function cargarRespuestas() {
  let juntos= document.getElementById("Juntos")
  let respuestas = sistema.darRespuestas(preguntasRestantes[0].texto) // ya me las desordena en la clase
  juntos.innerHTML= ""
  let respuesta=""

  for (let i=0;i< respuestas.length; i++) {
    respuesta = respuestas[i];
    let boton = document.createElement("input")
    boton.type= "button"
    boton.value= respuesta
    boton.className= "respuestasNuevas"
    boton.style.backgroundColor= getColorForTema(preguntasRestantes[0].tema.nombre);

    (function (resp, pregunta){
      boton.addEventListener("click", function(){
        verificarRespuesta(resp,pregunta,boton);
      });
    })(respuesta, preguntasRestantes[0]) 

    juntos.appendChild(boton)
  }
}

function verificarRespuesta(respuesta, pregunta, boton){
  let botones = document.getElementsByClassName("respuestasNuevas");
  let audioCorrecto= document.getElementById("audioCorrecto")
  let audioIncorrecto= document.getElementById("audioIncorrecto")
  let respuestaC= pregunta.respuestaCorrecta
  
  if ( respuesta === respuestaC){
    boton.style.backgroundColor= 'green';
    audioCorrecto.play();
    puntaje= puntaje + 10;
    actualizarPuntajes(puntaje)
    for (let i = 0; i < botones.length; i++) {
      botones[i].disabled=true;
    }
  } else{
    boton.style.backgroundColor= 'red';
    audioIncorrecto.play();
    puntaje= puntaje -1;
    actualizarPuntajes(puntaje)
  }
}


function siguientePregunta(){
  actualizarPuntajes(puntaje)
  let textoPregunta = document.getElementById("idTexto-De-Pregunta");
  if (preguntasRestantes.length > 0) {
    textoPregunta.textContent = preguntasRestantes[0].texto;
    cargarRespuestas()
  
    preguntasRestantes.shift(); 
    
    if (preguntasRestantes.length === 0) { // Después de mostrar la siguiente pregunta, verificar si quedan más
      document.getElementById("botonSiguiente").disabled = true;
    }
  } else {
    terminar();
  }
}
  

function tuPuntajeTotal(){
  alert(" El puntaje total de la partida es " + puntaje )
  terminar()
}

function terminar(){
  
  document.getElementById("idTemaJugar").disabled = false;
  document.getElementById("idNivelJugar").disabled = false;
  document.getElementById("idEmpezarAJugar").disabled = false;
  document.getElementById("botonSiguiente").disabled = true;
  document.getElementById("idEmpezarAJugar").style.display = "inline-block";
  let textoPregunta = document.getElementById("idTexto-De-Pregunta");
  textoPregunta.innerHTML=""
  let juntos = document.getElementById("Juntos");
  juntos.innerHTML = ""
  preguntasRestantes=[];
  ocultar("S-Jugar")
  puntaje=0;
  
}

function pista(){
  let preguntaTexto= document.getElementById("idTexto-De-Pregunta").textContent;
  let todas= sistema.darTodasPreguntas();
  let letra = "";

  for (let elem of todas){
    if (elem.texto === preguntaTexto){
      letra = elem.respuestaCorrecta.charAt(0)
    }
  }
  if (letra !== "") {
    alert("La respuesta correcta empieza con... " + letra);
  }
}

function actualizarPuntajes(puntaje) {
  let spanPuntaje = document.getElementById("spanPuntaje");
  spanPuntaje.textContent = puntaje
  let spanPuntajeMax = document.getElementById("spanPuntajeMax");
  spanPuntajeMax.textContent = ""
  if (puntaje > max){
    max = puntaje
    spanPuntajeMax.textContent = max
  }
}