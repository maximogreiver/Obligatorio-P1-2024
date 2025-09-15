//Realizado por Martin Stein(280739) y Maximo Greiver(290017)
class Sistema{
    constructor (){ //se pueden sacar creo
        this.listaTemas=[]
        this.listaPreguntas=[]

    }

    obtenerTemaPorNombre(nombreTema){
        for (let i=0; i<this.listaTemas.length; i++){
            if (nombreTema === this.listaTemas[i].nombre){
                return this.listaTemas[i]
            }
        }
    }

    agregarTema(tema){
        if (!this.estaTema(tema.nombre)){
            this.listaTemas.push(tema)
        }
    }

    estaTema(nombreTema){
        let esta=false
        for (let i=0; i<this.listaTemas.length; i++){
            if(this.listaTemas[i].nombre == nombreTema){
                esta= true
            }
        }
        return esta
    }

    agregarPregunta(pregunta){
        if (!this.estaPregunta(pregunta.texto)){
            this.listaPreguntas.push(pregunta)
            console.log("Pregunta agregada exitosamente.");
        }
    }

    estaPregunta(textoPregunta){
        let esta = false
        for (let i=0; i<this.listaPreguntas.length; i++){
            if(this.listaPreguntas[i].texto == textoPregunta){
                esta= true
            }
        }
        return esta
    }


    darTodosTemas(){
        return this.listaTemas;
    }

    darTodasPreguntas(){
        return this.listaPreguntas;
    }
    
    ordenTemaCreciente(a,b){
       let temaComparacion=  a.tema.nombre.localeCompare(b.tema.nombre)
       if (temaComparacion ===0){
        return a.nivel - b.nivel;
       }
       return temaComparacion
    }

    ordenTemaDecreciente(a,b){
        let temaComparacion= b.tema.nombre.localeCompare(a.tema.nombre)
        if (temaComparacion ===0){
         return a.nivel - b.nivel;
        }
        return temaComparacion
    }


    buscarPreguntas (textotema,nivel){
        let encontradas= []
        for (let i=0;i< this.listaPreguntas.length;i++){
            if ((this.listaPreguntas[i].tema.nombre === textotema) && (this.listaPreguntas[i].nivel == nivel)){
                encontradas.push(this.listaPreguntas[i])
            }

        }
        return encontradas.sort(function(){
            return Math.random() - 0.5;
          });
       // return encontradas 
    }

    temasSinPreguntas(){//revisar
        let temasSin=[]
        for ( let t of this.listaTemas){
          let esta = false
          for ( let p of this.listaPreguntas){
            if (t == p.tema){
              esta = true
            }
          }
          if (!esta){
            temasSin.push(t)
          } 
        }
        return temasSin
    }

    temasConPreguntas(){
        let temasCon=[]
        for ( let t of this.listaTemas ){
          let esta = false
          for ( let p of this.listaPreguntas){
            if (t === p.tema){ 
              esta = true
            }
          }
          if (esta){
            temasCon.push( t )
          } 
        }
        
        return temasCon
    }

    darRespuestas(textoPregunta){
        let respuestas=[]
        for (let i=0;i< this.listaPreguntas.length;i++){
            if (textoPregunta === this.listaPreguntas[i].texto ){
                respuestas.push(this.listaPreguntas[i].respuestaCorrecta)
                respuestas= respuestas.concat(this.listaPreguntas[i].respuestasIncorrectas)
            }
        }
        return respuestas.sort(function(){
            return Math.random() - 0.5;
          });
        
    }
}

class Tema{
    constructor(nombre,descripcion){
        this.nombre=nombre
        this.descripcion=descripcion
       
    }

    toString(){
        return this.nombre + " : " + this.descripcion
    }

    compararCon(otro){
        return this.nombre.localeCompare(otro.nombre)
    }
}

class Pregunta{
    constructor(tema,nivel,texto,respuestaCorrecta,respuestasIncorrectas){
        this.tema= tema
        this.nivel=nivel
        this.texto=texto
        this.respuestaCorrecta=respuestaCorrecta
        this.respuestasIncorrectas= respuestasIncorrectas.split(",")
    
    }

    toString(){
        return this.tema + " ; " + this.nivel + " ; " + this.pregunta + " ; " + this.respuestaCorrecta + " ; " +this.respuestasIncorrectas
    }

    respuestasDuplicadas(){
        let esta= false
        if (this.respuestasIncorrectas.includes(this.respuestaCorrecta)){
            esta= true
        }
        
        for (let i = 0; i < this.respuestasIncorrectas.length && !esta; i++) {
            for (let j = i+1; j < this.respuestasIncorrectas.length; j++){
                if( this.respuestasIncorrectas[i] == this.respuestasIncorrectas[j]){
                    esta= true
                }
            }    
        }
       
        return esta
    }
}