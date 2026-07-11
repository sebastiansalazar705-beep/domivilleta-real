# Diagnostico actual de DomiVilleta

## Que esta funcionando

- Demo publica en Render como Static Site.
- Next.js App Router con rutas cliente, comercio, domiciliario y admin.
- Flujo completo: cliente crea pedido, comercio acepta, domiciliario acepta, avanza estados, entrega y cliente califica.
- Persistencia local con LocalStorage para carrito, pedidos, solicitudes, comercios y domiciliarios.
- Build estatico con `output: "export"` y `staticPublishPath: out`.

## Que depende de LocalStorage

- Rol demo activo.
- Carrito.
- Pedidos y eventos de estado.
- Solicitudes para domiciliarios.
- Disponibilidad de productos y comercios.
- Aprobacion demo de comercios y domiciliarios.
- Calificaciones y ganancias demo.

## Que debe reemplazarse por backend real

- Autenticacion demo por rol.
- Persistencia de pedidos, productos, comercios, domiciliarios y documentos.
- Asignacion de domiciliarios.
- Estado en tiempo real del pedido.
- Validacion de identidad y documentos.
- Paneles admin con datos reales.
- Calculos de tarifas, comisiones y reportes.

## Componentes que se pueden conservar

- Layout general, Header, BottomNav y RoleShell.
- Cards de comercio, producto y pedido.
- Timeline de tracking.
- Pantallas base de cliente, comercio, domiciliario y admin.
- Estilos Tailwind y configuracion static export mientras exista modo demo.

## Servicios que deben abstraerse

- `authService`
- `ordersService`
- `merchantsService`
- `couriersService`
- `adminService`
- `demo-repository` debe sustituirse por cliente HTTP o SDK del backend cuando se implemente la API real.

## Riesgos

- LocalStorage no sirve para operacion real multiusuario.
- No hay autenticacion, autorizacion ni proteccion de rutas reales.
- No hay validacion server-side.
- Los datos se pierden por navegador/dispositivo.
- El tracking no es tiempo real entre usuarios.
- Los montos actuales estan en pesos demo, el backend real debe usar centavos COP.
- La asignacion de domiciliario es basica y no usa ubicacion real.

## Orden de migracion recomendado

1. Mantener demo estable en `main`.
2. Continuar cambios reales en `feature/real-app-foundation`.
3. Consolidar servicios e interfaces.
4. Elegir backend.
5. Implementar auth real y roles.
6. Persistir comercios, productos y pedidos.
7. Conectar panel comercio y domiciliario.
8. Agregar tiempo real y tracking.
9. Endurecer seguridad, auditoria, backups y monitoreo.
