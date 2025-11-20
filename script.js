// Configuración de EmailJS ACTUALIZADA
const EMAILJS_CONFIG = {
    SERVICE_ID: 'service_g6ejysj',
    TEMPLATE_ID: 'template_wxpei0n', 
    PUBLIC_KEY: 'x20uAZQ9XR_eBlNTe'
};

// Configuración de WhatsApp ACTUALIZADA
const WHATSAPP_CONFIG = {
    PHONE_NUMBER: '593985161593',
    DEFAULT_MESSAGE: '¡Hola! Estoy interesado en Brainlish y me gustaría obtener más información.'
};

// Inicializar EmailJS con manejo de errores mejorado
function initEmailJS() {
    if (typeof emailjs !== 'undefined') {
        try {
            emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
            console.log('✅ EmailJS inicializado correctamente');
            return true;
        } catch (error) {
            console.error('❌ Error al inicializar EmailJS:', error);
            return false;
        }
    } else {
        console.error('❌ EmailJS no está cargado');
        return false;
    }
}

// Función para abrir WhatsApp
function openWhatsApp(message = WHATSAPP_CONFIG.DEFAULT_MESSAGE) {
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${WHATSAPP_CONFIG.PHONE_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
}

// Configuración de navegación entre secciones
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    console.log('🔧 Configurando navegación...');

    // Crear overlay para el menú móvil
    function createOverlay() {
        const existingOverlay = document.querySelector('.menu-overlay');
        if (existingOverlay) {
            existingOverlay.remove();
        }
        
        const overlay = document.createElement('div');
        overlay.className = 'menu-overlay';
        document.body.appendChild(overlay);
        return overlay;
    }

    // Función para cerrar el menú móvil
    function closeMobileMenu() {
        if (hamburger) hamburger.classList.remove('active');
        if (navMenu) navMenu.classList.remove('active');
        
        const overlay = document.querySelector('.menu-overlay');
        if (overlay) {
            overlay.classList.remove('active');
            setTimeout(() => {
                if (overlay.parentNode) {
                    overlay.parentNode.removeChild(overlay);
                }
            }, 300);
        }
        
        document.body.style.overflow = 'auto';
    }

    // Función para abrir el menú móvil
    function openMobileMenu() {
        if (hamburger) hamburger.classList.add('active');
        if (navMenu) navMenu.classList.add('active');
        
        const overlay = createOverlay();
        setTimeout(() => {
            overlay.classList.add('active');
        }, 10);
        
        document.body.style.overflow = 'hidden';
        
        // Cerrar menú al hacer clic en overlay
        overlay.addEventListener('click', closeMobileMenu);
    }

    // Toggle del menú hamburguesa
    if (hamburger) {
        hamburger.addEventListener('click', function(e) {
            e.stopPropagation();
            if (navMenu.classList.contains('active')) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });
    }

    // Función para cambiar de sección
    function showSection(sectionId) {
        console.log('🔄 Mostrando sección:', sectionId);
        
        // Ocultar todas las secciones
        sections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Mostrar la sección objetivo
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            
            // Scroll suave al inicio
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            
            // Actualizar URL sin recargar
            history.pushState(null, null, `#${sectionId}`);
        }
    }

    // Función para actualizar enlace activo
    function setActiveNavLink(sectionId) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
                link.classList.add('active');
            }
        });
    }

    // Navegación entre secciones
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            
            // Cerrar menú móvil si está abierto
            if (window.innerWidth <= 768) {
                closeMobileMenu();
            }
            
            // Actualizar enlace activo
            setActiveNavLink(targetId);
            
            // Mostrar sección
            showSection(targetId);
        });
    });

    // Configurar navegación del footer
    const footerLinks = document.querySelectorAll('.footer-links a');
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const navLink = document.querySelector(`.nav-link[href="#${targetId}"]`);
            if (navLink) {
                navLink.click();
            }
        });
    });

    // Navegación inicial basada en hash de URL
    function handleInitialNavigation() {
        const hash = window.location.hash.substring(1);
        if (hash) {
            const targetSection = document.getElementById(hash);
            if (targetSection) {
                setActiveNavLink(hash);
                showSection(hash);
            }
        } else {
            // Mostrar sección de inicio por defecto
            setActiveNavLink('inicio');
            showSection('inicio');
        }
    }

    // Manejar navegación con botones de retroceso/avance
    window.addEventListener('popstate', function() {
        const hash = window.location.hash.substring(1);
        if (hash) {
            setActiveNavLink(hash);
            showSection(hash);
        }
    });

    // Cerrar menú al redimensionar la ventana
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
    });

    // Inicializar navegación
    handleInitialNavigation();
}

// Configuración del formulario de contacto - CORREGIDA
function setupContactForm() {
    const contactForm = document.getElementById('order-form');
    const formMessages = document.getElementById('form-messages');

    if (!contactForm) {
        console.log('❌ Formulario de contacto no encontrado');
        return;
    }

    console.log('✅ Configurando formulario de contacto...');

    // Validación en tiempo real
    setupFormValidation();

    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        console.log('📤 Formulario enviado...');
        
        if (!validateForm()) {
            showFormMessage('Por favor, completa todos los campos obligatorios correctamente.', 'error');
            return;
        }

        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        
        // Mostrar estado de carga
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
        submitButton.disabled = true;

        try {
            // Verificar que EmailJS esté cargado
            if (typeof emailjs === 'undefined') {
                throw new Error('EmailJS no está disponible. Verifica que el script esté cargado correctamente.');
            }

            // Obtener datos del formulario
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            console.log('📝 Datos del formulario:', data);

            // PARÁMETROS CORREGIDOS - EXACTAMENTE como en tu template
            const templateParams = {
                plan: getPlanName(data.plan_interes),
                nombre: data.nombre,
                email: data.email,
                telefono: data.telefono || 'No proporcionado',
                mensaje: data.mensaje || 'No hay mensaje adicional',
                fecha: new Date().toLocaleString('es-ES'),
                organizacion: data.organizacion || 'No especificada'
            };

            console.log('📧 Enviando email con parámetros CORREGIDOS:', templateParams);
            console.log('🔑 Service ID:', EMAILJS_CONFIG.SERVICE_ID);
            console.log('📋 Template ID:', EMAILJS_CONFIG.TEMPLATE_ID);

            // Validar parámetros requeridos
            if (!templateParams.nombre || !templateParams.email) {
                throw new Error('Faltan campos requeridos: nombre y email');
            }

            // ENVÍO SIMPLE Y DIRECTO - igual que tu línea original pero con parámetros
            const response = await emailjs.send(
                "service_g6ejysj",
                "template_wxpei0n",
                templateParams
            );

            console.log('✅ Email enviado exitosamente:', response);
            
            // Mostrar mensaje de éxito
            const successMessage = `¡Solicitud enviada con éxito!<br><br>
            <strong>Resumen de tu solicitud:</strong><br>
            • Plan seleccionado: ${templateParams.plan}<br>
            • Nombre: ${templateParams.nombre}<br>
            • Email: ${templateParams.email}<br>
            • Teléfono: ${templateParams.telefono}<br>
            • Organización: ${templateParams.organizacion}<br><br>
            <p>Te contactaremos dentro de 24-48 horas. Revisa tu bandeja de entrada y spam.</p>`;
            
            showFormMessage(successMessage, 'success');
            contactForm.reset();
            resetFormValidation();
            
        } catch (error) {
            console.error('❌ Error al enviar el formulario:', error);
            
            let errorMessage = 'Error al enviar el mensaje. Por favor, inténtalo de nuevo.';
            
            // Mensajes de error más específicos
            if (error.status === 400) {
                errorMessage = 'Error en la configuración del formulario. Verifica los datos ingresados.';
            } else if (error.status === 429) {
                errorMessage = 'Demasiados intentos. Por favor, espera unos minutos antes de intentar nuevamente.';
            } else if (error.text && error.text.includes('Template not found')) {
                errorMessage = 'Error de configuración: Template no encontrado. Contacta al administrador.';
            } else if (error.message && error.message.includes('Timeout')) {
                errorMessage = 'El servidor no respondió a tiempo. Verifica tu conexión e intenta nuevamente.';
            } else if (error.message && error.message.includes('EmailJS no está disponible')) {
                errorMessage = 'Error de configuración. Recarga la página e intenta nuevamente.';
            }
            
            showFormMessage(errorMessage, 'error');
            
            // Mostrar detalles del error en consola para debugging
            console.error('Detalles del error:', {
                status: error.status,
                text: error.text,
                message: error.message
            });
            
        } finally {
            // Restaurar botón
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
        }
    });

    // Limpiar mensajes al cambiar campos
    contactForm.addEventListener('input', function() {
        clearFormMessages();
    });
}

// Obtener nombre del plan seleccionado - MEJORADA
function getPlanName(planValue) {
    const plans = {
        'basico': 'Plan Básico - $15/mes',
        'premium': 'Plan Premium - $25/mes (20% OFF)',
        'institucional': 'Plan Institucional - $199/año',
        'estudiante': 'Descuento Estudiantil (30% OFF)',
        'personalizado': 'Plan Personalizado'
    };
    
    const planName = plans[planValue] || 'Plan no especificado';
    console.log('📋 Plan seleccionado:', planValue, '->', planName);
    return planName;
}

// Configurar validación en tiempo real
function setupFormValidation() {
    const form = document.getElementById('order-form');
    if (!form) return;
    
    form.addEventListener('input', function(e) {
        const target = e.target;
        if (target.hasAttribute('required')) {
            validateField(target);
        }
    });

    form.addEventListener('change', function(e) {
        const target = e.target;
        if (target.hasAttribute('required')) {
            validateField(target);
        }
    });
}

// Validar campo individual
function validateField(field) {
    const errorElement = document.getElementById(`${field.id}-error`);
    if (!errorElement) return true;
    
    if (!field.value.trim()) {
        showFieldError(field, 'Este campo es obligatorio');
        return false;
    }

    if (field.type === 'email' && !isValidEmail(field.value)) {
        showFieldError(field, 'Por favor ingresa un email válido');
        return false;
    }

    if (field.id === 'telefono' && field.value && !isValidPhone(field.value)) {
        showFieldError(field, 'Por favor ingresa un número de teléfono válido');
        return false;
    }
    
    if (field.id === 'plan-interes' && !field.value) {
        showFieldError(field, 'Por favor selecciona un plan');
        return false;
    }

    clearFieldError(field);
    return true;
}

// Validar formulario completo
function validateForm() {
    const form = document.getElementById('order-form');
    if (!form) return false;
    
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });

    return isValid;
}

// Mostrar error en campo
function showFieldError(field, message) {
    const errorElement = document.getElementById(`${field.id}-error`);
    if (!errorElement) return;
    
    field.classList.add('error');
    field.classList.remove('success');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

// Limpiar error de campo
function clearFieldError(field) {
    const errorElement = document.getElementById(`${field.id}-error`);
    if (!errorElement) return;
    
    field.classList.remove('error');
    field.classList.add('success');
    errorElement.classList.remove('show');
}

// Resetear validación del formulario
function resetFormValidation() {
    const form = document.getElementById('order-form');
    if (!form) return;
    
    const errorMessages = form.querySelectorAll('.error-message');
    const fields = form.querySelectorAll('input, select, textarea');
    
    errorMessages.forEach(error => error.classList.remove('show'));
    fields.forEach(field => {
        field.classList.remove('error', 'success');
    });
}

// Mostrar mensajes del formulario
function showFormMessage(message, type) {
    const messagesDiv = document.getElementById('form-messages');
    if (!messagesDiv) return;
    
    messagesDiv.innerHTML = `
        <div class="message-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    messagesDiv.className = `form-messages ${type} show`;
    
    // Scroll a mensajes
    messagesDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    setTimeout(() => {
        messagesDiv.classList.remove('show');
    }, 10000);
}

// Limpiar mensajes del formulario
function clearFormMessages() {
    const messagesDiv = document.getElementById('form-messages');
    if (messagesDiv) {
        messagesDiv.classList.remove('show');
    }
}

// Validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validar teléfono (formato básico)
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

// Configurar botones de WhatsApp
function setupWhatsAppButtons() {
    console.log('📱 Configurando botones de WhatsApp...');
    
    // Botón flotante de WhatsApp
    const whatsappFloat = document.querySelector('.whatsapp-float');
    if (whatsappFloat) {
        whatsappFloat.addEventListener('click', function(e) {
            e.preventDefault();
            openWhatsApp();
        });
    }
    
    // Botón de WhatsApp en la sección de contacto
    const whatsappBtn = document.querySelector('.btn-whatsapp');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openWhatsApp();
        });
    }
}

// Configurar botones CTA
function setupCTAButtons() {
    console.log('🔗 Configurando botones CTA...');
    
    // Botones que navegan a otras secciones
    const ctaButtons = document.querySelectorAll('a[href^="#"]');
    ctaButtons.forEach(button => {
        if (button.getAttribute('href') !== '#') {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const navLink = document.querySelector(`.nav-link[href="#${targetId}"]`);
                if (navLink) {
                    navLink.click();
                }
            });
        }
    });
}

// Función para probar EmailJS
function testEmailJS() {
    console.log('🧪 Probando configuración de EmailJS...');
    
    if (typeof emailjs === 'undefined') {
        console.error('❌ EmailJS no está disponible');
        return false;
    }
    
    // Verificar que las credenciales estén configuradas
    if (!EMAILJS_CONFIG.SERVICE_ID || !EMAILJS_CONFIG.TEMPLATE_ID || !EMAILJS_CONFIG.PUBLIC_KEY) {
        console.error('❌ Faltan credenciales de EmailJS');
        return false;
    }
    
    console.log('✅ Configuración de EmailJS parece correcta');
    return true;
}

// Función para probar el envío de EmailJS
function testEmailJSSend() {
    console.log('🧪 TEST: Probando envío de EmailJS...');
    
    if (typeof emailjs === 'undefined') {
        console.error('❌ EmailJS no está disponible');
        return false;
    }
    
    const testParams = {
        plan: 'Plan de Prueba - TEST',
        nombre: 'Usuario de Prueba',
        email: 'test@brainlish.com',
        telefono: '0999999999',
        mensaje: 'Este es un mensaje de prueba',
        fecha: new Date().toLocaleString('es-ES'),
        organizacion: 'Organización de prueba'
    };
    
    try {
        emailjs.send("service_g6ejysj", "template_wxpei0n", testParams)
            .then(function(response) {
                console.log('✅ TEST: Email de prueba enviado exitosamente:', response);
                alert('✅ Email de prueba enviado - Revisa tu correo');
            })
            .catch(function(error) {
                console.error('❌ TEST: Error en email de prueba:', error);
                alert('❌ Error en prueba: ' + (error.text || error.message));
            });
        
        return true;
    } catch (error) {
        console.error('❌ TEST: Error al enviar email de prueba:', error);
        return false;
    }
}

// Inicializar la aplicación
function initApp() {
    console.log('🚀 Iniciando aplicación Brainlish...');
    
    try {
        // Configurar funcionalidades principales primero
        setupNavigation();
        setupContactForm();
        setupWhatsAppButtons();
        setupCTAButtons();
        
        // Inicializar EmailJS después
        const emailjsReady = initEmailJS();
        
        if (emailjsReady) {
            testEmailJS();
        } else {
            console.warn('⚠️ EmailJS no está disponible, el formulario no funcionará');
        }
        
        console.log('✅ Aplicación Brainlish inicializada correctamente');
        
    } catch (error) {
        console.error('❌ Error al inicializar la aplicación:', error);
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    console.log('📄 DOM completamente cargado');
    
    // Esperar un poco para que todos los scripts se carguen
    setTimeout(initApp, 100);
});

// Manejar errores globales
window.addEventListener('error', function(e) {
    console.error('🚨 Error global capturado:', e.error);
});

// Exportar funciones para uso global
window.openWhatsApp = openWhatsApp;
window.validateForm = validateForm;
window.testEmailJS = testEmailJS;
window.testEmailJSSend = testEmailJSSend;