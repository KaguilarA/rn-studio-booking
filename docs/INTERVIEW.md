# Cómo explicar Studio Booking

Ejecuta la demo antes de la entrevista y recorre estos archivos. Puedes señalar las decisiones implementadas y distinguirlas de las mejoras pendientes.

## ¿Cómo representas un solapamiento?

Como intervalos [inicio, fin): a.inicio < b.fin y a.fin > b.inicio, para el mismo profesional. Dos citas contiguas no chocan.

## ¿Por qué validar al confirmar?

La selección puede quedar obsoleta mientras el usuario escribe. addBooking recalcula slots con un reloj nuevo, además de validar nombre e ID.

## ¿Qué ocurre al pasar a segundo plano?

useNow mantiene un listener de AppState y refresca el reloj al volver a active. El efecto limpia listener e intervalo para evitar fugas.

## ¿Esto impide dobles reservas entre usuarios?

Solo en este estado local. Un backend debe validar y reservar de forma atómica; comprobar disponibilidad y luego insertar sin transacción produce una carrera.

## Límites de la verificación

Las pruebas de Node verifican dominio y adaptadores. TypeScript y ESLint revisan el código; la exportación verifica que Metro empaqueta la app para web. No equivalen a una compilación nativa ni a pruebas end-to-end en un teléfono.
