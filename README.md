# Studio Booking

Agenda de un estudio con servicios de duración variable, dos profesionales y prevención de reservas solapadas.

Ejemplo de portafolio en **React Native + Expo + TypeScript**. Está pensado para ejecutar la app y discutir el código durante una entrevista técnica. Los datos de ejemplo no representan trabajo de un cliente real.

## Ejecutar

Requisitos: Node.js 24 LTS y npm. Cada repositorio es independiente.

```bash
git clone https://github.com/KaguilarA/rn-studio-booking.git
cd rn-studio-booking
npm ci
npm start
```

Presiona `w` para web o `a` para un emulador Android ya configurado. Para un dispositivo, utiliza Expo Go compatible con Expo SDK 58 o un development build. La compilación local de iOS requiere macOS. No requiere variables de entorno, claves ni backend propio.

## Funciones

- Servicios de 30, 60 y 90 minutos con horarios cada media hora.
- Disponibilidad independiente por profesional y validación al confirmar.
- Ventana de siete días, jornada 09:00–18:00 y bloqueo de horas pasadas.
- SectionList de próximas visitas e historial, con cancelación confirmada.
- Actualización del reloj cada 30 segundos y al volver desde segundo plano mediante AppState.

## Recorrido del código

- `src/services/booking/booking.service.ts`: intervalos semiabiertos, generación de horarios y validación de reservas.
- `src/hooks/booking/use-now.ts`: ciclo de vida de AppState y limpieza de suscripciones.
- `src/screens/booking/BookingScreen.tsx`: selección progresiva, confirmación y secciones de agenda.
- `src/hooks/storage/use-persistent-state.ts`: lectura validada y escritura en orden.

La presentación usa componentes nativos: `View`, `Text`, `Pressable`, `TextInput`, `Modal` y listas virtualizadas. `SafeAreaView` y `KeyboardAvoidingView` contemplan bordes del sistema y teclado. Los botones incluyen roles, etiquetas cuando hacen falta y estados accesibles.

```text
App.tsx                              Providers y límite lazy
src/
  screens/booking/BookingScreen.tsx     Composición de la funcionalidad
  components/booking/             Presentación de esa funcionalidad
  components/ui/                    Controles nativos reutilizables
  components/LazySection.tsx         Suspense y límite de errores
  hooks/booking/                  Estado, efectos y acciones
  hooks/storage/                    Hidratación y orden de escrituras
  services/booking/               Reglas y selectores puros
  services/storage/                 Adaptador AsyncStorage
  contracts/booking/              Un contrato por archivo
  contracts/ui/                     Props de controles compartidos
  config/                           Tema y configuración estable
  styles/                           Estilos nativos compartidos
scripts/                            Controles de arquitectura y documentación
tests/                              Casos límite del dominio
```

## Guion para mostrarlo en una entrevista

- Elige un servicio de 60 minutos y reserva una hora futura.
- Muestra que ese intervalo queda bloqueado para el mismo profesional.
- Cambia de profesional: el mismo horario sigue disponible.
- Cancela la reserva y verifica que el horario se libera.
- Explica por qué se valida otra vez al confirmar: el reloj avanza mientras el modal está abierto.

Consulta [docs/INTERVIEW.md](docs/INTERVIEW.md) para preguntas y respuestas basadas en este código.

## Pruebas y validación

```bash
npm run check
npx expo export --platform all --max-workers 2
```

`check` ejecuta TypeScript estricto, ESLint y pruebas con `node:test`. 11 pruebas: límites de intervalos, recursos independientes, cierre de jornada, pasado, solapamientos, confirmación, entradas inválidas, cancelación, cambio de año y esquema persistido.

El workflow de GitHub Actions repite esas comprobaciones y la exportación web en cada push/PR. Las pruebas automatizadas cubren reglas y adaptadores; no sustituyen una prueba de interfaz en Android/iOS.

### Verificación manual sugerida

- Reservar el mismo servicio dos veces en el mismo horario: debe quedar bloqueado.
- Cambiar a otro profesional y comprobar la disponibilidad independiente.
- Elegir 90 minutos: el último inicio debe ser 16:30.
- Cancelar una reserva y recargar; confirmar que el cambio persiste.
- En teléfono: dejar la app en segundo plano y volver, botón atrás y teclado del nombre.

## Decisiones y límites

- Todas las fechas se muestran en la zona local del dispositivo; el instante se persiste como ISO UTC.
- La jornada se aplica todos los días para simplificar la demo. No hay festivos ni cierres especiales.
- La disponibilidad es exclusivamente local. Para múltiples usuarios haría falta una transacción o restricción de unicidad en el servidor.
- Se usa un Modal de confirmación y una sola pantalla; no hay navegación entre rutas ni pagos o recordatorios.

Los cambios se bloquean hasta terminar la hidratación. Si los datos locales no se pueden leer o su esquema es inválido, se ofrece restablecer la demo de forma explícita. Las escrituras se serializan para evitar que una operación lenta sobrescriba un estado más reciente; los fallos de almacenamiento se muestran en pantalla.

Las dependencias de Expo reportan tres avisos moderados transitivos de npm audit en la base utilizada. No se aplicó un downgrade automático del SDK.

## Arquitectura del propietario

Esta demo sigue la estructura de frontend de `megaphone-react-native`: pantallas por funcionalidad, componentes reutilizables, hooks, servicios, contratos individuales y configuración. `App.tsx` solo compone providers y un límite `React.lazy`; no contiene lógica de negocio.

Consulta [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). Las reglas también están en [AGENTS.md](AGENTS.md), y `npm run architecture:check` evita volver al scaffold monolítico. `npm run docs:check` comprueba la presencia de documentación en declaraciones públicas; no sustituye la revisión semántica del TSDoc.

```bash
npm run check
npm run format:check
npm run export:native
npm run export:web
```

La pantalla se evalúa mediante un import dinámico a nivel de módulo. Las funcionalidades con diálogos opcionales cargan esos módulos al abrirlos. La carga diferida no acredita una reducción de tamaño o tiempos en builds nativos de release; esas cifras requieren medición en dispositivo.

## Documentación y mantenimiento

- [Índice de documentación](docs/README.md): ejecución, arquitectura, datos, decisiones, integración, pruebas y entrevista.
- [Mapa del código y README por capa](src/readme.md).
- [Contribuir](CONTRIBUTING.md), [seguridad](SECURITY.md) e [historial](CHANGELOG.md).
- [AGENTS.md](AGENTS.md) define las reglas del propietario; [CLAUDE.md](CLAUDE.md) referencia las mismas instrucciones.
