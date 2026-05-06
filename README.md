# Riwi Explorer 3D

Demo web 3D independiente para recorrer una reconstruccion modular inspirada en Riwi Medellin.

El objetivo del proyecto es mostrar una experiencia navegable de 2 a 3 minutos donde una persona pueda conocer una recepcion inspirada en las fotos reales, zona de computadores/labs, coworking, sala de charla, TV interactivo, puntos de informacion y un mini reto.

## Estado actual

Este repositorio contiene un MVP funcional construido desde cero. No depende del proyecto `riwi-nexus` y esta pensado para vivir como repositorio independiente.

Actualmente incluye:

- Escena 3D navegable en navegador.
- Avatar controlable con teclado.
- Animacion procedural de caminata para el avatar.
- Camara orbital de seguimiento.
- Controles para girar, acercar, alejar, ocultar UI y activar vista general.
- Recepcion inspirada en las fotos: mostrador oscuro, cubierta madera, pared con logo, plantas, vines, luces lineales, torniquetes, columnas y piso tipo baldosa.
- Logo Riwi con capas visuales, brillo, halo y luz.
- Zona de labs con mesas, computadores, torres, sillas, pared azul y vidrio con franja Riwi.
- Zona de charla/mentorias.
- Zona de coworking.
- TV interactivo con enlace de YouTube precargado.
- Panel para pegar un enlace de video/publicidad y reproducirlo.
- Hotspots que actualizan el contenido del recorrido.
- Mini reto con progreso segun zonas visitadas.

## Stack

- Next.js 15
- React 19
- React Three Fiber
- Three.js
- Drei
- Zustand
- Lucide React
- CSS global sin framework externo

Todo lo usado es gratis/open source.

## Requisitos

Instalar:

- Node.js 20 o superior
- npm

El proyecto fue probado con Node.js 24 y npm 11.

## Como arrancar

Desde la carpeta del proyecto:

```bash
npm install
npm run dev
```

Luego abrir:

```text
http://127.0.0.1:3000
```

Tambien puede abrirse en:

```text
http://localhost:3000
```

## Build de produccion

Para validar que el proyecto compila:

```bash
npm run build
```

Para ejecutar el build:

```bash
npm run start
```

## Controles

- `W` / `ArrowUp`: avanzar
- `S` / `ArrowDown`: retroceder
- `A` / `ArrowLeft`: moverse a la izquierda
- `D` / `ArrowRight`: moverse a la derecha
- `Q`: girar camara a la izquierda
- `E`: girar camara a la derecha
- Arrastrar sobre la escena: girar camara
- Rueda del mouse: acercar o alejar
- Boton de vista amplia: cambia entre camara de avatar y vista general
- Boton de ojo: oculta/muestra paneles para ver el entorno limpio
- Botones de zoom: acercar/alejar
- Botones de rotacion: girar la camara

## Rutas del recorrido

Los puntos del tour estan definidos en:

```text
src/lib/tour.js
```

Zonas actuales:

- `reception`: recepcion principal
- `turnstiles`: ingreso/torniquetes
- `labs`: zona de computadores
- `training`: sala de charla y mentorias
- `coworking`: espacio colaborativo
- `media`: TV interactivo
- `challenge`: mini reto

## Estructura

```text
riwi-explorer-3d/
  public/
  src/
    app/
      globals.css
      layout.jsx
      page.jsx
    components/
      ExplorerClient.jsx
      RiwiExplorer.jsx
      scene/
        Scene.jsx
        WorldParts.jsx
    lib/
      tour.js
      useExplorerStore.js
  .gitignore
  jsconfig.json
  next.config.mjs
  package-lock.json
  package.json
  README.md
  IMPLEMENTACION_RIWI_EXPLORER_3D.txt
```

## Archivos principales

- `src/app/page.jsx`: entrada de la pagina.
- `src/components/ExplorerClient.jsx`: carga dinamica cliente para evitar SSR en la escena 3D.
- `src/components/RiwiExplorer.jsx`: HUD, controles, paneles, TV interactivo y canvas.
- `src/components/scene/Scene.jsx`: escena principal, movimiento, camara y hotspots.
- `src/components/scene/WorldParts.jsx`: piezas 3D modulares del mundo.
- `src/lib/tour.js`: definicion de zonas, textos y pasos del mini reto.
- `src/lib/useExplorerStore.js`: estado global con Zustand.

## Notas de implementacion

La escena usa geometria procedural en lugar de modelos descargados. Esto permite avanzar rapido, mantener el proyecto liviano y evitar problemas de licencias. El siguiente salto de calidad recomendado es reemplazar el avatar, plantas, sillas y computadores por modelos `.glb` gratuitos con licencia permitida.

## Repositorio

Repositorio destino:

```text
https://github.com/monterrosag18/Riwi3d.git
```
