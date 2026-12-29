/* DATOS DEL PORTFOLIO
   Editá este archivo para cambiar textos, años, categorías, links, programas o para sumar videos.
   Cada video es un bloque { ... } dentro de "videos" (separados por coma).
   - cover: ruta de la portada (carpeta covers/). Si la dejás vacía y el video es de YouTube, usa su miniatura.
   - featured: true  -> aparece en «Más relevantes».
   Después de editar, guardá el archivo y subilo (si usás GitHub, Netlify lo publica solo). */
window.PORTFOLIO = {
  "config": {
    "name": "Mirco Moreyra",
    "photo": "",
    "featuredLabel": "Más relevantes",
    "showAll": true,
    "clientGroups": true,
    "clients": [],
    "title": "Editor de video",
    "ui": {
      "lbl": {
        "reel": "VER DEMOREEL"
      },
      "icons": {
        "davinci": "assets/icono-ec28f56e.png",
        "premiere": "assets/icono-5d154d14.png",
        "aftereffects": "assets/icono-900ff270.png",
        "capcut": "assets/icono-09850a1e.png",
        "blender": "assets/icono-f664d793.png",
        "audition": "assets/icono-40e6ad55.png",
        "photoshop": "assets/icono-0586a686.png"
      },
      "bg": {
        "img": "assets/fondo-eb90cb3d.webp",
        "op": 100,
        "gi": 99,
        "gs": 20,
        "x": 28,
        "scale": 126,
        "y": 56,
        "ge": 65,
        "gm": 14,
        "fade": 77
      },
      "hide": {
        "avatar": true,
        "also": true
      },
      "bt": {
        "reelbtn": {
          "fx": "glow",
          "htext": "#000000",
          "hfill": "#ffffff",
          "w": 202
        },
        "btn": {
          "fx": "glow",
          "htext": "#000000",
          "hfill": "#ffffff",
          "w": 508,
          "type": "outline"
        },
        "contbtn": {
          "fx": "glow",
          "htext": "#000000",
          "hfill": "#ffffff",
          "w": 508,
          "type": "outline"
        }
      },
      "tf": {
        "programs": {
          "x": 0,
          "y": 0,
          "s": 1
        },
        "also": {
          "x": 0,
          "y": 0,
          "s": 1
        },
        "secv": {
          "x": 0,
          "y": -1,
          "s": 1
        }
      },
      "egg": {
        "by": {
          "premiere": {
            "audio": "assets/easter-83b25288.mp3",
            "name": "Phil Collins - In the Air Tonight - Rewind Music (mp3cut.net).mp3"
          }
        }
      }
    },
    "showCount": false,
    "also": [
      {
        "label": "Modelado y Animación 3D",
        "url": "3d",
        "desc": "Personajes, escenas y animaciones"
      }
    ],
    "alsoTitle": "También hago esto",
    "tagline": "¡Hola! soy Mirco y tengo +8 años de experiencia editando videos utilizando multiples programas.",
    "location": "Buenos Aires, Argentina",
    "intro": {
      "on": false,
      "showPhoto": true,
      "hint": true,
      "card": {
        "bg": "glass",
        "c1": "#6d4aff",
        "c2": "#ff4fa3",
        "angle": 135,
        "border": 1,
        "bcolor": "#ffffff",
        "bop": 35,
        "radius": 36,
        "width": 860,
        "pad": 56,
        "shadow": true
      },
      "text": {
        "font": "",
        "tsize": 76,
        "tweight": 800,
        "tcolor": "#f5f6ff",
        "ssize": 20,
        "scolor": "#c9cbe6"
      },
      "btn": {
        "bg": "solid",
        "c1": "#ffffff",
        "c2": "#9b7bff",
        "color": "#111122",
        "size": 16,
        "radius": 999,
        "border": 0,
        "bcolor": "#ffffff"
      },
      "anim": {
        "enter": "rise",
        "loop": "none"
      },
      "buttons": [
        {
          "label": "Ver proyectos",
          "kind": "section",
          "target": "projects"
        },
        {
          "label": "Contacto",
          "kind": "section",
          "target": "contact",
          "outline": true
        }
      ]
    },
    "programs": {
      "on": true,
      "title": "PROGRAMAS QUE DOMINO",
      "mode": "custom",
      "list": [
        "premiere",
        "aftereffects",
        "capcut",
        "davinci",
        "photoshop",
        "audition",
        "blender"
      ]
    },
    "does": [
      {
        "label": "Edición de video",
        "url": "/"
      },
      {
        "label": "Animación 3D",
        "url": "/3d"
      },
      {
        "label": "Diseño gráfico",
        "url": "/diseno"
      }
    ],
    "aboutFacts": [],
    "services": [],
    "quotes": [],
    "links": [],
    "socials": [
      {
        "type": "instagram",
        "label": "mirco.moreyra",
        "url": "https://www.instagram.com/mirco.moreyra/"
      },
      {
        "type": "email",
        "label": "Mirco Moreyra",
        "url": "mirco.moreyra72@gmail.com"
      },
      {
        "type": "linkedin",
        "label": "Mirco Moreyra",
        "url": "https://www.linkedin.com/in/mircomoreyra/"
      },
      {
        "type": "youtube",
        "label": "mirkuwu_yt",
        "url": "https://www.youtube.com/@mirkuwu_yt"
      }
    ]
  },
  "videos": [
    {
      "title": "LIONEL SCALONI, DESTINADO A SER CAMPEÓN | CONTRA TODO PRONOSTICO",
      "client": "ETER Escuela de Comunicación",
      "category": [
        "Documental"
      ],
      "year": 2026,
      "date": "2026-10-28",
      "duration": "8:59",
      "orientation": "horizontal",
      "video": "https://www.youtube.com/watch?v=BSdXZy2ZKls",
      "cover": "covers/lionel-scaloni-destinado-a-ser-campe-088500c4-m.webp",
      "tools": [
        "premiere",
        "photoshop"
      ],
      "description": "Este video-podcast fue realizado como parte de un trabajo universitario de la carrera de Producción Audiovisual en ETER Escuela de Comunicación y adaptado al formato audiovisual para su publicación en la plataforma de YouTube,",
      "featured": true,
      "coverW": 800,
      "coverSmall": "covers/lionel-scaloni-destinado-a-ser-campe-088500c4-s.webp",
      "coverSmallW": 400,
      "lqip": "data:image/webp;base64,UklGRroAAABXRUJQVlA4IK4AAAAQBACdASoYAA4APwForE6rJaQiMAgBYCAJbAC/OYzkyWHLlz0ZwA1icAD+tp50dCaYEN36JfdVNsBeo/SCqC5InpoEgIBXITyZztRKcnfUPOucZYh54tB62ZIbMkiMcDzTbM1r4aqily7NV9jQOZvuktEK/rNqFOROK/oujYu7i5B0RcDtboEn0MG8aUKbVDMjYA+hThzcc2EAgwUXTyE7YDtTSXfHXpPPK1ScAAA="
    },
    {
      "title": "NOTICIAS ASCENSO 2026",
      "client": "DE POTRERO",
      "category": [
        "Reels"
      ],
      "year": 2026,
      "date": "2026-11-10",
      "duration": "",
      "orientation": "vertical",
      "video": "https://www.instagram.com/reel/Dfk4rJlBmCH/",
      "cover": "covers/noticias-ascenso-2026-7cc51256-m.webp",
      "tools": [
        "capcut"
      ],
      "description": "",
      "coverW": 360,
      "coverSmall": "covers/noticias-ascenso-2026-7cc51256-s.webp",
      "coverSmallW": 180,
      "lqip": "data:image/webp;base64,UklGRvQAAABXRUJQVlA4IOgAAACwBgCdASoYACsAPwF4slSrJyQjJWmZYCAJZwDKBbgR/IuJRG8g9kLjo4Vz8jXv2Po1kpmqoxsZhnoz2G+OBAD+wCK49/1EmyPXBhcvbsvp3pg2j7JW7k/Srf3+Q921+NZDLc9cLqGa8Z1Z6ilo6QufYVSO3V77wA+N5vkHDFgkeOj4liJHhfi1PsN/MIAMOtST7hPAmOfdKvlL4jDIdJMvT34Ff1XM7HP23j5Gmb8q/9JpAmEVOlCmA6/DhfeXVQCAYHWHyKUQ2jSs0Clt6z5DuVsX5ZN7DOHJcaPPi5YFWyC9yEjTAAAA"
    },
    {
      "title": "AMISTOSOS SELECCIÓN ARGENTINA 2026",
      "client": "DE POTRERO",
      "category": [
        "Reels"
      ],
      "year": 2026,
      "date": "2026-11-09",
      "duration": "1:22",
      "orientation": "vertical",
      "video": "https://drive.google.com/file/d/1l6jlIWEGS96mzMOBkrYd8Avk1oBBPCo9/view?usp=drive_link",
      "cover": "covers/amistosos-seleccion-argentina-2026-7cc51256-m.webp",
      "tools": [
        "capcut"
      ],
      "description": "",
      "coverW": 360,
      "coverSmall": "covers/amistosos-seleccion-argentina-2026-7cc51256-s.webp",
      "coverSmallW": 180,
      "lqip": "data:image/webp;base64,UklGRvQAAABXRUJQVlA4IOgAAACwBgCdASoYACsAPwF4slSrJyQjJWmZYCAJZwDKBbgR/IuJRG8g9kLjo4Vz8jXv2Po1kpmqoxsZhnoz2G+OBAD+wCK49/1EmyPXBhcvbsvp3pg2j7JW7k/Srf3+Q921+NZDLc9cLqGa8Z1Z6ilo6QufYVSO3V77wA+N5vkHDFgkeOj4liJHhfi1PsN/MIAMOtST7hPAmOfdKvlL4jDIdJMvT34Ff1XM7HP23j5Gmb8q/9JpAmEVOlCmA6/DhfeXVQCAYHWHyKUQ2jSs0Clt6z5DuVsX5ZN7DOHJcaPPi5YFWyC9yEjTAAAA"
    },
    {
      "title": "VLOG KAWAII FEST",
      "client": "ARTIK(Youtuber)",
      "category": [
        "Humor"
      ],
      "year": 2025,
      "duration": "8:15",
      "orientation": "horizontal",
      "video": "https://www.youtube.com/watch?v=uZXDVQJ9dtY",
      "cover": "",
      "tools": [
        "premiere"
      ],
      "description": ""
    },
    {
      "title": "ME FUNAN EN PLENO 2021",
      "client": "ARTIK(Youtuber)",
      "category": [
        "Humor"
      ],
      "year": 2021,
      "duration": "6:14",
      "orientation": "horizontal",
      "video": "https://www.youtube.com/watch?v=LoGI29DRvjk",
      "cover": "",
      "tools": [
        "premiere"
      ],
      "description": ""
    },
    {
      "title": "HAXBALL CON AMIGOS",
      "client": "",
      "category": [
        "Gameplays"
      ],
      "year": 2022,
      "duration": "4:47",
      "orientation": "horizontal",
      "video": "https://youtu.be/2slYG7DhLfQ",
      "cover": "",
      "tools": [
        "premiere"
      ],
      "description": "Un Gameplays con amigos del juego HaxBall, un juego multijugador de navegador."
    },
    {
      "title": "SUPER MARIO 64 MULTIJUGADOR",
      "client": "",
      "category": [
        "Gameplays"
      ],
      "year": 2024,
      "duration": "1:11",
      "orientation": "horizontal",
      "video": "https://youtu.be/f6lAuJs3ML8",
      "cover": "",
      "tools": [
        "premiere"
      ],
      "description": ""
    },
    {
      "title": "TERROR NAVIDEÑO | GARRYS MOD CON AMIGOS",
      "client": "",
      "category": [
        "Gameplays"
      ],
      "year": 2024,
      "duration": "8:48",
      "orientation": "horizontal",
      "video": "https://youtu.be/TdIoI7uVzHQ",
      "cover": "",
      "tools": [
        "premiere"
      ],
      "description": ""
    },
    {
      "title": "EL POLICIA, EL ALBAÑIL Y EL COLECTIVERO | GTA V ONLINE",
      "client": "",
      "category": [
        "Gameplays"
      ],
      "year": 2023,
      "duration": "5:55",
      "orientation": "horizontal",
      "video": "https://youtu.be/t_RrU9braLw",
      "cover": "",
      "tools": [
        "premiere"
      ],
      "description": ""
    },
    {
      "title": "HABLEMOS DE VARICES",
      "client": "Dra. Carolina Mendes",
      "category": [
        "Reels"
      ],
      "year": 2026,
      "date": "2026-11-09",
      "duration": "1:39",
      "orientation": "vertical",
      "video": "https://drive.google.com/file/d/1IcglUxSAjkbuegRFeE3R5DTwyjMHNoLM/view?usp=sharing",
      "cover": "covers/hablemos-de-varices-6d25add4-m.webp",
      "tools": [
        "premiere",
        "photoshop"
      ],
      "description": "",
      "coverW": 360,
      "coverSmall": "covers/hablemos-de-varices-6d25add4-s.webp",
      "coverSmallW": 180,
      "lqip": "data:image/webp;base64,UklGRs4AAABXRUJQVlA4IMIAAACwBQCdASoYACsAPvlkqk6qpSOiOrM4AVAfCWYAsO3cAfFbOOD8DWCVWM4F6Plgi/HDxks/rAAA/u7SV4+R2EN2HL+j/u/9SU0DGO+FeIeXE7oQ2axlGJeGfUSKAWCR3ZHo0bARqzYYuHbuaiAasdMoTfjrwFu0WCgq3Qo0ahwRdLxAEGA6AWLV19GpR5MvTYbJulJIw378GmCOehO4eDvh7HbmyD8Fx0GV7Xdu06/REeTdiz6UWUHQFSPQ3tVKBNAAAA=="
    },
    {
      "title": "SIN ENTREGAR | CORTOMETRAJE",
      "client": "ETER Escuela de Comunicación",
      "category": [
        "Humor"
      ],
      "year": 2026,
      "duration": "3:01",
      "orientation": "horizontal",
      "video": "https://youtu.be/MzHGpJkYjLM",
      "cover": "",
      "tools": [
        "aftereffects",
        "photoshop",
        "premiere",
        "blender"
      ],
      "description": "¿Que costo tiene grabar un cortometraje un día antes de la fecha de entrega?"
    },
    {
      "title": "RENOVACIÓN DE BELTRAN",
      "client": "DE POTRERO",
      "category": [
        "Reels"
      ],
      "year": 2026,
      "date": "2026-11-12",
      "duration": "0:31",
      "orientation": "vertical",
      "video": "https://drive.google.com/file/d/1WI0HPZDTyOwc-VbD40Er6mzImEojkMwK/view?usp=sharing",
      "cover": "covers/renovacion-de-beltran-7cc51256-m.webp",
      "tools": [
        "capcut"
      ],
      "description": "",
      "coverW": 360,
      "coverSmall": "covers/renovacion-de-beltran-7cc51256-s.webp",
      "coverSmallW": 180,
      "lqip": "data:image/webp;base64,UklGRvQAAABXRUJQVlA4IOgAAACwBgCdASoYACsAPwF4slSrJyQjJWmZYCAJZwDKBbgR/IuJRG8g9kLjo4Vz8jXv2Po1kpmqoxsZhnoz2G+OBAD+wCK49/1EmyPXBhcvbsvp3pg2j7JW7k/Srf3+Q921+NZDLc9cLqGa8Z1Z6ilo6QufYVSO3V77wA+N5vkHDFgkeOj4liJHhfi1PsN/MIAMOtST7hPAmOfdKvlL4jDIdJMvT34Ff1XM7HP23j5Gmb8q/9JpAmEVOlCmA6/DhfeXVQCAYHWHyKUQ2jSs0Clt6z5DuVsX5ZN7DOHJcaPPi5YFWyC9yEjTAAAA"
    },
    {
      "title": "FERNANDO PEÑA, EL HOMBRE DE LAS MIL VOCES | MINIBIOGRAFÍA",
      "client": "ETER Escuela de Comunicación",
      "category": [
        "Documental"
      ],
      "year": 2026,
      "date": "2026-11-14",
      "duration": "5:54",
      "orientation": "horizontal",
      "video": "https://www.youtube.com/watch?v=Mm4df8hB9I8&t=3s",
      "cover": "covers/el-hombre-de-las-mil-voces-minibio-d-29d8d2fb-m.webp",
      "tools": [
        "premiere",
        "aftereffects",
        "photoshop"
      ],
      "description": "Fernando Peña fue un conductor de radio y actor (que detestaba a los actores) que se caracterizó por su humor ácido y su capacidad de interpretar múltiples personajes. Con una personalidad sin filtros, Peña hizo estallar de risa a los oyentes durante mas de una década.\nEn este video repasamos su trayectoria y conmemoramos su figura histórica en la radio y televisión Argentina.",
      "featured": true,
      "coverW": 800,
      "coverSmall": "covers/el-hombre-de-las-mil-voces-minibio-d-29d8d2fb-s.webp",
      "coverSmallW": 400,
      "lqip": "data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAABQBACdASoYAA4APwForE6rJiQiMAgBYCAJZQDImYyotQTQU7N5cv8vqWwAAP7ABowIsa68Z1kT4hcqYuDbZjsiqiraZtDUgOPnLqUpi1VMhd1u7DrbVUyAiv05udH617rgpab+SpbmMmPNBZVm2iZ5I+LwdJh2R5VKWHw8NkrdEbjR6ERO+IVW/74knmLDJ3CbAAAA"
    },
    {
      "title": "EN LA BOCA DEL LOBO PRESENTACIÓN",
      "client": "ETER Escuela de Comunicación",
      "category": [
        "Otros"
      ],
      "year": 2025,
      "date": "2025-10-22",
      "duration": "1:01",
      "orientation": "horizontal",
      "video": "https://youtu.be/XfI9hbJZe84",
      "cover": "covers/en-la-boca-del-lobo-presentacion-e0a7246d-m.webp",
      "tools": [
        "premiere",
        "aftereffects",
        "blender",
        "gemini"
      ],
      "description": "",
      "featured": true,
      "coverW": 800,
      "coverSmall": "covers/en-la-boca-del-lobo-presentacion-e0a7246d-s.webp",
      "coverSmallW": 400,
      "lqip": "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAABQAwCdASoYAA4APwFqrU6rJiQiMAgBYCAJaQAAWleaRi+VAAD+8qQp/vMdrrIuHNHcNjrvcddZRX/pBycfmXGblKi8q22pmBv5R54QAAA="
    },
    {
      "title": "SHOW 7 DE MARZO",
      "client": "Mala Muerte",
      "category": [
        "Reels"
      ],
      "year": 2025,
      "duration": "0:43",
      "orientation": "vertical",
      "video": "https://drive.google.com/file/d/1kGpJlObjiuMN60LCCNyLMsxuV9IxL3Hs/view?usp=sharing",
      "cover": "covers/show-7-de-marzo-bbd995ee-m.webp",
      "tools": [
        "premiere",
        "blender"
      ],
      "description": "",
      "coverW": 360,
      "coverSmall": "covers/show-7-de-marzo-bbd995ee-s.webp",
      "coverSmallW": 180,
      "lqip": "data:image/webp;base64,UklGRvoAAABXRUJQVlA4IO4AAADwBgCdASoYACsAPwF2tFQrJqSjJWmZYCAJQBerBH3/A8IzPxDX4AzSoaxDS/BocSBbBJ9pN1IciVBOu+jI06nAAP7vV8HD3cQ9E+dYWvtNtU/KKnt8jnbvefWg3xVWJY+F8RZ/uYUPpQtWvv6qD1Z1IARZZzS1VfnmwEav2UsAzqVBPe0qJxm89h3tZzhBA2idcqvsyfB38ZSyR+cfl8i2pT1GmiajLj+V+mjMIuL+/+xdcBbYPMNLNcDiK6HIYPpXddssU+wwCv6p/ViRO9NbnZTsE5l5xNHGZRzHNFjRqjYx72K1rLop4DrGAAAA"
    },
    {
      "title": "SHOW DE NAVIDAD",
      "client": "Mala Muerte",
      "category": [
        "Humor"
      ],
      "year": 2025,
      "duration": "0:43",
      "orientation": "horizontal",
      "video": "https://drive.google.com/file/d/1cBlxG_OMYGk9Utk9jbmbPYWsJStXde0i/view?usp=drive_link",
      "cover": "covers/show-de-navidad-bfd73b3f-m.webp",
      "tools": [
        "premiere",
        "davinci"
      ],
      "description": "",
      "coverW": 360,
      "coverSmall": "covers/show-de-navidad-bfd73b3f-s.webp",
      "coverSmallW": 180,
      "lqip": "data:image/webp;base64,UklGRhYBAABXRUJQVlA4IAoBAACwBgCdASoYACsAPwFsr1MrJSQiqrgKAWAgCWcAxNsyabKpEVAPf4c9QR3FI2vvMv6k/nBcfztyc4ifsBeuAAD+8RY2/l4wVwJiVF7l7/lB7Axv9cCFMdA3Uf+3A2d63kS1l3rHaS9+EC8jKhL+eqScNRW5iuJyT8gL9fkAAqo1KZeFQ+pp7yIgtSwfXlW67tJFtjI9v9TnR3OeGe9hUVfIDmuZPv/fKcG08r1lxwRGSFnP9um3oYNONg+blE/w5JRs4nT4f1rzV16eJv0Yrk3fa+qJWziDzFkFUBzcn2EyAe3q6BgSzwa2K634EkLFzUz08jN1O9zjIOS0qRV2YiyAtprVuL8DkdgAAA=="
    },
    {
      "title": "PRESENTACIÓN BAJISTA",
      "client": "Mala Muerte",
      "category": [
        "Otros"
      ],
      "year": 2025,
      "duration": "0:43",
      "orientation": "horizontal",
      "video": "https://drive.google.com/file/d/1Gbe4zEbhvW3FzXTv_BrXCfHYka6yUWis/view?usp=drive_link",
      "cover": "covers/presentacion-bajista-ff2ef1de-m.webp",
      "tools": [
        "premiere",
        "davinci"
      ],
      "description": "",
      "coverW": 360,
      "coverSmall": "covers/presentacion-bajista-ff2ef1de-s.webp",
      "coverSmallW": 180,
      "lqip": "data:image/webp;base64,UklGRs4AAABXRUJQVlA4IMIAAADQBQCdASoYACsAPwFssFErJaSiqrgMAWAgCWcAx+Qen72LYLeDy19mO9xioScD032p8+dRJ2AUAP70OB0gn26G0d/3+20oreXsE4bbxcYSiYQlZnt956Wy5dLv4v0USFMHG2N9hI9tZRWPkzew3yyHNQPzXHtXyh+U43kYzjTP+QWgGtQng8CGFk9fQvE9EYNo6ePdLL2uBV7x24NfKFXJL/ZLzgpSVest2R+guqHx6JvCYkLfB2dlfYTG8/chEsAAAA=="
    },
    {
      "title": "NO FUIMO A TWITCH",
      "client": "ARTIK(Youtuber)",
      "category": [
        "Humor"
      ],
      "year": 2020,
      "date": "2020-10-28",
      "duration": "4:50",
      "orientation": "horizontal",
      "video": "https://www.youtube.com/watch?v=nz58pdvfSk4",
      "cover": "",
      "tools": [
        "premiere",
        "photoshop"
      ],
      "description": ""
    },
    {
      "title": "24 HORAS SIN DORMIR EN 6 HORAS",
      "client": "ARTIK(Youtuber)",
      "category": [
        "Humor"
      ],
      "year": 2021,
      "date": "2021-08-10",
      "duration": "8:43",
      "orientation": "horizontal",
      "video": "https://www.youtube.com/watch?v=qcVP6xSmj34",
      "cover": "",
      "tools": [
        "premiere",
        "photoshop"
      ],
      "description": ""
    },
    {
      "title": "AYUDO A MI HERMANA CON LA TAREA PT 2",
      "client": "ARTIK(Youtuber)",
      "category": [
        "Humor"
      ],
      "year": 2024,
      "date": "2024-01-22",
      "duration": "4:13",
      "orientation": "horizontal",
      "video": "https://www.youtube.com/watch?v=mooGzabADHs&t=81s",
      "cover": "",
      "tools": [],
      "description": ""
    },
    {
      "title": "DYLAN & AMIGOS",
      "client": "Dylan Maingne",
      "category": [
        "Humor"
      ],
      "year": 2025,
      "date": "2025-01-08",
      "duration": "1:43",
      "orientation": "horizontal",
      "video": "https://vimeo.com/1247116281?share=copy&fl=sv&fe=ci#t=0",
      "cover": "covers/dylan-amigos-c2eb8d00-m.webp",
      "tools": [
        "premiere"
      ],
      "description": "",
      "coverW": 800,
      "coverSmall": "covers/dylan-amigos-c2eb8d00-s.webp",
      "coverSmallW": 400,
      "lqip": "data:image/webp;base64,UklGRqoAAABXRUJQVlA4IJ4AAADQAwCdASoYAA4APwForE6rJiQiMAgBYCAJZwAD5YoFQdt4FDKb5mAA/gSLSpTVZjT1dcneYCAiXno0XR2G+6sC1tin+ubkN7AGDVpmV+NAwe6ehkAuyL3f4g3UFThj+9Hp5jFlA7lMs/H1fVCp2O7y1TxF4NJ/+IpdVqKcN2vhKsXYW7oCRhJAfGlLQwEv7TkWCN8QxZkr8YaJhq4AAA=="
    },
    {
      "title": "AY QUE MIEDO",
      "client": "Dylan Maingne",
      "category": [
        "Reels",
        "Humor"
      ],
      "year": 2023,
      "date": "2023-11-13",
      "duration": "0:45",
      "orientation": "vertical",
      "video": "https://vimeo.com/1247117400?share=copy&fl=sv&fe=ci#t=0",
      "cover": "covers/ay-que-miedo-cdfba739-m.webp",
      "tools": [
        "premiere"
      ],
      "description": "",
      "coverW": 360,
      "coverSmall": "covers/ay-que-miedo-cdfba739-s.webp",
      "coverSmallW": 180,
      "lqip": "data:image/webp;base64,UklGRgoBAABXRUJQVlA4IP4AAADQBQCdASoYACsAPwFys1MrJqSipWsxYCAJZgALACXqe97xX8OnrJ/JVBxFZTNil69iWOIaDYAAAP7wQef/6yeyoQBUabgq6a/wyMUkAL9B7GB7dBmnRhQzrrgNGI7i5IQSuWLuY30VT/b6WolqaPIVJC+GsztgQBvYDSF6FeGX2dd0S7FhBipGh6W0/rKtXpOIfw4SbeInxVkj2nCtI9QZSr6Zo9cLrdRivawxR7UWrdAw8zdmY9w/c787b5qsg+ngl8VkKrFUHrz/eIvxXOEhD+oi7e4R7sDxFL8Y0ARfeJdjbclt8cK5H1P5ygawC9nGDmInCPjGDcVulQAAAA=="
    },
    {
      "title": "TomiiGD - TU VOZ (Videoclip)",
      "client": "TomiiGD(Artista)",
      "category": [
        "Musica"
      ],
      "year": 2026,
      "date": "2026-12-15",
      "duration": "3:06",
      "orientation": "horizontal",
      "video": "https://www.youtube.com/watch?v=D969ZeF_ukk",
      "cover": "covers/tomiigd-tu-voz-videoclip-6b67102f-m.webp",
      "tools": [
        "premiere",
        "aftereffects",
        "blender"
      ],
      "description": "",
      "featured": true,
      "coverW": 800,
      "coverSmall": "covers/tomiigd-tu-voz-videoclip-6b67102f-s.webp",
      "coverSmallW": 400,
      "lqip": "data:image/webp;base64,UklGRpQCAABXRUJQVlA4WAoAAAAgAAAAFwAADQAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggpgAAAJAEAJ0BKhgADgA/AWisTqsmJCIwCAFgIAlsAJ0yhHciwAChMt1ZBFY7ot/PAAD8dx8YigeCqeN3K7JsCjBowSh3HFdU+P+9aeu+JFOwKw191LcTUNm4+e2vH7tVk+HPlJzoP9PtJIjhwlD8WHC6VUs/W4/mKoOMXvQ0+dvmczPA0C53fG9YS6YDdbGU692vbyYQQJWDejyLh64+gETW/8yj9IKIAAA="
    },
    {
      "title": "CELESTINO ROMAGNOLI Y SU MUSEO DE MEMORIAS",
      "client": "ETER Escuela de Comunicación",
      "category": [
        "Documental"
      ],
      "year": 2026,
      "date": "2026-12-04",
      "duration": "6:30",
      "orientation": "horizontal",
      "video": "https://youtu.be/BdHURBKx1b4",
      "cover": "covers/celestino-romagnoli-y-su-museo-de-me-1912a3d4-m.webp",
      "tools": [
        "premiere"
      ],
      "description": "Celestino, un inmigrante italiano de 1940 nos cuenta como fue su pequeña vida en Italia, como tuvo que adaptarse al pisar el suelo Argentino y rehacer su vida en mas de una ocasión.\n\nEste trabajo fue realizado para la materia Iluminación y Cámara de la carrera de Producción Audiovisual del instituto ETER Escuela de Comunicación.",
      "featured": true,
      "coverW": 800,
      "coverSmall": "covers/celestino-romagnoli-y-su-museo-de-me-1912a3d4-s.webp",
      "coverSmallW": 400,
      "lqip": "data:image/webp;base64,UklGRmYCAABXRUJQVlA4WAoAAAAgAAAAFwAADQAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggeAAAANADAJ0BKhgADgA/AXqwUKsopKKwCAFgIAlAAAtyHbCBTG3CUDBZwAD+8qHUFX1ZVWJKb8NnKpfGmovab4KUw9Ng+RteEDbuAIZDah6smvLSG/lv7tYbCC4Hz+OV3iZrJSbAJXkglaB95cM3VVTpqgsZFfVOdz0wAA=="
    },
    {
      "title": "PIRATAS DEL JENGIBRE | SEA OF THIEVES",
      "client": "",
      "category": [
        "Gameplays"
      ],
      "year": 2026,
      "date": "2026-12-29",
      "duration": "5:32",
      "orientation": "horizontal",
      "video": "https://youtu.be/PGvrmatHeZo?si=KEktuJGRZpdrnkIq",
      "cover": "covers/piratas-del-jengibre-sea-of-thieves-f59815be-m.webp",
      "tools": [
        "premiere",
        "aftereffects"
      ],
      "description": "",
      "coverW": 800,
      "coverSmall": "covers/piratas-del-jengibre-sea-of-thieves-f59815be-s.webp",
      "coverSmallW": 400,
      "lqip": "data:image/webp;base64,UklGRp4CAABXRUJQVlA4WAoAAAAgAAAAFwAADQAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggsAAAAHAEAJ0BKhgADgA/AWisTqsmJCIwCAFgIAlAE6Axa9zFoUbY610mFjH4AB4AAP6YJKuQtRHM8Do8liXP6py5ETpO1gFFS7Wo3bzlfX3bIYNdVUCagUU7pjY7zZKn2vWRj0I4P8WjZijvXJDfSh5H/19sNQ9Sql0zpJFYHo9ZvaJOv5ouST18Z478CuEoGIikxmzren7hMdJNkufj/SL1n1tCjHLOLkHa1KiRTRNYJgAA"
    }
  ],
  "tools": {}
};
