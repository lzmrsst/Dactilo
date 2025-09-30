# Traductor de Alfabeto Dactilológico Boliviano

Una aplicación web interactiva y responsiva que permite traducir texto normal al alfabeto dactilológico boliviano utilizando una fuente personalizada.

## 🚀 Características Principales

- ✅ **Traducción en tiempo real**: Escribe y ve instantáneamente la traducción
- ✅ **Control de tamaño**: Ajusta dinámicamente el tamaño de la fuente (12px - 72px)
- ✅ **Impresión optimizada**: Imprime solo el contenido traducido
- ✅ **Descarga en PDF**: Genera archivos PDF con la traducción
- ✅ **Diseño responsivo**: Funciona perfectamente en móviles y escritorio
- ✅ **Atajos de teclado**: Accesos rápidos para todas las funciones
- ✅ **Auto-guardado**: Guarda tu progreso en el navegador
- ✅ **Notificaciones elegantes**: Feedback visual para todas las acciones

## 📁 Estructura del Proyecto

```
traductor_dactilologico/
├── index.html              # Página principal
├── style.css               # Estilos completos y responsivos
├── script.js               # Lógica JavaScript completa
├── README.md               # Este archivo
└── fonts/
    ├── README.md           # Instrucciones para la fuente
    └── AlfabetoBoliviano.ttf  # Fuente personalizada (debe agregar)
```

## 🛠️ Instalación y Uso

1. **Clonar o descargar** los archivos del proyecto
2. **Agregar la fuente**: Coloca el archivo `AlfabetoBoliviano.ttf` en la carpeta `fonts/`
3. **Abrir en navegador**: Abre `index.html` en tu navegador web preferido

## 🎯 Funcionalidades Detalladas

### Interfaz Principal
- **Área de texto**: Campo de entrada con límite de 500 caracteres
- **Área de traducción**: Muestra el texto convertido en tiempo real
- **Contador de caracteres**: Indicador visual del límite de caracteres
- **Controles de tamaño**: Botones para ajustar el tamaño de la fuente

### Panel de Control
- **🗑️ Limpiar**: Elimina todo el contenido con confirmación
- **📋 Copiar**: Copia el texto al portapapeles
- **🖨️ Imprimir**: Abre diálogo de impresión optimizado
- **📄 Descargar PDF**: Genera y descarga archivo PDF

### Atajos de Teclado
- `Ctrl/Cmd + Enter`: Imprimir traducción
- `Ctrl/Cmd + P`: Imprimir (anula comportamiento por defecto)
- `Ctrl/Cmd + S`: Descargar PDF
- `Ctrl/Cmd + Shift + C`: Copiar texto
- `Ctrl/Cmd + Shift + L`: Limpiar todo
- `Ctrl/Cmd + Plus/Minus`: Ajustar tamaño de fuente
- `Ctrl/Cmd + 0`: Restablecer tamaño de fuente
- `Ctrl/Cmd + Rueda del ratón`: Ajustar tamaño en área de traducción

## 🎨 Características de Diseño

### Responsividad
- **Desktop**: Diseño completo con todas las funciones
- **Tablet**: Layout adaptado con botones verticales
- **Móvil**: Interfaz optimizada para pantallas táctiles

### Temas y Modos
- **Modo claro**: Diseño por defecto con gradientes modernos
- **Modo oscuro**: Se activa automáticamente según preferencias del sistema
- **Alto contraste**: Mejor accesibilidad para usuarios con discapacidad visual

### Animaciones y Transiciones
- Animaciones suaves de entrada (fade-in)
- Transiciones interactivas en botones
- Feedback visual en todas las acciones
- Reducción de movimiento para usuarios sensibles

## 🔧 Configuración Técnica

### Dependencias Externas
- **jsPDF**: Para generación de PDF (CDN)
- **html2canvas**: Para capturar contenido como imagen (CDN)
- **Google Fonts**: Inter font para tipografía principal

### Compatibilidad
- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+
- ✅ Navegadores móviles modernos

### Características de Accesibilidad
- Navegación completa por teclado
- Roles ARIA apropiados
- Contraste de color WCAG AA
- Etiquetas descriptivas
- Focus visible mejorado

## 📱 Uso en Dispositivos Móviles

### Optimizaciones
- Botones táctiles de 44px mínimo
- Zoom de pinch-to-zoom habilitado
- Orientación horizontal y vertical
- Teclado virtual optimizado

### Limitaciones Móviles
- La función de descarga PDF puede variar según el navegador
- Se recomienda usar la función de impresión nativa

## 🔒 Privacidad y Datos

### Almacenamiento Local
- Los datos se guardan localmente usando `localStorage`
- No se envía información a servidores externos
- El usuario puede limpiar los datos en cualquier momento

### Seguridad
- No se recopilan datos personales
- No se utilizan cookies de seguimiento
- Código abierto y transparente

## 🐛 Solución de Problemas

### Problemas Comunes

**La fuente no se carga correctamente**
- Verifica que el archivo `AlfabetoBoliviano.ttf` esté en la carpeta `fonts/`
- Asegúrate de que el archivo tenga el nombre exacto
- Reinicia el navegador después de agregar la fuente

**El PDF no se genera**
- Verifica tu conexión a internet (requiere las librerías CDN)
- Intenta usar la función de impresión directa
- Deshabilita bloqueadores de ventanas emergentes

**El texto no se traduce**
- Asegúrate de estar escribiendo en el campo correcto
- Verifica que la fuente esté cargada correctamente
- Revisa la consola del navegador para errores

## 🤝 Contribuciones

Este proyecto es de código abierto. Las contribuciones son bienvenidas:

1. Reporta problemas (issues)
2. Sugerencias de mejoras
3. Pull requests con nuevas funcionalidades

## 📄 Licencia

Este proyecto está bajo licencia MIT. Puedes usarlo, modificarlo y distribuirlo libremente.

## 📞 Contacto

Para preguntas o soporte:
- Crea un issue en el repositorio
- Revisa la documentación incluida

---

**Nota importante**: Para un funcionamiento completo, asegúrate de incluir el archivo de fuente `AlfabetoBoliviano.ttf` en la carpeta `fonts/`. Sin este archivo, la aplicación seguirá funcionando pero mostrará una fuente alternativa.