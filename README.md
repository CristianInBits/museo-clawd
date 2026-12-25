# 🖼️ museo-clawd

Mod de Claude Code con veintiocho temas para la aplicación de escritorio. Cada tema pinta los colores de la aplicación, pone una escena que se mueve despacio detrás de la conversación y lleva un motivo animado junto a la línea que dice qué está haciendo Claude. Los temas se eligen en el Museo, un panel encima de la caja de texto con un Clawd pintor que hace de guía.

Es un proyecto de la comunidad, sin relación con Anthropic. Clawd es la mascota de Claude.

<p align="center">
  <img src="imagenes/ventana-anillos.png" width="820" alt="La aplicación de escritorio de Claude con el tema Anillos: un planeta gigante con anillos a la derecha, estrellas sobre un fondo casi negro y, por encima, una pregunta en una placa de color arena y su respuesta en un panel negro medio transparente, con un planeta pequeño junto al título">
</p>

## 🎨 Los temas

Están en nueve salas: Neón nocturno, Aurora, Bushidō, Espacio profundo, Valhalla, Olimpo, Esparta, Kemet y Nochebuena. Todos son para el modo oscuro y dejan despejado el centro de la escena, que es donde va la conversación. También dan estilo a los mensajes: los tuyos van en un rótulo de neón en Neón nocturno, en una placa de hielo en Aurora, en una hoja de pergamino en Bushidō, en una placa de color arena en Espacio profundo, en una tabla de madera en Valhalla, en una placa de mármol en Olimpo, en una de bronce en Esparta, en una placa de lapislázuli en Kemet y en papel de regalo en Nochebuena.

<p align="center">
  <img src="imagenes/temas.png" width="820" alt="Las escenas de los veintiocho temas, una fila por sala: Circuito, Horizonte y Constelación en Neón nocturno; Boreal, Austral y Bruma en Aurora; Ronin, Katana y Fortaleza en Bushidō; Singularidad, Anillos y Teselado en Espacio profundo; Drakkar, Jarl, Yggdrasil y Thor en Valhalla; Santuario, Zeus y Oráculo en Olimpo; Hoplita, Falange y Termópilas en Esparta; Faraón, Anubis y Jeroglíficos en Kemet; y Abeto, Aldea y Trineo en Nochebuena">
</p>

## 🖱️ Cómo se usa

<p align="center">
  <img src="imagenes/museo-espacio.png" width="820" alt="El Museo en la sala Espacio profundo: arriba, los botones de las nueve salas, Sin tema y la cruz que lo cierra; el Clawd pintor con su bocadillo, que dice cómo es Anillos; y los cuadros de Singularidad, Anillos y Teselado con sus placas, el de Anillos con el marco dorado">
</p>

`/tema` abre el Museo. Los botones de arriba cambian de sala, la placa de cada cuadro pone ese tema y el tema puesto lleva el marco dorado. `/tema anillos`, o el nombre de cualquier otro tema, lo pone directamente, y `/tema no` lo quita. El tema que elijas se guarda para todas tus sesiones.

## 📦 Instalación

🖥️ **En la app de escritorio:** pulsa el botón + junto al cuadro de texto, después **Plugins**, **Add marketplace** con `CristianInBits/museo-clawd`, y luego **Add plugin**.

⌨️ **En una terminal**, como PowerShell en Windows o Terminal en Mac:

```
claude plugin install museo-clawd --marketplace CristianInBits/museo-clawd
```

## 🔄 Actualizar

Ejecuta en una terminal estas dos órdenes, en este orden, y después escribe `/reload-plugins` en una sesión abierta o abre una nueva:

```
claude plugin marketplace update museo-clawd
claude plugin update museo-clawd@museo-clawd
```

## 📌 A tener en cuenta

- Hace falta una versión de la aplicación de escritorio que dibuje temas. La aplicación del móvil dibuja el fondo y los colores, pero no el Museo, y la terminal y los editores no dibujan temas.
- Si en el sistema tienes activada la opción de reducir el movimiento, las escenas se quedan quietas.
- Solo puede haber un tema a la vez, así que conviene no tener otro mod de temas.
- El sistema de mods de Claude Code está en fase de pruebas y puede cambiar entre versiones.

## ⚖️ Licencia

MIT, ver `LICENSE`. Los dibujos son propios: los de Neón nocturno y Aurora están escritos a mano, y los demás los calculan los generadores de `herramientas/`. El dibujo del Clawd pintor viene de [clawd-pet](https://github.com/abderrahimghazali/clawd-pet), de Abderrahim Ghazali, con licencia MIT (ver `LICENSE-clawd-pet.txt`).
