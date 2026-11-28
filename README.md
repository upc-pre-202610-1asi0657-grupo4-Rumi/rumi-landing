# Rumi Landing

Landing page oficial de Rumi, una plataforma de monitoreo estructural sísmico de Kuntur Labs.

## Vista local

Abre `index.html` en un navegador. La página usa HTML, CSS y JavaScript vanilla y funciona sin instalación ni servidor. Manrope, el mapa y WhatsApp requieren conexión.

```text
index.html
assets/
  css/styles.css
  js/main.js
  js/i18n.js
  img/rumi-logo.png
  img/rumi-isotipo.png
```

La interfaz usa Manrope, con la fuente del sistema como respaldo. Los colores base son `--primary` (`#124B4D`), `--graphite` (`#202829`) y `--white` (`#FFFFFF`). Los fondos y bordes usan tonos derivados, como `--tint` (`#EEF4F4`) y `--line` (`#D5E1E1`).

El cotizador abre con 40 departamentos, plan anual y el kit desmarcado. Los botones de cuenta y los enlaces legales muestran «Próximamente» hasta que el equipo proporcione sus destinos. La solicitud de cotización se prepara en WhatsApp.

## Checklist de pruebas manuales

- [ ] Abrir `index.html` directamente. Comprobar la vista a 360 px, en tablet y en desktop. Revisar también el ancho mínimo de 320 px.
- [ ] Cambiar entre ES y EN. Revisar los textos, los montos, el título de la pestaña y el mensaje de WhatsApp. Recargar para comprobar la persistencia.
- [ ] Abrir el menú móvil con el teclado. Verificar el foco, cerrar con Esc y comprobar que también cierra al seguir un enlace o hacer clic fuera.
- [ ] Activar el kit. Comprobar el rango de S/ 3 894 a S/ 4 720 y su reparto por departamento. Con 40 departamentos, el rango individual es de S/ 97,35 a S/ 118,00.
- [ ] Probar entradas vacías, negativas, decimales y fuera de rango. Comprobar la sincronización del control deslizante y el aviso a partir de 101 departamentos.
- [ ] Revisar los costos mensuales por departamento. El desglose anual del edificio debe ser S/ 2 388 en el plan mensual y S/ 1 990 en el anual.

| Departamentos | Plan mensual | Plan anual |
|---:|---:|---:|
| 10 | S/ 19,90 | S/ 16,58 |
| 40 | S/ 4,98 | S/ 4,15 |
| 100 | S/ 1,99 | S/ 1,66 |

## Flujo de trabajo

- `main` contiene las versiones publicadas y `develop` integra los cambios en desarrollo.
- Las ramas `feature/*` salen de `develop` y se integran por pull request hacia `develop`.
- Las ramas `release/*` salen de `develop`. Se integran en `main` y de vuelta en `develop`.
- Las ramas `hotfix/*` salen de `main` y se integran en `main` y `develop`.
- Escribe los mensajes de commit en inglés con [Conventional Commits](https://www.conventionalcommits.org/).
