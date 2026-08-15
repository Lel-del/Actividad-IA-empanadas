RestoApp - Pruebas manuales y rápidas

Manual (navegador):

1. Abrir `index.html` en el navegador.
2. En la sección "Crear Pedido":
   - Seleccionar un plato del menú cuando se cargue.
   - Introducir una cantidad válida (>0) y verificar que se muestre subtotal, IVA y total.
   - Probar con cantidad 0 o precio 0 y verificar que se muestre un mensaje de error claro.
3. En la sección "Administración":
   - Intentar crear un producto sin iniciar sesión y verificar que se muestre "No autorizado".

Pruebas automáticas simples (navegador):

- Abrir `test.html` en el navegador. Verás una lista de pruebas con marcas ✔/✖. Estas pruebas hacen assertions básicas en `js/pedidos.js`.

Notas:
- Estas pruebas son intencionalmente ligeras y corren en el navegador sin herramientas adicionales.
- Para pruebas más avanzadas, se puede integrar Jest + JSDOM o Playwright para tests end-to-end.
