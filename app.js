// 1. Definir la URL de la API y capturar el contenedor de resultados
const API_URL = "http://localhost:3000/api/students";
const resultado = document.getElementById("resultado");

// 2. Función para mostrar los datos en el HTML
function mostrarDatos(datos, titulo) { 
    // Esta función inserta el título y el JSON formateado en el tag <pre>
    resultado.textContent = `${titulo}\n\n${JSON.stringify(datos, null, 2)}`; 
}

// 3. Función para obtener los valores capturados en el formulario
function obtenerFormulario() { 
    return {
        name: document.getElementById("name").value, 
        email: document.getElementById("email").value,
        age: Number(document.getElementById("age").value) 
    };
}

//Funcion de get con Fetch
async function getStudentsFetch() {
    try {
        const response = await fetch(API_URL);
        
        // Validamos manualmente si la respuesta fue exitosa
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }

        const data = await response.json();
        mostrarDatos(data, "GET con fetch");
    } catch (error) {
        mostrarDatos(error.message, "Error en GET con fetch");
    }
}

//Funcion de get con Axios
async function getStudentsAxios() {
    try {
        const response = await axios.get(API_URL);
        
        // Axios guarda los datos ya convertidos a JSON en la propiedad .data
        mostrarDatos(response.data, "GET con Axios");
    } catch (error) {
        // Axios rechaza la promesa automáticamente si el estatus no es 2xx
        mostrarDatos(error.message, "Error en GET con Axios");
    }
}

//Funcion de crear con Fetch
async function createStudentFetch() {
    // 1. Obtenemos los datos del formulario usando la función del Paso 5
    const newStudent = obtenerFormulario();

    // Validamos que los campos no estén vacíos
    if (!newStudent.name || !newStudent.email || !newStudent.age) {
        alert("Por favor, llena todos los campos");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            // fetch requiere que el objeto sea convertido a una cadena de texto (string)
            body: JSON.stringify(newStudent)
        });

        if (!response.ok) {
            throw new Error(`Error al registrar: ${response.status}`);
        }

        const data = await response.json();
        mostrarDatos(data, "POST con fetch (Estudiante registrado)");
    } catch (error) {
        mostrarDatos(error.message, "Error en POST con fetch");
    }
}

//Funcion de crear con Axios
async function createStudentAxios() {
    const newStudent = obtenerFormulario();

    // Validación básica de campos
    if (!newStudent.name || !newStudent.email || !newStudent.age) {
        alert("Todos los campos son obligatorios");
        return;
    }

    try {
        // En Axios, enviamos el objeto directamente como segundo parámetro
        const response = await axios.post(API_URL, newStudent);
        
        // La respuesta exitosa ya viene procesada en .data
        mostrarDatos(response.data, "POST con Axios (Estudiante registrado)");
    } catch (error) {
        // Si el servidor responde con error (ej. 400), cae directamente aquí
        mostrarDatos(error.message, "Error en POST con Axios");
    }
}