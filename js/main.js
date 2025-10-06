const dias = ["lunes","martes","miercoles","jueves","viernes"]

let horarios =[11, 13, 14, 16,18]

let profesor = ["Marcos Gimenez","Susana Fernandez","Gisella Paez","Martin Perez"]


function lengua () {
        let promocionable = true
console.log("La materia lengua se cursa los días: "+dias[4]+", en el horario de las "+horarios[3]+" hs, con el profesor: "+profesor[0] )
    if (promocionable === true){
        console.log("Lengua es promocionable")
    } else{
        console.log("Lengua no es promocionable")
    }
}

function matematicas (){
    console.log("La materia Matematicas se cursa los días: "+dias[0]+", en el horario de las "+horarios[1]+" hs, con el profesor: "+profesor[2])
    let promocionable = false
    if (promocionable === true){
        console.log("Matematicas es promocionable")
    } else{
        console.log("Matematicas no es promocionable")
    }
}

function ciencias (){
    console.log("La materia Ciencias se cursa los días: "+dias[2]+", en el horario de las "+horarios[4]+" hs, con el profesor: "+profesor[1])
    let promocionable = true
    if (promocionable === true){
        console.log("Ciencias es promocionable")
    } else{
        console.log("Ciencias no es promocionable")
    }
}

let consulta = parseInt(prompt("Ingrese su materia 1.Lengua 2.Matematicas 3.Ciencias 4.Salir"))
while(consulta !== 4){
    switch(consulta){
        case 1:
            lengua()
            break
        case 2:
            matematicas()
            break
        case 3:
            ciencias()
            break
        default:
            alert("Vuelva a escoger una opcion")
    }
    consulta = parseInt(prompt("Ingrese su materia 1.Lengua 2.Matematicas 3.Ciencias 4.Salir"))
}
alert ("Gracias vuelva pronto")


