/**
 * ===================================
 * TRADUCTOR DE ALFABETO DACTIOLÓGICO BOLIVIANO
 * Script principal con toda la funcionalidad interactiva
 * ===================================
 */

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // VARIABLES GLOBALES Y CONFIGURACIÓN
    // ===================================
    
    // Elementos del DOM
    const elements = {
        textInput: document.getElementById('textInput'),
        translatedText: document.getElementById('translatedText'),
        charCount: document.getElementById('charCount'),
        currentSize: document.getElementById('currentSize'),
        increaseSize: document.getElementById('increaseSize'),
        decreaseSize: document.getElementById('decreaseSize'),
        clearBtn: document.getElementById('clearBtn'),
        copyBtn: document.getElementById('copyBtn'),
        printBtn: document.getElementById('printBtn'),
        downloadPdfBtn: document.getElementById('downloadPdfBtn'),
        notification: document.getElementById('notification'),
        notificationText: document.getElementById('notificationText')
    };
    
    // Configuración inicial
    const config = {
        minFontSize: 12,
        maxFontSize: 72,
        fontSizeStep: 2,
        defaultFontSize: 24,
        maxCharacters: 500,
        notificationDuration: 3000,
        pdfFileName: 'traduccion-dactilologica.pdf'
    };
    
    // Estado de la aplicación
    let state = {
        currentFontSize: config.defaultFontSize,
        isGeneratingPdf: false
    };
    
    // ===================================
    // FUNCIONES DE UTILIDAD
    // ===================================
    
    /**
     * Muestra una notificación al usuario
     * @param {string} message - Mensaje a mostrar
     * @param {string} type - Tipo de notificación (success, error, warning)
     */
    function showNotification(message, type = 'success') {
        elements.notificationText.textContent = message;
        elements.notification.className = `notification ${type}`;
        
        // Forzar reflow para activar la animación
        void elements.notification.offsetWidth;
        
        elements.notification.classList.add('show');
        
        // Ocultar notificación después del tiempo configurado
        setTimeout(() => {
            elements.notification.classList.remove('show');
        }, config.notificationDuration);
    }
    
    /**
     * Actualiza el contador de caracteres
     */
    function updateCharCounter() {
        const currentLength = elements.textInput.value.length;
        elements.charCount.textContent = currentLength;
        
        // Cambiar color si se acerca al límite
        if (currentLength > config.maxCharacters * 0.9) {
            elements.charCount.style.color = 'var(--danger-color)';
        } else if (currentLength > config.maxCharacters * 0.7) {
            elements.charCount.style.color = 'var(--warning-color)';
        } else {
            elements.charCount.style.color = 'var(--text-secondary)';
        }
    }
    
    /**
     * Actualiza el texto traducido en tiempo real
     */
    function updateTranslatedText() {
        const inputText = elements.textInput.value;
        elements.translatedText.textContent = inputText;
        updateCharCounter();
    }
    
    /**
     * Actualiza el display del tamaño de fuente
     */
    function updateSizeDisplay() {
        elements.currentSize.textContent = `${state.currentFontSize}px`;
        elements.translatedText.style.fontSize = `${state.currentFontSize}px`;
    }
    
    /**
     * Aumenta el tamaño de la fuente
     */
    function increaseFontSize() {
        if (state.currentFontSize < config.maxFontSize) {
            state.currentFontSize += config.fontSizeStep;
            updateSizeDisplay();
            
            // Animación sutil
            elements.translatedText.style.transform = 'scale(1.02)';
            setTimeout(() => {
                elements.translatedText.style.transform = 'scale(1)';
            }, 200);
        } else {
            showNotification('Tamaño máximo alcanzado', 'warning');
        }
    }
    
    /**
     * Disminuye el tamaño de la fuente
     */
    function decreaseFontSize() {
        if (state.currentFontSize > config.minFontSize) {
            state.currentFontSize -= config.fontSizeStep;
            updateSizeDisplay();
            
            // Animación sutil
            elements.translatedText.style.transform = 'scale(0.98)';
            setTimeout(() => {
                elements.translatedText.style.transform = 'scale(1)';
            }, 200);
        } else {
            showNotification('Tamaño mínimo alcanzado', 'warning');
        }
    }
    
    /**
     * Limpia todo el contenido
     */
    function clearAll() {
        if (elements.textInput.value.trim() === '') {
            showNotification('No hay texto que limpiar', 'warning');
            return;
        }
        
        // Confirmación si hay mucho texto
        if (elements.textInput.value.length > 50) {
            if (!confirm('¿Estás seguro de que quieres limpiar todo el texto?')) {
                return;
            }
        }
        
        elements.textInput.value = '';
        elements.translatedText.textContent = '';
        updateCharCounter();
        
        // Resetear tamaño de fuente
        state.currentFontSize = config.defaultFontSize;
        updateSizeDisplay();
        
        showNotification('Texto limpiado correctamente', 'success');
        
        // Poner foco en el input
        elements.textInput.focus();
    }
    
    /**
     * Copia el texto al portapapeles
     */
    async function copyToClipboard() {
        const textToCopy = elements.textInput.value;
        
        if (!textToCopy.trim()) {
            showNotification('No hay texto para copiar', 'warning');
            return;
        }
        
        try {
            // Usar la API moderna del portapapeles
            await navigator.clipboard.writeText(textToCopy);
            showNotification('Texto copiado al portapapeles', 'success');
            
            // Animación del botón
            elements.copyBtn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                elements.copyBtn.style.transform = 'scale(1)';
            }, 200);
            
        } catch (err) {
            // Fallback para navegadores antiguos
            try {
                const textArea = document.createElement('textarea');
                textArea.value = textToCopy;
                textArea.style.position = 'fixed';
                textArea.style.opacity = '0';
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
                showNotification('Texto copiado al portapapeles', 'success');
            } catch (fallbackErr) {
                showNotification('Error al copiar el texto', 'error');
                console.error('Error copying to clipboard:', fallbackErr);
            }
        }
    }
    
    /**
     * Función de impresión optimizada
     */
    function printTranslation() {
        const textToPrint = elements.textInput.value;
        
        if (!textToPrint.trim()) {
            showNotification('No hay texto para imprimir', 'warning');
            return;
        }
        
        // Guardar el contenido original
        const originalContent = document.body.innerHTML;
        
        // Crear contenido para impresión
        const printContent = `
            <div style="font-family: 'AlfabetoDactilologico', monospace; font-size: ${state.currentFontSize}px; line-height: 1.8; text-align: center; padding: 20px;">
                <h2 style="font-family: Arial, sans-serif; margin-bottom: 20px; color: #333;">Traducción en Alfabeto Dactilológico Boliviano</h2>
                <div style="border: 2px solid #ddd; padding: 30px; background: #f9f9f9;">
                    ${textToPrint}
                </div>
                <p style="font-family: Arial, sans-serif; margin-top: 20px; font-size: 12px; color: #666;">
                    Generado el ${new Date().toLocaleDateString('es-BO')} a las ${new Date().toLocaleTimeString('es-BO')}
                </p>
            </div>
        `;
        
        // Reemplazar contenido temporalmente
        document.body.innerHTML = printContent;
        
        // Imprimir
        window.print();
        
        // Restaurar contenido original
        setTimeout(() => {
            document.body.innerHTML = originalContent;
            
            // Re-adjuntar los event listeners
            initializeEventListeners();
            
            showNotification('Impresión enviada correctamente', 'success');
        }, 100);
    }
    
    /**
     * Genera y descarga el PDF
     */
    async function generatePdf() {
        const textToExport = elements.textInput.value;
        
        if (!textToExport.trim()) {
            showNotification('No hay texto para exportar', 'warning');
            return;
        }
        
        if (state.isGeneratingPdf) {
            showNotification('Ya se está generando un PDF, por favor espera...', 'warning');
            return;
        }
        
        state.isGeneratingPdf = true;
        elements.downloadPdfBtn.disabled = true;
        elements.downloadPdfBtn.innerHTML = '<span class="btn-icon">⏳</span><span class="btn-text">Generando...</span>';
        
        try {
            // Verificar que las librerías estén cargadas
            if (typeof window.jspdf === 'undefined' || typeof window.html2canvas === 'undefined') {
                throw new Error('Las librerías PDF no están cargadas');
            }
            
            const { jsPDF } = window.jspdf;
            
            // Crear un contenedor temporal para el PDF
            const tempContainer = document.createElement('div');
            tempContainer.style.cssText = `
                position: absolute;
                left: -9999px;
                top: -9999px;
                width: 800px;
                padding: 40px;
                background: white;
                font-family: 'AlfabetoDactilologico', monospace;
                font-size: ${state.currentFontSize}px;
                line-height: 1.8;
                text-align: center;
                border: 1px solid #ddd;
            `;
            
            tempContainer.innerHTML = `
                <h2 style="font-family: Arial, sans-serif; margin-bottom: 30px; color: #333; font-size: 24px;">Traducción en Alfabeto Dactilológico Boliviano</h2>
                <div style="margin-bottom: 30px; padding: 20px; background: #f9f9f9; border-radius: 8px;">
                    ${textToExport}
                </div>
                <p style="font-family: Arial, sans-serif; font-size: 12px; color: #666; margin-top: 20px;">
                    Generado el ${new Date().toLocaleDateString('es-BO')} a las ${new Date().toLocaleTimeString('es-BO')}
                </p>
            `;
            
            document.body.appendChild(tempContainer);
            
            // Capturar el contenido como imagen
            const canvas = await window.html2canvas(tempContainer, {
                scale: 2,
                useCORS: true,
                allowTaint: true,
                backgroundColor: '#ffffff'
            });
            
            // Crear PDF
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });
            
            const imgData = canvas.toDataURL('image/png');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
            
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            
            // Descargar el PDF
            pdf.save(config.pdfFileName);
            
            // Limpiar
            document.body.removeChild(tempContainer);
            
            showNotification('PDF descargado correctamente', 'success');
            
        } catch (error) {
            console.error('Error generating PDF:', error);
            
            // Fallback: método simple de impresión
            try {
                const printWindow = window.open('', '_blank');
                printWindow.document.write(`
                    <html>
                        <head>
                            <title>Traducción Dactilológica</title>
                            <style>
                                @font-face {
                                    font-family: 'AlfabetoDactilologico';
                                    src: url('./fonts/AlfabetoBoliviano.ttf') format('truetype');
                                }
                                body { font-family: 'AlfabetoDactilologico', monospace; font-size: ${state.currentFontSize}px; text-align: center; padding: 40px; }
                                h2 { font-family: Arial, sans-serif; }
                            </style>
                        </head>
                        <body>
                            <h2>Traducción en Alfabeto Dactilológico Boliviano</h2>
                            <div>${textToExport}</div>
                            <p><small>Generado el ${new Date().toLocaleDateString('es-BO')}</small></p>
                        </body>
                    </html>
                `);
                printWindow.document.close();
                printWindow.print();
                
                showNotification('Ventana de impresión abierta', 'success');
            } catch (printError) {
                showNotification('Error al generar PDF. Intenta usar la impresión directa.', 'error');
            }
        } finally {
            state.isGeneratingPdf = false;
            elements.downloadPdfBtn.disabled = false;
            elements.downloadPdfBtn.innerHTML = '<span class="btn-icon">📄</span><span class="btn-text">Descargar PDF</span>';
        }
    }
    
    /**
     * Maneja el cambio de tamaño con el mouse wheel
     */
    function handleWheelResize(event) {
        if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            
            if (event.deltaY < 0) {
                increaseFontSize();
            } else {
                decreaseFontSize();
            }
        }
    }
    
    /**
     * Maneja atajos de teclado
     */
    function handleKeyboardShortcuts(event) {
        // Ctrl/Cmd + Enter: Imprimir
        if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
            event.preventDefault();
            printTranslation();
        }
        
        // Ctrl/Cmd + P: Imprimir (evitar comportamiento por defecto)
        if ((event.ctrlKey || event.metaKey) && event.key === 'p') {
            event.preventDefault();
            printTranslation();
        }
        
        // Ctrl/Cmd + S: Descargar PDF
        if ((event.ctrlKey || event.metaKey) && event.key === 's') {
            event.preventDefault();
            generatePdf();
        }
        
        // Ctrl/Cmd + Shift + C: Copiar
        if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'C') {
            event.preventDefault();
            copyToClipboard();
        }
        
        // Ctrl/Cmd + Shift + L: Limpiar
        if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'L') {
            event.preventDefault();
            clearAll();
        }
        
        // Ctrl/Cmd + Plus/Minus: Ajustar tamaño
        if ((event.ctrlKey || event.metaKey) && (event.key === '+' || event.key === '=')) {
            event.preventDefault();
            increaseFontSize();
        }
        
        if ((event.ctrlKey || event.metaKey) && event.key === '-') {
            event.preventDefault();
            decreaseFontSize();
        }
        
        // Ctrl/Cmd + 0: Resetear tamaño
        if ((event.ctrlKey || event.metaKey) && event.key === '0') {
            event.preventDefault();
            state.currentFontSize = config.defaultFontSize;
            updateSizeDisplay();
            showNotification('Tamaño de fuente restablecido', 'success');
        }
    }
    
    /**
     * Inicializa todos los event listeners
     */
    function initializeEventListeners() {
        // Eventos de entrada
        elements.textInput.addEventListener('input', updateTranslatedText);
        elements.textInput.addEventListener('paste', () => {
            // Pequeño delay para que el texto pegado se procese
            setTimeout(updateTranslatedText, 10);
        });
        
        // Eventos de control de tamaño
        elements.increaseSize.addEventListener('click', increaseFontSize);
        elements.decreaseSize.addEventListener('click', decreaseFontSize);
        
        // Eventos de botones
        elements.clearBtn.addEventListener('click', clearAll);
        elements.copyBtn.addEventListener('click', copyToClipboard);
        elements.printBtn.addEventListener('click', printTranslation);
        elements.downloadPdfBtn.addEventListener('click', generatePdf);
        
        // Eventos de teclado y ratón
        document.addEventListener('keydown', handleKeyboardShortcuts);
        elements.translatedText.addEventListener('wheel', handleWheelResize);
        
        // Prevenir comportamiento por defecto en algunos eventos
        elements.textInput.addEventListener('keydown', function(event) {
            if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
            }
        });
        
        // Auto-guardado en localStorage (opcional)
        elements.textInput.addEventListener('input', function() {
            try {
                localStorage.setItem('dactilologico-text', elements.textInput.value);
                localStorage.setItem('dactilologico-fontsize', state.currentFontSize);
            } catch (e) {
                // Ignorar errores de localStorage
            }
        });
    }
    
    /**
     * Carga datos guardados (si existen)
     */
    function loadSavedData() {
        try {
            const savedText = localStorage.getItem('dactilologico-text');
            const savedFontSize = localStorage.getItem('dactilologico-fontsize');
            
            if (savedText) {
                elements.textInput.value = savedText;
                updateTranslatedText();
            }
            
            if (savedFontSize) {
                state.currentFontSize = parseInt(savedFontSize, 10);
                updateSizeDisplay();
            }
        } catch (e) {
            // Ignorar errores de localStorage
        }
    }
    
    /**
     * Inicialización de la aplicación
     */
    function initializeApp() {
        console.log('🚀 Inicializando Traductor Dactilológico Boliviano...');
        
        // Configurar estado inicial
        updateSizeDisplay();
        updateCharCounter();
        
        // Cargar datos guardados
        loadSavedData();
        
        // Inicializar event listeners
        initializeEventListeners();
        
        // Poner foco en el input
        elements.textInput.focus();
        
        // Mostrar mensaje de bienvenida
        setTimeout(() => {
            showNotification('¡Bienvenido! Escribe texto para comenzar', 'success');
        }, 500);
        
        console.log('✅ Traductor Dactilológico inicializado correctamente');
        
        // Detectar si la fuente personalizada está cargada
        setTimeout(() => {
            const testElement = document.createElement('span');
            testElement.style.fontFamily = 'AlfabetoDactilologico';
            testElement.style.position = 'absolute';
            testElement.style.visibility = 'hidden';
            testElement.textContent = 'Test';
            document.body.appendChild(testElement);
            
            const computedStyle = window.getComputedStyle(testElement);
            const fontFamily = computedStyle.fontFamily;
            
            document.body.removeChild(testElement);
            
            if (!fontFamily.includes('AlfabetoDactilologico')) {
                console.warn('⚠️ La fuente AlfabetoDactilologico no está cargada. Usando fuente alternativa.');
                showNotification('La fuente dactilológica no está disponible. Se usará una fuente alternativa.', 'warning');
            }
        }, 1000);
    }
    
    // ===================================
    // INICIALIZAR APLICACIÓN
    // ===================================
    
    initializeApp();
    
    // Exponer funciones globales para depuración (opcional)
    window.TraductorDactilologico = {
        showNotification,
        updateTranslatedText,
        increaseFontSize,
        decreaseFontSize,
        clearAll,
        copyToClipboard,
        printTranslation,
        generatePdf,
        state,
        config
    };
});