# DomiVilleta v2 - Servicios Locales

Demo publica de una plataforma local de servicios para Villeta, Cundinamarca. Funciona con datos simulados, LocalStorage y export estatico para Render.

## Incluye

- Landing publica
- Demo publica
- Cliente demo
- Comercio demo
- Domiciliario demo
- Administrador demo
- Carrito
- Checkout
- Pedidos
- Tracking
- Paneles por rol
- Motocargueros
- Envio de paquetes
- Mandados
- Transporte local demo
- Mapa visual simulado sin API keys

## Ejecutar localmente

```bash
npm install
npm run dev
```

Abrir la URL que muestre Next.js, normalmente:

```text
http://localhost:3000
```

## Construir produccion

```bash
npm run build
```

El build de Next.js esta configurado con `output: "export"` y genera la carpeta `out`.

## Desplegar en Render

Service Type: Static Site

```text
Build Command: npm install && npm run build
Publish Directory: out
```

El archivo `render.yaml` ya incluye la configuracion para Static Site.

## Rutas de prueba

- `/`
- `/acceder`
- `/login`
- `/registro`
- `/comercio/login`
- `/comercio/registro`
- `/domiciliario/login`
- `/domiciliario/registro`
- `/proveedor/login`
- `/proveedor/registro`
- `/conductor/login`
- `/conductor/registro`
- `/admin/login`
- `/demo`
- `/restaurantes`
- `/tiendas`
- `/servicios`
- `/servicios/motocarguero`
- `/servicios/paquetes`
- `/servicios/mandados`
- `/servicios/transporte`
- `/servicios/solicitud/demo-service`
- `/carrito`
- `/checkout`
- `/pedidos`
- `/comercio/dashboard`
- `/comercio/pedidos`
- `/domiciliario/home`
- `/domiciliario/solicitudes`
- `/proveedor/home`
- `/proveedor/solicitudes`
- `/proveedor/servicio-activo`
- `/admin/dashboard`
- `/admin/servicios-activos`
- `/admin/proveedores`
- `/admin/tarifas-servicios`

## Rutas de acceso

Cliente: `/login`

Comercio: `/comercio/login`

Domiciliario: `/domiciliario/login`

Proveedor: `/proveedor/login`

Conductor: `/conductor/login`

Administrador: `/admin/login`

Demo publica: `/demo`

Selector de acceso: `/acceder`

## Sesion demo

Los accesos no usan backend real. Cada login crea una sesion simulada en LocalStorage con `demoSession`, incluyendo usuario, rol, capacidades y fecha de creacion.

Roles demo:

- `CUSTOMER`
- `MERCHANT`
- `COURIER`
- `CARGO_PROVIDER`
- `DRIVER`
- `ADMIN`

El boton `Cerrar sesion` limpia solo la sesion demo. No borra pedidos, carritos ni solicitudes. Para reiniciar todos los datos se usa `Reiniciar demo local` en `/demo` o `/admin/dashboard`.

## Registros simulados

Las rutas de registro muestran formularios visuales y validan campos requeridos. No guardan datos reales ni hacen peticiones a backend.

Los registros de comercio, domiciliario y proveedor quedan como pendientes en LocalStorage y se pueden aprobar o rechazar desde:

- `/admin/aprobaciones/comercios`
- `/admin/aprobaciones/domiciliarios`
- `/admin/proveedores`

## Proteccion demo

Los paneles de comercio, domiciliario, proveedor y admin tienen proteccion visual en cliente:

- Sin sesion: redirige a `/acceder`.
- Rol incorrecto: muestra `Acceso no permitido`.

Esto no reemplaza autenticacion real de backend.

## Flujo principal

1. Entrar a `/demo`.
2. Entrar como cliente.
3. Ver comercios.
4. Agregar productos al carrito.
5. Hacer checkout.
6. Crear pedido.
7. Entrar como comercio.
8. Aceptar pedido.
9. Entrar como domiciliario.
10. Aceptar solicitud.
11. Avanzar estados del pedido.
12. Marcar como entregado.
13. Ver tracking como cliente.
14. Calificar pedido.

## Probar motocarguero

1. Entrar a `/servicios/motocarguero`.
2. Elegir punto de recogida y destino.
3. Cambiar tamano, caja o cuidado especial para ver tarifa estimada.
4. Crear solicitud.
5. Entrar a `/demo` como `Motocarguero demo`.
6. Abrir `/proveedor/solicitudes`.
7. Aceptar la solicitud.
8. Avanzar estados en `/proveedor/servicio-activo`.
9. Ver tracking en `/servicios/solicitud/demo-service`.

## Probar transporte

1. Entrar a `/servicios/transporte`.
2. Seleccionar origen, destino, pasajeros y vehiculo.
3. Crear solicitud.
4. Entrar a `/demo` como `Conductor demo`.
5. Abrir `/proveedor/solicitudes`.
6. Aceptar y avanzar estados hasta `COMPLETED`.

Esta funcion es una simulacion. Para operar transporte real de personas se deben validar requisitos legales, permisos, seguros y normas aplicables.

## Probar mapa

El mapa se muestra en:

- `/servicios/solicitud/demo-service`
- `/proveedor/servicio-activo`

Es un mapa visual simulado con origen, destino, proveedor, ruta, distancia y tiempo estimado. No usa Google Maps, Leaflet ni llaves privadas, por eso funciona en Render Static Site.

## Usuarios demo

- Cliente: `Cliente Demo`
- Comercio: `Empanadas Luna`
- Domiciliario: `Carlos Ramirez`
- Motocarguero: `Jhon Motocarga`
- Conductor: `Luis Transporte Local`
- Administrador: `Admin Demo`

No hay autenticacion real en esta demo. El selector de `/demo` cambia el rol visible.

## Aviso

Esta demo usa datos simulados. No ingresar datos reales.

## Reiniciar demo

Desde la app, entrar a `/demo` y usar `Reiniciar demo local`, o borrar LocalStorage desde el navegador.

Tambien se puede reiniciar desde `/admin/dashboard`.

## Limitaciones de la demo

- No hay backend real.
- No hay autenticacion real.
- No hay cookies seguras ni sesiones de servidor.
- No hay ubicacion GPS real.
- No hay pagos reales.
- No hay asignacion automatica real.
- Las tarifas, mapas y rutas son simuladas.
- No se deben ingresar datos personales reales.
- Para autenticacion real faltan backend, JWT/sesiones seguras, hash de contrasenas, recuperacion de cuenta, permisos por API y auditoria.

## Comandos para GitHub

Si GitHub CLI esta disponible:

```bash
gh repo create domivilleta-real --public --source=. --remote=origin --push
```

Si GitHub CLI no esta disponible:

```bash
git remote add origin https://github.com/TU_USUARIO/domivilleta-real.git
git push -u origin main
```
