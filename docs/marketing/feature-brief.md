# Brief: Hardline

## Propuesta de valor (→ Hero)

**Titular:** Termina la lista. Mantén la racha.
**Subtítulo:** El tracker para 75 Hard y retos parecidos en tu iPhone. Sin cuenta y sin suscripción. Tus datos se quedan en tu teléfono.

## Problema

- Llevar un reto de 75 días a mano o en notas es fácil de olvidar. Un día sin registrar puede costarte la racha.
- Las apps de hábitos genéricas no entienden las reglas del reto: reiniciar al Día 1, fallos perdonados, porcentaje mínimo.
- Muchas apps piden cuenta y suscripción, y suben tus fotos de progreso a un servidor.
- Si sales tarde o trabajas de noche, el día no termina a medianoche.

## Público objetivo

- Quienes hacen o quieren empezar 75 Hard, 75 Medium o 75 Soft.
- Gente con retos propios de hábitos de N días: lectura, agua, ejercicio.
- Usuarios de iPhone que cuidan su privacidad y no quieren otra suscripción.
- **Motivación principal:** terminar el reto sin perder la racha por un descuido, y poder enseñar el progreso.

## Funcionalidades clave (→ grid)

**Top 5:**

| #   | Título                              | Beneficio                                                                                         | Icono         | Evidencia (repo `75-hard-challenge`)          |
| --- | ----------------------------------- | ------------------------------------------------------------------------------------------------- | ------------- | --------------------------------------------- |
| 1   | Retos listos en 3 niveles           | 75 Hard, Medium o Soft. Eliges qué tan estricto quieres que sea.                                  | target        | `src/challenges/templates/*.json`, README     |
| 2   | Tu checklist diario                 | Marcas tus tareas en un toque. Cuando terminas la lista, el día queda completo.                   | check-square  | `src/app/(tabs)/today.tsx`, UC-2/3            |
| 3   | Recordatorio "estás por fallar"     | Te avisa antes de que acabe el día, solo si te falta algo.                                        | bell          | `settings/reminders.tsx`, onboarding paso 4   |
| 4   | Fotos de progreso con antes/después | Ves tu cambio día a día. Las fotos se quedan en tu iPhone hasta que tú las compartes.                                         | camera        | `photos/compare.tsx`, UC-10                   |
| 5   | Widgets y Apple Health              | Ves tu avance desde la pantalla de inicio o de bloqueo. Tus entrenamientos marcan la tarea solos. | smartphone    | `targets/widget/`, `settings/health.tsx`      |

**Resto de funcionalidades:**

- **Retos personalizados:** nombre, duración, hasta 12 tareas y tus propias reglas (`challenges/edit.tsx`, UC-12).
- **Exportar e importar retos:** compartes tu reto con amigos como archivo (UC-13).
- **Tu día termina cuando tú decides:** entre las 21:00 y las 06:00 (`settings/day-end.tsx`, D11).
- **Registro de lectura:** libros, páginas, género y resumen. Las páginas suman al contador del día (`reading/add.tsx`, `library.tsx`).
- **Registro de ejercicio:** minutos por día, manuales o desde Apple Health (`(tabs)/exercise.tsx`).
- **Historial de intentos:** cada intento con su mapa de calor y estadísticas. Nunca se borra nada (`attempts/`, UC-6).
- **Reinicio sin culpa:** si fallas, ves lo que lograste y puedes registrar un día que olvidaste (`restart.tsx`, UC-5/8).
- **Compartir:** tarjetas de hito (Día 1, 25, 50 y 75) y foto o antes/después gratis. La cuadrícula de progreso tiene varios diseños: Classic, Recap y transparente (`share.tsx`, UC-11).
- **Atajos y Siri:** ver el progreso de hoy, registrar lectura o entrenamiento (App Intents).
- **Personalización:** 3 temas en modo claro y oscuro, inglés y español (UC-17).

## Cómo funciona (→ pasos)

1. **Elige tu reto:** 75 Hard, Medium, Soft o uno tuyo.
2. **Define tus reglas:** dificultad, si empiezas hoy o mañana, y a qué hora termina tu día.
3. **Marca tu lista cada día.** Los recordatorios y los widgets te mantienen al día.
4. **Mira y comparte tu progreso:** fotos antes/después, historial y cuadrícula.

## Diferenciadores

- **100 % local:** sin cuenta, sin servidor y sin analíticas. En la App Store figura como "Data Not Collected".
- **Gratis:** incluye todo el seguimiento y las opciones para compartir.
- **Comparte tu progreso:** incluye tarjetas de hitos, fotos y la cuadrícula.
- **Entiende las reglas del reto:** reinicio, fallos perdonados, retroceso de días o porcentaje mínimo.
- **Día flexible:** pensado para quien se acuesta tarde o trabaja de noche.
- **Sin culpa:** fallar no borra nada. Tu historial se conserva.

## Precio

Hardline es gratis. Incluye el seguimiento de todos tus retos y todas las
opciones para compartir, incluida la cuadrícula de progreso.

## FAQ (→ objeciones)

- **¿Cuánto cuesta Hardline?** Es gratis, incluida la cuadrícula para compartir.
- **¿Qué pasa con mis fotos y datos?** Se quedan en tu iPhone, y la app borra la ubicación de las fotos. Solo salen si tú los compartes.
- **¿Necesito una cuenta?** No. Abres la app y empiezas.
- **¿Qué pasa si fallo un día?** Depende del nivel. Hard vuelve al Día 1, Medium perdona 3 fallos y Soft nunca reinicia. Además, puedes registrar un día que olvidaste anotar.
- **Me acuesto tarde, ¿cuenta para hoy?** Sí. Tu día puede terminar entre las 21:00 y las 06:00.
- **¿Puedo hacer mi propio reto?** Sí, con hasta 12 tareas y tus propias reglas.
- **¿Hay versión para Android?** No, por ahora solo iPhone (iOS 16.4+, widgets desde iOS 17).
- **¿Funciona con Apple Health?** Es opcional. Si lo activas, tus entrenamientos marcan la tarea solos, y lo que cambies a mano siempre tiene prioridad.

## CTA

- **Principal:** "Empieza tu Día 1". Descarga en la App Store.
- **Secundario:** "Ver cómo funciona".

## Supuestos sin confirmar

1. **Datos al cambiar de iPhone:** no encontré sincronización con iCloud, así que asumo que el historial no se migra solo. Confirmar si la copia de seguridad de iOS lo cubre.
2. **Disponibilidad en la App Store:** la app no está publicada todavía. Confirma el estado de distribución antes de habilitar la descarga.
3. **Uso de "75 Hard" en la landing:** es una marca registrada de su creador (`known-limitations.md` #18). Conviene revisar si puede ir en el titular o solo como descriptor ("para retos tipo 75 Hard").
4. **El nombre "Hardline":** figura como provisional en la documentación.
5. **El titular, el CTA y los iconos:** son propuestas, no copy existente de la app.
