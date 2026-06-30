# DomiVilleta Real MVP

Demo publica de una plataforma de domicilios para Villeta, Cundinamarca. Funciona con datos simulados y LocalStorage.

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
- `/demo`
- `/restaurantes`
- `/tiendas`
- `/carrito`
- `/checkout`
- `/pedidos`
- `/comercio/dashboard`
- `/comercio/pedidos`
- `/domiciliario/home`
- `/domiciliario/solicitudes`
- `/admin/dashboard`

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

## Usuarios demo

- Cliente: `Cliente Demo`
- Comercio: `Empanadas Luna`
- Domiciliario: `Carlos Ramirez`
- Administrador: `Admin Demo`

No hay autenticacion real en esta demo. El selector de `/demo` cambia el rol visible.

## Aviso

Esta demo usa datos simulados. No ingresar datos reales.

## Reiniciar demo

Desde la app, entrar a `/demo` y usar `Reiniciar demo local`, o borrar LocalStorage desde el navegador.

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
