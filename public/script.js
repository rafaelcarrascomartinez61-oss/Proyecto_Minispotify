async function entrar() {

    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;
    let mensaje = document.getElementById("mensaje");

    if (user === "" || pass === "") {

        mensaje.style.color = "red";
        mensaje.innerHTML = "❌ Completa todos los campos";
        return;
    }

    if (!user.includes("@")) {

        mensaje.style.color = "orange";
        mensaje.innerHTML = "⚠ El correo debe tener @";
        return;
    }

    try {

        const respuesta = await fetch(
            "http://localhost:3000/api/login",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    user,
                    pass
                })
            }
        );

        const data = await respuesta.json();

        if (data.success) {

            mensaje.style.color = "#1db954";
            mensaje.innerHTML = "✅ Entrando...";

            setTimeout(() => {
                window.location.href = "/inicio";
            }, 1000);

        } else {

            mensaje.style.color = "red";
            mensaje.innerHTML = "❌ Usuario o contraseña incorrectos";
        }

    } catch (error) {

        mensaje.style.color = "red";
        mensaje.innerHTML = "❌ Error del servidor";
    }
}