# Street – guia simple (solo 3 pasos)

## Paso 1 – Crear la base de datos gratis (conecta pasajero y chofer)
1. Entra a https://console.firebase.google.com con tu cuenta de Google.
2. "Crear un proyecto" > ponele cualquier nombre > desactiva Analytics > Crear.
3. Menu de la izquierda "Compilacion" > "Realtime Database" > "Crear base de datos" > Siguiente > "Modo de prueba" > Habilitar.
4. Arriba aparece una direccion que empieza con https:// y termina en firebaseio.com. Copiala.
5. En la carpeta `dist` abri el archivo `config.js` con el Bloc de notas y pega la direccion entre las comillas:
   firebaseUrl: 'https://TU-DIRECCION.firebaseio.com'
   Guarda.

## Paso 2 – Subir las apps a internet gratis
1. Entra a https://app.netlify.com/drop
2. Arrastra la carpeta `dist` completa a la pagina.
3. Te muestra una direccion (ej: https://algo-lindo.netlify.app). Anotala.

## Paso 3 – Instalar en cada telefono
- Telefono del pasajero: abri en Chrome  TU-DIRECCION/pasajero/
- Telefono del chofer:   abri en Chrome  TU-DIRECCION/chofer/
- Administrador:         TU-DIRECCION/admin/
Menu ⋮ (tres puntos) > "Instalar aplicacion" (iPhone: Safari > Compartir > "Agregar a inicio").
Queda el icono de Street en el telefono y se abre a pantalla completa.

## Para probar
Chofer: "Conectarme y recibir pedidos". Pasajero: pedir un viaje. Le salta el aviso al chofer y, al aceptar, la ventana al pasajero.

## Importante
- Es una base de prueba abierta: usa solo datos falsos y borra el proyecto de Firebase al terminar.
- Los avisos suenan con la app abierta (con la app cerrada hacen falta notificaciones push: etapa siguiente).
- Para tener archivos APK de verdad mas adelante, se pueden generar a partir de estas mismas apps.
