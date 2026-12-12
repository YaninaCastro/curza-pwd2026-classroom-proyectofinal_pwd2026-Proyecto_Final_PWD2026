<template>
  <main>
    <CerrarSesion/>
    
    <h1>Gestión de dueños</h1>

    <template v-if="mostrarEdicion">
      <DuenoEdit
        :id="duenoId"
        @actualizado="vuelveAlListado"
        @cancelar="vuelveAlListado"
      />
    </template>

    <template v-else>
      <DuenoCreate v-if="puedeCrear" />
      <DuenoList :key="actualizarLista" @editar="edita"/>
    </template>
  </main>
</template>

<!--El componente DuenoEdit puede emitir un evento llamado actualizado cuando termina correctamente una edición.
El padre escucha ese evento y ejecuta:vuelveAlListado()
<DuenoCreate v-if="puedeCrear" Solamente muestra el formulario de creación si puedeCrear es verdadero. />
<DuenoList
  :key="actualizarLista"
  @editar="edita"
/>
:key="actualizarLista" La propiedad key permite identificar un componente dentro de Vue.
En este caso se utiliza para forzar que Vue destruya y vuelva a crear DuenoList cuando cambia el valor de actualizarLista.
Porque después de editar un dueño queremos que el listado vuelva a consultar o mostrar los datos actualizados.
Significa que el componente DuenoList puede emitir un evento llamado editar.Cuando lo hace, el padre ejecuta la función edita.
Esto permite que el listado le comunique al padre qué dueño quiere editar.-->


<script setup>
import { ref } from "vue";
import DuenoList from "../components/DuenoList.vue";
import DuenoCreate from "../components/DuenoCreate.vue";
import DuenoEdit from "../components/DuenoEdit.vue";
import CerrarSesion from "../components/CerrarSesion.vue";
import { useAuthStore } from "../stores/auth.js";


const mostrarEdicion = ref(false);
const duenoId = ref(null);
const actualizarLista = ref(0);

//mostrarEdicion	false	Determina se muestra el formulario de edición.
//duenoId	null	Guarda el ID del dueño que se quiere editar.
//actualizarLista	0	Permite forzar la reconstrucción del componente listado.

const authStore = useAuthStore();

const puedeCrear = ["Administrador/a", "recepcionista"].includes(     //includes() comprueba si un elemento existe dentro de un arreglo
  authStore.rol_user
);

function edita(id) {
  duenoId.value = id;
  mostrarEdicion.value = true;
}

function vuelveAlListado() {
  mostrarEdicion.value = false;
  duenoId.value = null;
  actualizarLista.value++;
}
</script>

