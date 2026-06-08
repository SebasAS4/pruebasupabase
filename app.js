// ==========================================
// 1. CONEXIÓN A TU BASE DE DATOS
// ==========================================
const supabaseUrl = 'https://gwfvetbyemlrfogugqwg.supabase.co'; // Pega tu link
const supabaseKey = 'sb_publishable_rIaeP4odcTj4onvP3QkH6w_ZteeZff_'; // Pega tu llave

// SOLUCIÓN: Cambiamos el nombre de la variable a "clienteSupabase"
const clienteSupabase = supabase.createClient(supabaseUrl, supabaseKey);

// ==========================================
// 2. LLENAR LA LISTA DESPLEGABLE
// ==========================================
async function cargarEstadosCiviles() {
    // Usamos clienteSupabase aquí
    const { data, error } = await clienteSupabase
        .from('estados_civiles')
        .select('*');

    if (error) {
        console.error("Error al cargar:", error);
        return;
    }

    const selectEstadoCivil = document.getElementById('estado_civil');
    selectEstadoCivil.innerHTML = '<option value="">Selecciona una opción</option>';

    data.forEach(estado => {
        const opcion = document.createElement('option');
        opcion.value = estado.id; 
        opcion.textContent = estado.nombre_estado; 
        selectEstadoCivil.appendChild(opcion);
    });
}

cargarEstadosCiviles();

// ==========================================
// 3. GUARDAR LOS DATOS
// ==========================================
document.getElementById('miFormulario').addEventListener('submit', async function(evento) {
    evento.preventDefault(); 

    const nombreIngresado = document.getElementById('nombre').value;
    const edadIngresada = document.getElementById('edad').value;
    const estadoCivilIngresado = document.getElementById('estado_civil').value;
    const mensaje = document.getElementById('mensajeDeEstado');

    mensaje.textContent = "Guardando...";
    mensaje.style.color = "blue";

    // Usamos clienteSupabase aquí también
    const { error } = await clienteSupabase
        .from('usuarios')
        .insert([
            { 
                nombre: nombreIngresado, 
                edad: edadIngresada, 
                estado_civil_id: estadoCivilIngresado 
            }
        ]);

    if (error) {
        mensaje.textContent = "Error al guardar: " + error.message;
        mensaje.style.color = "red";
    } else {
        mensaje.textContent = "¡Usuario guardado con éxito!";
        mensaje.style.color = "green";
        document.getElementById('miFormulario').reset();
    }
});