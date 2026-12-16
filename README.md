\# Veterinaria San Marcos - Frontend



Frontend de la tienda online, hecho con React y Vite. Se conecta al backend con fetch y usa Bootstrap para que se vea bien en computador y celular.



\## Tecnologias



\- React con Vite

\- Bootstrap 5

\- Jasmine y Karma para las pruebas



\## Como ejecutarlo



1\. Tener el backend corriendo en http://localhost:8080.

2\. Instalar las dependencias: npm install

3\. Correr el proyecto: npm run dev

4\. Abrir http://localhost:5173



\## Pruebas



npm test abre Chrome y corre todas las pruebas. Son 55 pruebas de validaciones, formularios, tienda, carrito, productos, usuarios, órdenes, sesión y rutas.



\## Paginas



\- Tienda: lista de productos con imagen, precio y stock.

\- Detalle de producto: al hacer clic en el nombre.

\- Carrito: se guarda en localStorage.

\- Nosotros: con video e imágenes propias.

\- Blog: lista y detalle de artículos.

\- Contacto: formulario validado.

\- Ingresar y Crear cuenta: con RUN, región y comuna.

\- Productos, Órdenes y Usuarios: según el rol.



\## Validaciones y sugerencias



Los formularios validan mientras se escribe y muestran el error debajo de cada campo. Cada campo puede tener una sugerencia de ayuda. Todo está en components/CampoFormulario.jsx y utils/validaciones.js.



\## Sesion y roles



\- La sesión guarda el token en sessionStorage, así que se mantiene al recargar la página.

\- Si el token ya venció, la sesión se cierra sola.

\- El menú y las páginas cambian según el rol. El control está en App.jsx y services/permisos.js.



\## Carpetas



\- components: piezas reutilizables (menú, tarjeta de producto, campo de formulario).

\- pages: una carpeta por pantalla.

\- services: llamadas al backend (api.js), carrito, sesión, rutas y permisos.

\- utils: reglas de validación.

\- data: regiones, comunas y artículos del blog.

\- styles: CSS propio.

