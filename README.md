App de Notas

Hola Luis! Te comparto la app de notas que armé para el challenge que me mandaste. Es una aplicación sencilla donde se pueden crear, organizar y buscar notas de forma rápida.

Qué hace la app

Crear notas con título, contenido y etiquetas

Buscar notas por texto o filtrarlas por etiquetas

Fijar notas importantes para que aparezcan primero

Eliminar las notas que ya no necesites

Todo se guarda automáticamente en el navegador

Cómo usarla
Para crear una nota:

Completás el título (es obligatorio)

Podés agregar contenido si querés (opcional)

Si necesitás, podés sumar etiquetas separadas por comas

Hacés click en "Agregar Nota"

Para buscar:

Escribís en el campo de búsqueda para encontrar notas por título o contenido

Usás el filtro de etiquetas para ver solo las notas de una categoría específica

Se pueden combinar ambos filtros al mismo tiempo

Para organizar:

Con el pin fijás una nota arriba de todo

Con el botón de eliminar borrás notas (pide confirmación antes)

Cómo correr el proyecto

Descargás o clonás el repositorio

Abrís una terminal en la carpeta del proyecto

Ejecutás npm install para instalar las dependencias

Ejecutás npm run dev para levantar la aplicación

Abrís http://localhost:3000
 en el navegador

Tecnologías que usé

React con hooks para manejar el estado

CSS para los estilos

localStorage para guardar las notas

Vite como herramienta de desarrollo

Estructura del proyecto

La aplicación está dividida en componentes:

FormularioNota: para crear nuevas notas

ListaNotas: muestra todas las notas

ElementoNota: representa cada nota individual

BarraFiltros: para buscar y filtrar

Otras cosas

La app es responsive, así que funciona bien en computadora, tablet y celular.
Si se quiere deployar, se puede usar Vercel o Netlify sin necesidad de configuración extra.