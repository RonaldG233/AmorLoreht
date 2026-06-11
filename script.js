function mostrarMensaje(){

    const mensajes = [

        "❤️ FELICES 5 MESES MI PRINCESITA ❤️",

        "💖 ERES MI FELICIDAD Y SIEMPRE LO SERAS MI AMOR 💖",

        "🌹 GRACIAS POR EXISTIR MI VIDA 🌹",

        "✨ DESDE QUE TE CONOCI, VI EL MUNDO MAS DISTINTO Y CON MUCHA FELICIDAD, Y CADA DIITA AGRADEZCO POR TENERTE EN MI VIDA Y SIEMPRE QUIERO ESHO PARA SIEMPREE SIEMPREE MI PRINCESITAA ✨",

        "🥰 TI AMO ONCE MIL TRILLONES POR TRILLONES DE UNIVERSOS MIS OJITOS PRECIOSOS🥰"

    ];

    let aleatorio =
    Math.floor(Math.random()*mensajes.length);

    document.getElementById("mensaje").innerHTML =
    mensajes[aleatorio];
}

function actualizarTiempo(){

    let inicio =
    new Date("January 11, 2026 00:00:00");

    let ahora = new Date();

    let diferencia =
    ahora - inicio;

    let dias =
    Math.floor(diferencia / (1000*60*60*24));

    document.getElementById("tiempo").innerHTML =
    dias + " días juntos ❤️";
}

setInterval(actualizarTiempo,1000);

actualizarTiempo();

function crearCorazon(){

    let corazon =
    document.createElement("div");

    corazon.classList.add("corazon");

    corazon.innerHTML="❤️";

    corazon.style.left =
    Math.random()*100 + "vw";

    corazon.style.fontSize =
    Math.random()*30 + 20 + "px";

    document.body.appendChild(corazon);

    setTimeout(()=>{
        corazon.remove();
    },8000);
}

setInterval(crearCorazon,300);