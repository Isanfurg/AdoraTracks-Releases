# AdoraTracks 0.4.0 · Windows x64

[Visitar la página oficial de AdoraTracks](https://isanfurg.github.io/AdoraTracks-Releases/)

Reproduce pistas separadas, organiza el repertorio y proyecta letras desde un mismo equipo. Funciona sin cuenta, sin activación y sin límite de canciones impuesto por la aplicación. Puedes ensayar y reproducir sin conexión a internet.

[Descargar AdoraTracks 0.4.0 para Windows x64](https://github.com/Isanfurg/AdoraTracks-Releases/releases/download/v0.4.0/AdoraTracks-0.4.0-Windows-x64.exe)

## Licencia de uso

Gratis para uso personal no comercial e iglesias sin fines de lucro. Otros usos requieren autorización previa por escrito. AdoraTracks es de código cerrado. [Leer la licencia](https://isanfurg.github.io/AdoraTracks-Releases/LICENCIA.txt) · [Solicitar permiso](https://github.com/Isanfurg/AdoraTracks-Releases/issues)

## Ayúdanos a seguir sirviendo

Si ha sido de bendición para tu iglesia, puedes [apoyar su desarrollo en Ko-fi](https://ko-fi.com/isanfurg/tip). También puedes ir a **Ajustes → Apoyar**. Tú eliges el monto y confirmas el aporte en Ko-fi. Todas las funciones están disponibles sin aportar.

## Sonido · Novedades de la versión 0.4.0

1. Abre una canción y ajusta las pistas, el EQ y el tono. En **Sonido**, elige uno de seis espacios, escribe un nombre y pulsa **Guardar**. Usa **Aplicar** para recuperarlo. Los ajustes de cada canal se asocian por archivo o nombre. Un canal sin coincidencia mantiene sus valores. Los presets quedan en este PC.
2. Para usar **Clic automático**, comprueba el BPM en Tempo y tonalidad y usa el valor detectado o escribe uno. El compás es la cantidad de pulsos entre acentos. Ajusta el primer pulso en milisegundos desde el comienzo del archivo. El clic es de tempo fijo. Si ya hay una pista de clic, silénciala. La salida inicial es derecha. Prueba el enrutamiento con audífonos antes de enviar audio al público.
3. **Normalizar repertorio** aplica una compensación estimada por canción, antes de los faders, con un máximo de +6 dB. No modifica el original. El volumen maestro, la posición de los faders y el EQ siguen afectando el resultado. No es una medición LUFS.
4. **Tono** procesa la mezcla musical estéreo. Las pistas identificadas por nombre como guía, clic o percusión se mantienen en su tono. Los cambios extremos pueden introducir artefactos. Prueba antes de tocar en vivo.

## Laboratorio

Con la reproducción detenida elige un audio o video local que tengas permiso de procesar y una carpeta de destino. Máximo 15 minutos. El enlace de YouTube es opcional y se guarda como referencia. No se descarga audio del enlace. El análisis local genera una carpeta nueva con bajo, batería, voz y otros instrumentos. Si activas la transcripción en español, también se generan letra.json y letra.txt. Al terminar, pulsa **Abrir pistas en el mezclador**. Revisa separación, letra y tiempos antes de proyectarlos. Los acordes se generan desde la pestaña Acordes.

**Requisitos opcionales del Laboratorio.** El instalador no incluye FFmpeg, Python ni los modelos. Para separar necesitas FFmpeg y Python en el PATH, con NumPy, SoundFile, PyTorch y Demucs en el entorno de ese intérprete y el modelo htdemucs disponible en la caché local. Para transcribir necesitas además openai-whisper y el archivo large-v3-turbo.pt en la carpeta .cache/whisper de tu usuario. Si no tienes Whisper, desmarca la transcripción. Reinicia AdoraTracks tras configurar las dependencias.

Para videos de tu canal, pulsa **Abrir YouTube Studio**, descarga tu propio video desde Contenido y vuelve a **Importar desde Descargas y separar**. El botón abre el navegador. La descarga la realizas en YouTube Studio.

 En CPU puede tardar bastante. No cierres la aplicación durante el análisis. Las funciones habituales de mezcla no requieren estos modelos.

## Exportar una canción con el tono cambiado

En la pestaña Sonido, con la reproducción en pausa, elige el formato y pulsa Exportar mezcla. Todos los formatos son estéreo a 44,1 kHz. WAV usa 24 bits. Para MP3 y M4A elige entre 128, 192, 256 y 320 kbps. FLAC comprime sin pérdida. Los formatos distintos de WAV requieren FFmpeg. El tamaño de FLAC y M4A puede variar según la canción. Antes de guardar verás la duración, el peso estimado y el tiempo aproximado de exportación. Durante el proceso aparecen el progreso y el tiempo restante. La estimación de tiempo toma en cuenta exportaciones anteriores en este equipo. Al terminar se muestra el peso y tiempo reales. El nombre sugerido indica los semitonos. Puedes exportar canciones de hasta 20 minutos. Elige una carpeta fuera de las pistas del proyecto para que la mezcla no se cargue como otro instrumento al volver a explorar el disco.

La mezcla conserva los niveles, los silencios, los solos, el EQ, la normalización y las salidas L/R. Si en vivo envías la música a la izquierda, marca Ignorar rutas L/R para escucharla por ambos canales. El clic y la guía quedan fuera por defecto según los nombres de archivo y pista. Si quieres incluirlos para ensayo, marca Incluir clic y guía y comprueba que no estén silenciados. Si están mezclados dentro del mismo archivo que la música, no pueden quitarse por separado.

## Acordes para la banda

Abre una canción, entra en **Acordes**, elige una pista de piano o guitarra o usa la mezcla automática y pulsa **Generar acordes**. Puedes cambiar de pestaña mientras se analiza. El proceso se realiza en tu PC y admite canciones de hasta 20 minutos. Las sugerencias se guardan localmente por carpeta. Vuelve a analizar si cambias el audio.

Durante la reproducción verás el acorde estimado y el siguiente. Las sugerencias siguen el cambio de tono. En la vista móvil de músicos tienen prioridad los acordes escritos en la letra. Para corregir una línea agrega el acorde entre corchetes, por ejemplo **[Am]Aleluya**. El análisis estima tríadas mayores y menores cada medio segundo. Puede omitir pasajes o confundir inversiones, extensiones y mezclas con mucha percusión. Revisa el resultado antes de tocar en vivo.

## Ajustes

Usa el botón de deslizadores para abrir la ventana de ajustes.

- **Proyecto** permite cargar y recargar carpetas, exportar y abrir proyectos y consultar el diagnóstico. Los proyectos pueden incluir rutas locales. Revisa su contenido antes de compartirlos.
- **Audio y EQ** permite elegir la salida y ajustar graves, medios y agudos de −12 a +12 dB. Pulsa **Plano** para volver a cero.
- **Apariencia** reúne temas, medidores, reproductor y forma de onda.
- **Control móvil** ofrece enlaces para el operador y la banda.
- **Caché** muestra el espacio ocupado por las pistas copiadas de otras unidades. Vaciar las copias no borra los originales. Mantén conectado el disco de origen.

## Carga y repertorio

Al iniciar solo se abre el tema seleccionado y después se prepara el siguiente. Las pistas WAV PCM de 16 y 24 bits compatibles se procesan por bloques durante la lectura.

Al abrir AdoraTracks se carga automáticamente la primera canción del setlist, o la más reciente si la lista está vacía. El audio queda en pausa. Puedes seleccionar otra canción durante el arranque. Si cambias de canción mientras se prepara otra, se cancelan las lecturas pendientes de la anterior. La barra superior conserva su altura durante los cambios de canción y muestra el progreso. Al terminar, comienza a prepararse el siguiente tema.

La lista activa muestra el total de canciones sin un máximo fijo. La biblioteca abre el índice guardado sin volver a explorar el disco. Usa **Revisar rutas** si moviste carpetas o reconectaste un disco. Puedes pulsar **Detener revisión** para no iniciar más lecturas. Las carpetas ya en curso pueden terminar en segundo plano. Una ruta temporalmente inaccesible ya no elimina canciones del setlist. La exploración de carpetas y la preparación de pistas se hacen en paralelo, con prioridad para la canción actual y la siguiente.

## Controles del mezclador

La lista resalta el tema actual y muestra la duración total. Los botones de orden y avance automático actúan sin abrir la canción. En el reproductor despliega **Tempo y tonalidad** para editar el BPM o detectar el tono.

Usa las flechas del mezclador o la barra horizontal para recorrer los canales. El número superior indica el volumen. **M** silencia la pista y **S** permite escucharla en solo. **Quitar solos** devuelve la mezcla sin cambiar los silencios. Los colores se asignan según el nombre de la pista. El naranja identifica clic y guía, el verde marca la base rítmica, el violeta señala voces y el azul distingue los demás canales.

## Instalación

1. En Windows 10 u 11 de 64 bits, abre AdoraTracks-0.4.0-Windows-x64.exe. El instalador añade AdoraTracks al menú Inicio y permite elegir si quieres un acceso en el escritorio.
2. Si Windows indica que falta WebView2, instala el [Runtime Evergreen de Microsoft](https://developer.microsoft.com/microsoft-edge/webview2/) y vuelve a abrir la aplicación. El instalador de AdoraTracks no descarga programas adicionales.
3. En Inicio → AdoraTracks Go, abre **Canción de muestra**. En AdoraTracks pulsa **Cargar carpeta** y selecciona esa carpeta. También puedes pegar esta ruta en el selector de carpetas de Windows.

   %LOCALAPPDATA%\Programs\AdoraTracks Go\Demo

La muestra tiene seis pistas de 72 segundos. Baja el volumen antes de pulsar reproducir. Prueba a silenciar el clic y a escuchar el bajo en solo para comprobar la mezcla.

## Pistas en otras unidades

En Windows, la primera lectura depende de la velocidad del disco original. Para acelerar las siguientes, la aplicación guarda hasta 8 GiB de audio en %LOCALAPPDATA%\AdoraTracksGo\AudioCache. Cuando la copia local de una canción está completa, se abre sin consultar el disco original. Si modificaste las pistas, conecta el disco, pulsa **Biblioteca → Revisar rutas** y vuelve a abrir el tema para leer la nueva versión. Mantén la unidad conectada para los temas sin copia completa. Puedes desactivar y vaciar la caché en los ajustes, también antes de desinstalar.

## Prepara tu repertorio

- **Una canción**. Pon cada instrumento en un archivo separado dentro de una carpeta. Exporta todos desde el mismo instante, incluidos los silencios iniciales. WAV PCM es la opción más sencilla.
- **Una biblioteca**. Guarda una carpeta por canción dentro de una carpeta común y usa **Cargar carpeta raíz**. Agrega temas al setlist, cambia su orden y elige en cuáles quieres continuación automática. La capacidad práctica depende de la memoria del equipo.
- **Mezcla**. Ajusta los niveles, el panorama, el silencio y el solo de las pistas. Revisa la ecualización maestra y el tono antes de tocar.
- **Letras y Stage**. Pega una línea por renglón, inicia la sincronización y marca cada cambio con Espacio. Abre Stage y mueve la ventana a la pantalla de proyección. Ensaya los cambios antes de una presentación.
- **Biblia**. En la sección Biblia elige **Importar Biblia**. Admite XML Beblia, JSON de AdoraTracks, VPL, USFM y ZIP con archivos compatibles. El máximo es 32 MB tanto para el archivo como para el contenido leído al descomprimir. Usa textos que tengas permiso de proyectar. Las traducciones personales no se distribuyen con el instalador.

## Control desde el celular

Conecta el PC y el celular a la misma red privada de confianza. En los ajustes de control móvil elige **Crear enlace móvil**. Si aparecen varias direcciones, elige la correspondiente al Wi-Fi. Si Windows solicita acceso a la red, limítalo a la red privada.

| Código QR | Para quién | Qué permite |
| --- | --- | --- |
| Control | Operador | Manejar reproducción, mezcla y contenido proyectado |
| Músicos | Banda | Seguir la letra y los acordes sin enviar órdenes |

La conexión local usa HTTP sin cifrar. Quien tenga el enlace puede leer el estado compartido de la sesión. Reserva el QR de control para el operador. **Apagar control** invalida ambos enlaces. Puedes habilitar el inicio automático en los ajustes.

## Otras opciones y límites de esta edición

- **Formatos de audio**. La reproducción usa Web Audio en WebView2. Si un archivo no se puede decodificar, la aplicación intenta convertirlo localmente a WAV con FFmpeg. Es opcional y se instala por separado desde [FFmpeg](https://ffmpeg.org/download.html). El ejecutable ffmpeg debe estar en el PATH antes de abrir la aplicación. El límite por conversión es de tres minutos y 512 MiB. El archivo original se conserva.
- **Motor nativo y macOS**. Este instalador es solo para Windows x64. El motor de audio nativo independiente y la distribución verificada para Mac quedan pendientes.
- **Datos**. Los cambios de la sesión y las preferencias se almacenan localmente. Conserva tus carpetas de audio en su ubicación y haz una copia de tus proyectos antes de cambiar de equipo. No hay sincronización en la nube ni recuperación mediante cuenta.

## Actualización y desinstalación

Cierra AdoraTracks y Stage antes de actualizar. El instalador usa la carpeta AdoraTracks Go y deja intacta la instalación anterior de Electron. Para quitar esta edición, busca **AdoraTracks Go** en Aplicaciones instaladas de Windows. La desinstalación conserva tus preferencias, tu biblioteca personal y tus archivos de audio. Los archivos de la carpeta Demo se reemplazan al actualizar, así que guarda tus canciones en otra carpeta.

El instalador no tiene firma digital. Para verificar la descarga compara el resultado de Get-FileHash en PowerShell con la suma SHA-256 distribuida junto al instalador. Los avisos de los componentes incluidos están en TERCEROS.txt.

