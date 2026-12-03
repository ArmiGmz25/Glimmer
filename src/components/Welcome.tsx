function Welcome(){
    const fechaActual = new Date().toLocaleDateString("es-MX", {
        weekday: "long",
        day: "numeric",
        month: "long",
    })
    return(
        <>
        <p>Abre un libro para comenzar</p>
        <p>La fecha de hoy es {fechaActual}</p>
        </>
    );
}

export default Welcome;