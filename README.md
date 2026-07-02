# 🥙 Arepas Tech

> Aplicación web para una microempresa colombiana dedicada a la venta de arepas artesanales a domicilio en Bogotá.

---

# 📖 Descripción

Arepas Tech es una aplicación web desarrollada con tecnologías web nativas (HTML, CSS y JavaScript) cuyo objetivo es simplificar el proceso de compra de arepas mediante una interfaz moderna, intuitiva y adaptable a dispositivos móviles.

La aplicación permite al cliente seleccionar productos, administrar un carrito de compras y enviar automáticamente su pedido mediante WhatsApp Business, sin necesidad de crear una cuenta o iniciar sesión.

---

# 🎯 Objetivos del Proyecto

- Automatizar la toma de pedidos.
- Mejorar la experiencia del cliente.
- Reducir el tiempo de atención.
- Mantener una aplicación sencilla y fácil de usar.
- Implementar una solución ligera sin dependencias externas.

---

# 🚀 Tecnologías Utilizadas

- HTML5
- CSS3
- JavaScript ES6

---

# 🏗 Arquitectura

```
ArepasTech/

│── index.html
│── styles.css
│── script.js
│── README.md
```

---

# 📱 Flujo del Sistema

```
Inicio
   │
   ▼
Menú
   │
   ▼
Agregar Productos
   │
   ▼
Carrito
   │
   ▼
Formulario
   │
   ▼
WhatsApp Business
```

---

# ✨ Funcionalidades

- Menú dinámico de productos.
- Carrito de compras.
- Agregar productos.
- Incrementar cantidad.
- Disminuir cantidad.
- Eliminar productos.
- Cálculo automático del total.
- Validación del formulario.
- Generación automática del mensaje para WhatsApp.
- Apertura automática de WhatsApp Business.

---

# 🥙 Productos

El menú incluye cinco productos de ejemplo.

| Producto | Precio |
|----------|--------:|
| 🥙 Arepa Tradicional | $3.500 |
| 🧀 Arepa con Queso | $5.000 |
| 🌽 Arepa de Choclo | $4.500 |
| 🥩 Arepa Paisa | $7.000 |
| 🔥 Arepa Rellena | $8.500 |

---

# 🎨 Diseño

El diseño fue desarrollado siguiendo la filosofía **Mobile First**.

Características:

- Responsive.
- Interfaz moderna.
- Botones grandes.
- Alto contraste.
- Colores inspirados en Colombia.

Paleta utilizada:

- 🔴 Rojo
- 🟡 Amarillo
- ⚫ Negro
- ⚪ Blanco

---

# ✅ Validaciones

La aplicación verifica que:

- El nombre sea obligatorio.
- La dirección sea obligatoria.
- El teléfono sea obligatorio.
- Exista al menos un producto en el carrito antes de enviar el pedido.

---

# 📲 Integración con WhatsApp

El sistema genera automáticamente un mensaje con:

- Nombre del cliente.
- Dirección.
- Teléfono.
- Productos seleccionados.
- Cantidades.
- Total del pedido.

Posteriormente abre WhatsApp Business utilizando el enlace correspondiente.

---

# 📂 Organización del Código

## index.html

Responsabilidades:

- Estructura principal.
- Menú.
- Carrito.
- Formulario.
- Footer.

---

## styles.css

Responsabilidades:

- Variables CSS.
- Diseño responsive.
- Flexbox.
- CSS Grid.
- Componentes reutilizables.
- Mobile First.

---

## script.js

Responsabilidades:

- Productos.
- Carrito.
- Renderizado.
- Eventos.
- Validaciones.
- Integración con WhatsApp.

---

# 🧪 QA Testing

## Casos de Prueba

### Menú

- [x] Se muestran los cinco productos.
- [x] Se muestran correctamente los precios.
- [x] El botón Agregar funciona.

---

### Carrito

- [x] Agregar productos.
- [x] Incrementar cantidades.
- [x] Disminuir cantidades.
- [x] Eliminar productos.
- [x] Actualizar el total automáticamente.

---

### Formulario

- [x] Validación del nombre.
- [x] Validación de la dirección.
- [x] Validación del teléfono.

---

### Pedido

- [x] No permite enviar pedidos vacíos.
- [x] Genera correctamente el mensaje.
- [x] Abre WhatsApp Business.

---

### Responsive

- [x] Celular.
- [x] Tablet.
- [x] Escritorio.

---

# 📈 Oportunidades de Mejora

- Implementar almacenamiento con Local Storage.
- Agregar panel administrativo.
- Integrar métodos de pago.
- Administrar inventario.
- Agregar promociones.
- Confirmación visual antes del envío.
- Validar formato del número telefónico colombiano.

---

# 🏛 Principios de Ingeniería Aplicados

- KISS (Keep It Simple)
- DRY (Don't Repeat Yourself)
- HTML Semántico
- Mobile First
- Responsive Design
- Separación de Responsabilidades
- Componentes Reutilizables
- Delegación de Eventos

---

# 🔒 Seguridad

El sistema:

- No almacena información del cliente.
- No utiliza bases de datos.
- No utiliza cookies.
- No requiere autenticación.
- Toda la información permanece únicamente durante la sesión del navegador.

---

# ⚡ Rendimiento

- Sin frameworks.
- Sin librerías externas.
- Sin imágenes.
- Sin peticiones HTTP adicionales.
- Baja complejidad.
- Carga rápida.

---

# 📝 Prompts Utilizados

## Prompt 1

> **Vamos a crear un programa para una microempresa colombiana de arepas artesanales. Debe ser un diseño sencillo para domicilios en Bogotá. El negocio se llama Arepas Tech y combina tradición con tecnología, utilizando WhatsApp Business para los pedidos.Actúa como un arquitecto desarrollador de software para solicitar la información que requieres, de manera que este sea un trabajo exitoso, sencillo y eficaz. Se deben tomar en cuenta las validaciones, un diseño moderno y una usabilidad sencilla para el usuario.El uso de la aplicación debe ser súper simple: un documento HTML, un archivo CSS y un archivo JavaScript. Debe tener una usabilidad muy básica. Todo el proyecto debe caber dentro del límite de caracteres permitido en una respuesta de ChatGPT para cada documento.**

---

## Prompt 2

> **Ahora vamos a asumir el rol del ingeniero que ejecutará el programa, un ingeniero con mucha experiencia y super confiable que le gusta optimizar procesos. y llevará a cabo el programa. El programa llevará 1 solo index.html, un solo styles.css, un solo script.js todo será extremadamente simple y que todo el proyecto pueda caber dentro del límite de caracteres de una respuesta de chatgpt por documento enfocado en una microempresa de pupusas colombiana, el nombre de la empres sería Arepas Tech en la ciudad de Bogotá, no tendrá un logo gráfico como una imagen , entonces será solo texto. El menú de arepas puede contener las 5 mostradas en el ejemplo y el precio se puede establecer uno al asar como ejemplo, no incluirá bebidas ya que debemos hacerlo simple. No se necesita iniciar sesión , no se necesita registrar, y tampoco necesita cuentas. El flujo del programa es inicio > Menú > agregar productos > ver productos > ingresar datos. Los datos que se pedirán son nombre, dirección y teléfono, para las validaciones llenar todos los cambios debe ser obligatorio y el carrito debe tener el mínimo de un producto. El sistema no almacenará pedidos, el programa simplemente generará texto y abrirá Whatsapp Business, el número puede ser 573001234567, el diseño del layout debe ser un diseño muy moderno, los colores deben ser: rojo, amarillo, blanco, negro inspirado en Colombia, debe contener en el nombre de la empresa y el botón de Whatsapp, no debe contener imagenes, y el carrito debe estar siempre visible, solo mostrando el nombre, el precio y sin imagenes, y un botón de agregar, para remplazar las imágenes se puede utilizar emojis, cada producto debe tener un signo de menos, y mas y la opción para eliminar, los productos deben quedar escritos directamente en Javascript. El programa debe ser responsive para computadora, y empezando a crear desde teléfono , con flexbox , grid y todo lo necesario. Los botones deben ser grandes, los textos deben ser medianos. Antes de darme el código, interpreta el prompt y realiza la propuesta para dar el okay a lo que se va a construir.**

---

# 👩‍💻 Autor

Proyecto desarrollado como una aplicación web para una microempresa colombiana utilizando únicamente HTML5, CSS3 y JavaScript, siguiendo buenas prácticas de ingeniería de software, diseño responsive y experiencia de usuario.

---

# 📄 Licencia

Este proyecto fue desarrollado con fines educativos y de aprendizaje.