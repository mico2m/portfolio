/* DATOS DEL PORTFOLIO
   Editá este archivo para cambiar textos, años, categorías, links, programas o para sumar videos.
   Cada video es un bloque { ... } dentro de "videos" (separados por coma).
   - cover: ruta de la portada (carpeta covers/). Si la dejás vacía y el video es de YouTube, usa su miniatura.
   - featured: true  -> aparece en «Más relevantes».
   Después de editar, guardá el archivo y subilo (si usás GitHub, Netlify lo publica solo). */
window.PORTFOLIO = {
  "config": {
    "name": "Mirco Moreyra",
    "photo": "assets/foto-63edbc9b.jpg",
    "featuredLabel": "Más relevantes",
    "showAll": true,
    "clientGroups": true,
    "clients": [],
    "title": "Editor de video",
    "ui": {
      "icons": {
        "davinci": "data:image/png;base64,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",
        "premiere": "data:image/png;base64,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",
        "aftereffects": "data:image/png;base64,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",
        "capcut": "data:image/png;base64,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"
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
      "title": "",
      "mode": "custom",
      "list": [
        "premiere",
        "aftereffects",
        "capcut",
        "davinci",
        "photoshop",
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
        "Reels"
      ],
      "year": 2025,
      "duration": "0:43",
      "orientation": "vertical",
      "video": "https://drive.google.com/file/d/1cBlxG_OMYGk9Utk9jbmbPYWsJStXde0i/view?usp=drive_link",
      "cover": "covers/show-de-navidad-bfd73b3f-m.webp",
      "tools": [
        "premiere"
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
        "premiere"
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
      "title": "TomiiGD - TU VEZ (Videoclip)",
      "client": "",
      "category": [
        "Musica"
      ],
      "year": 2026,
      "date": "2026-12-15",
      "duration": "3:06",
      "orientation": "horizontal",
      "video": "https://www.youtube.com/watch?v=D969ZeF_ukk",
      "cover": "covers/tomiigd-tu-vez-videoclip-4b06640a-m.webp",
      "tools": [
        "premiere",
        "aftereffects",
        "blender"
      ],
      "description": "",
      "featured": true,
      "coverW": 800,
      "coverSmall": "covers/tomiigd-tu-vez-videoclip-4b06640a-s.webp",
      "coverSmallW": 400,
      "lqip": "data:image/webp;base64,UklGRpACAABXRUJQVlA4WAoAAAAgAAAAFwAADQAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggogAAALAEAJ0BKhgADgA/AWqsTysmJCIwCAFgIAlsAJ0yhHciwKEBhYACsoky9K1ZuSAA/HcfGIoHgqnjdyuybAqRFlPrIvEot0z8FWS68Lj+bhwoNQWTlpNpTZguM2E/8cbjLT6UFQG8bq2lyJx75a0tIJcis9ednKODGFJyWKh2c2z6B1bFC/NLCk0X705ABDK1LluMwwSsGODGfrhNAkqsPVUAAA=="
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
    }
  ],
  "tools": {}
};
