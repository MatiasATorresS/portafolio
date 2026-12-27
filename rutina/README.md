# BASE — Entrenamiento en casa

PWA en español para acompañar una rutina inicial de fuerza con mancuernas ajustables. Está pensada para móvil, puede instalarse desde el navegador y conserva el registro en el almacenamiento local del dispositivo.

## Incluye
- Tres sesiones de cuerpo completo (A, B y C) para alternar en días no consecutivos.
- Instrucciones breves, rangos de repeticiones y descansos.
- Registro de peso, repeticiones y series completadas.
- Progresión inicial de 2 series y aumento a 3 en los ejercicios principales después de seis sesiones guardadas.
- Historial y exportación JSON.
- Service worker para volver a abrir la app sin conexión después de la primera carga.

## Instalar en Android
Abre la URL de la app en Chrome, toca el botón de instalación de la esquina superior derecha o el menú ⋮ y elige **Instalar aplicación** / **Añadir a pantalla de inicio**.

## Datos
Los registros se guardan únicamente en localStorage. No hay cuenta, backend ni sincronización entre dispositivos. Exporta el historial desde la pestaña Progreso antes de borrar los datos del navegador o cambiar de teléfono.

## Desarrollo
Es una app estática: HTML, CSS y JavaScript sin dependencias de ejecución.
