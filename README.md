\# Veterinaria San Marcos - Frontend



Este es el frontend de la tienda online de la veterinaria. Lo hice con React y Vite, con Bootstrap para el diseño. Es parte de la Evaluación 3 de Desarrollo Fullstack II.



El backend está en otro repositorio: https://github.com/sebastian0975/veterinaria-backend



\## Qué usa



\- React con Vite

\- Bootstrap

\- Jasmine y Karma para las pruebas

\- fetch para llamar a la API del backend



\## Antes de ejecutar



El backend debe estar corriendo en `http://localhost:8080`. Si no está encendido, la tienda no muestra productos.



\## Cómo ejecutarlo



En PowerShell, dentro de la carpeta del proyecto:



npm install

npm run dev



Después abre `http://localhost:5173` en Chrome.



\## Cómo correr las pruebas



npm test



Las pruebas usan Karma y abren Chrome solas. Al final muestran la cobertura del código.



\## Usuarios para probar



| Rol      | Correo          | Clave       |

|----------|-----------------|-------------|

| Admin    | admin@vet.cl    | admin123    |

| Vendedor | vendedor@vet.cl | vendedor123 |

| Cliente  | cliente@vet.cl  | cliente123  |

