# Roadmap real de DomiVilleta

## Fase 1: Demo estable

La demo publica ya funciona en Render como Static Site. Usa LocalStorage y datos simulados para mostrar el flujo cliente, comercio, domiciliario y admin.

## Fase 2: Preparacion frontend

- Separar `src/app`, `src/components`, `src/data`, `src/domain`, `src/services`, `src/store`, `src/types` y `src/utils`.
- Mantener LocalStorage solo como repositorio demo temporal.
- Hacer que UI y store usen servicios.
- Documentar modelo de datos, seguridad y migracion.

## Fase 3: Backend real

- Implementar autenticacion real.
- Crear usuarios, roles y permisos.
- Crear base PostgreSQL.
- Definir migraciones y seeds.
- Validar formularios en backend.

## Fase 4: Pedidos reales

- Persistir comercios, productos, direcciones y pedidos.
- Guardar eventos de estado.
- Calcular tarifas y comisiones.
- Crear historial real para cliente, comercio y domiciliario.

## Fase 5: Operacion real

- Conectar panel comercio a datos reales.
- Conectar panel domiciliario a solicitudes reales.
- Conectar admin a aprobaciones, suspensiones y reportes.
- Agregar gestion de documentos.

## Fase 6: Tiempo real

- Usar WebSockets, Supabase Realtime o canal equivalente.
- Actualizar pedidos activos sin recargar.
- Enviar tracking de domiciliario.
- Agregar notificaciones push despues de estabilizar el flujo.

## Fase 7: Produccion

- Dominio propio.
- Monitoreo, logs y alertas.
- Backups automaticos.
- Politicas legales y tratamiento de datos.
- Rate limiting.
- Auditoria de acciones administrativas.
- Pruebas e2e del flujo principal.

## Recomendacion de backend

Para DomiVilleta conviene empezar con Supabase si la prioridad es validar rapido con comercios reales de Villeta: auth, PostgreSQL, storage, RLS y APIs automaticas reducen tiempo y costo inicial para un equipo pequeno.

NestJS + PostgreSQL + Prisma es la opcion mas profesional cuando ya haya traccion, reglas de asignacion mas complejas, integraciones de pago, WebSockets propios y necesidad de control total. Mi recomendacion: Supabase para MVP real controlado, con servicios frontend preparados para poder migrar despues a NestJS sin rehacer la UI.
