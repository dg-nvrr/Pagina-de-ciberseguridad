$(document).ready(function() {
    
    // 1. Efecto en Amenazas: Mostrar/Ocultar info
    $(".ver-mas").click(function() {
        // Busca el párrafo siguiente al botón y lo alterna (toggle)
        $(this).next(".info-oculta").slideToggle();
    });

    // 2. Validación de Formulario en Consejos
    $("#formulario-contacto").submit(function(event) {
        event.preventDefault(); 
        let email = $("#email").val();
        let mensaje = $("#mensaje").val();

        if(email === "" || mensaje === "") {
            alert("Por favor completa todos los campos.");
        } else {
            // Simular envio
            $("#mensaje-exito").fadeIn();
            // Limpiar campos
            $("#email").val("");
            $("#mensaje").val("");
        }
    });

    // 3. Logica (modal)
    $(".btn-respuesta").click(function() {
        let esCorrecta = $(this).data("correcta"); // Lee el atributo data-correcta del HTML
        
        if(esCorrecta === "si") {
            $("#resultado-test").html('<span class="text-success">¡Correcto! Esa es una buena práctica.</span>');
        } else {
            $("#resultado-test").html('<span class="text-danger">Incorrecto. Eso es peligroso.</span>');
        }
    });

});