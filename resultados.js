// resultados-laboratorio.js - Funcionalidad para consulta de resultados

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('formBusqueda');
    const resultadosSection = document.getElementById('resultados');
    const resultadoContent = document.getElementById('resultadoContent');

    // Datos de ejemplo para demostración
    const resultadosEjemplo = {
        'LAB-2025-0001': {
            codigo: 'LAB-2025-0001',
            paciente: {
                nombre: 'María Elena Rodríguez',
                cedula: '0801-1990-12345',
                edad: 34,
                sexo: 'Femenino'
            },
            fecha_muestra: '2025-01-15',
            fecha_resultado: '2025-01-16',
            medico: 'Dr. Maynor López',
            tipo_examen: 'Hemograma Completo',
            resultados: [
                { parametro: 'Hemoglobina', valor: '13.2', unidad: 'g/dL', rango_normal: '12.0-15.5', estado: 'normal' },
                { parametro: 'Hematocrito', valor: '39.8', unidad: '%', rango_normal: '36.0-46.0', estado: 'normal' },
                { parametro: 'Leucocitos', valor: '7,500', unidad: '/μL', rango_normal: '4,500-11,000', estado: 'normal' },
                { parametro: 'Plaquetas', valor: '285,000', unidad: '/μL', rango_normal: '150,000-450,000', estado: 'normal' },
                { parametro: 'Glucosa', valor: '105', unidad: 'mg/dL', rango_normal: '70-100', estado: 'alto' }
            ]
        },
        'LAB-2025-0002': {
            codigo: 'LAB-2025-0002',
            paciente: {
                nombre: 'Carlos Alberto Martínez',
                cedula: '0801-1985-67890',
                edad: 39,
                sexo: 'Masculino'
            },
            fecha_muestra: '2025-01-14',
            fecha_resultado: '2025-01-15',
            medico: 'Dra. Ana Pérez',
            tipo_examen: 'Perfil Lipídico',
            resultados: [
                { parametro: 'Colesterol Total', valor: '195', unidad: 'mg/dL', rango_normal: '<200', estado: 'normal' },
                { parametro: 'HDL Colesterol', valor: '45', unidad: 'mg/dL', rango_normal: '>40', estado: 'normal' },
                { parametro: 'LDL Colesterol', valor: '125', unidad: 'mg/dL', rango_normal: '<130', estado: 'normal' },
                { parametro: 'Triglicéridos', valor: '180', unidad: 'mg/dL', rango_normal: '<150', estado: 'alto' }
            ]
        },
        'LAB-2025-0003': {
            codigo: 'LAB-2025-0003',
            paciente: {
                nombre: 'Ana Sofía Hernández',
                cedula: '0801-1992-11111',
                edad: 32,
                sexo: 'Femenino'
            },
            fecha_muestra: '2025-01-13',
            fecha_resultado: '2025-01-14',
            medico: 'Dr. Juan García',
            tipo_examen: 'Función Renal',
            resultados: [
                { parametro: 'Creatinina', valor: '0.9', unidad: 'mg/dL', rango_normal: '0.6-1.2', estado: 'normal' },
                { parametro: 'Urea', valor: '28', unidad: 'mg/dL', rango_normal: '15-40', estado: 'normal' },
                { parametro: 'Ácido Úrico', valor: '4.2', unidad: 'mg/dL', rango_normal: '2.4-6.0', estado: 'normal' }
            ]
        }
    };

    // Manejo del formulario
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        buscarResultados();
    });

    function buscarResultados() {
        const cedula = document.getElementById('cedula').value.trim();
        const codigo = document.getElementById('codigo').value.trim();
        const fecha = document.getElementById('fecha').value;
        const btnBuscar = document.querySelector('.btn-buscar');

        // Validaciones básicas
        if (!cedula || !codigo || !fecha) {
            mostrarError('Por favor, completa todos los campos.');
            return;
        }

        // Simular búsqueda con loading
        btnBuscar.classList.add('loading');
        
        setTimeout(() => {
            btnBuscar.classList.remove('loading');
            
            // Buscar resultado
            const resultado = resultadosEjemplo[codigo];
            
            if (resultado && validarDatos(resultado, cedula, fecha)) {
                mostrarResultado(resultado);
                resultadosSection.style.display = 'block';
                resultadosSection.scrollIntoView({ behavior: 'smooth' });
            } else {
                mostrarError('No se encontraron resultados con los datos proporcionados. Verifica la información e intenta nuevamente.');
            }
        }, 2000);
    }

    function validarDatos(resultado, cedula, fecha) {
        return resultado.paciente.cedula === cedula && resultado.fecha_muestra === fecha;
    }

    function mostrarResultado(resultado) {
        const html = `
            <div class="resultado-header">
                <h3>Centro Médico Familiar</h3>
                <p>Resultados de Laboratorio</p>
                <p><strong>Código:</strong> ${resultado.codigo}</p>
            </div>
            
            <div class="resultado-info">
                <div class="paciente-info">
                    <h4>Información del Paciente</h4>
                    <div class="info-grid">
                        <div class="info-item">
                            <strong>Nombre:</strong>
                            <span>${resultado.paciente.nombre}</span>
                        </div>
                        <div class="info-item">
                            <strong>Cédula:</strong>
                            <span>${resultado.paciente.cedula}</span>
                        </div>
                        <div class="info-item">
                            <strong>Edad:</strong>
                            <span>${resultado.paciente.edad} años</span>
                        </div>
                        <div class="info-item">
                            <strong>Sexo:</strong>
                            <span>${resultado.paciente.sexo}</span>
                        </div>
                        <div class="info-item">
                            <strong>Fecha de Muestra:</strong>
                            <span>${formatearFecha(resultado.fecha_muestra)}</span>
                        </div>
                        <div class="info-item">
                            <strong>Fecha de Resultado:</strong>
                            <span>${formatearFecha(resultado.fecha_resultado)}</span>
                        </div>
                        <div class="info-item">
                            <strong>Médico Solicitante:</strong>
                            <span>${resultado.medico}</span>
                        </div>
                        <div class="info-item">
                            <strong>Tipo de Examen:</strong>
                            <span>${resultado.tipo_examen}</span>
                        </div>
                    </div>
                </div>

                <h4>Resultados del Análisis</h4>
                <table class="resultados-tabla">
                    <thead>
                        <tr>
                            <th>Parámetro</th>
                            <th>Valor</th>
                            <th>Unidad</th>
                            <th>Rango Normal</th>
                            <th>Estado</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${resultado.resultados.map(item => `
                            <tr>
                                <td><strong>${item.parametro}</strong></td>
                                <td class="${getClaseEstado(item.estado)}">${item.valor}</td>
                                <td>${item.unidad}</td>
                                <td>${item.rango_normal}</td>
                                <td class="${getClaseEstado(item.estado)}">${getTextoEstado(item.estado)}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>

                <div class="notas-resultado">
                    <h4>Notas Importantes</h4>
                    <ul>
                        <li>Estos resultados deben ser interpretados por su médico tratante.</li>
                        <li>Los valores fuera del rango normal no necesariamente indican una enfermedad.</li>
                        <li>Para cualquier consulta, contacte a su médico o a nuestro laboratorio.</li>
                        <li>Este reporte es válido únicamente con la firma y sello del laboratorio.</li>
                    </ul>
                </div>

                <div class="firma-laboratorio">
                    <div class="firma-section">
                        <div class="linea-firma"></div>
                        <p><strong>Lic. María José Flores</strong><br>
                        Químico Farmacéutico<br>
                        Colegio Químico Farmacéutico No. 1234<br>
                        Centro Médico Familiar</p>
                    </div>
                </div>
            </div>
        `;
        
        resultadoContent.innerHTML = html;
        limpiarMensajes();
    }

    function getClaseEstado(estado) {
        switch(estado) {
            case 'normal': return 'valor-normal';
            case 'alto': return 'valor-alto';
            case 'bajo': return 'valor-bajo';
            default: return '';
        }
    }

    function getTextoEstado(estado) {
        switch(estado) {
            case 'normal': return 'Normal';
            case 'alto': return 'Alto';
            case 'bajo': return 'Bajo';
            default: return 'Normal';
        }
    }

    function formatearFecha(fecha) {
        const opciones = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        return new Date(fecha).toLocaleDateString('es-ES', opciones);
    }

    function mostrarError(mensaje) {
        limpiarMensajes();
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = mensaje;
        form.appendChild(errorDiv);
        
        setTimeout(() => {
            errorDiv.remove();
        }, 5000);
    }

    function limpiarMensajes() {
        const mensajes = document.querySelectorAll('.error-message, .success-message');
        mensajes.forEach(mensaje => mensaje.remove());
    }

    // Función para imprimir resultados
    window.imprimirResultados = function() {
        // Crear ventana de impresión
        const contenidoImpresion = document.getElementById('resultadoContent').innerHTML;
        const ventanaImpresion = window.open('', '_blank');
        
        ventanaImpresion.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Resultado de Laboratorio</title>
                <style>
                    body { 
                        font-family: Arial, sans-serif; 
                        margin: 20px; 
                        color: #333;
                        line-height: 1.4;
                    }
                    .resultado-header { 
                        text-align: center; 
                        border-bottom: 2px solid #333; 
                        padding-bottom: 20px; 
                        margin-bottom: 30px;
                    }
                    .resultado-header h3 {
                        font-size: 24px;
                        margin-bottom: 5px;
                    }
                    .paciente-info { 
                        background: #f8f9fa; 
                        padding: 15px; 
                        margin-bottom: 20px;
                        border-radius: 5px;
                    }
                    .info-grid {
                        display: grid;
                        grid-template-columns: repeat(2, 1fr);
                        gap: 10px;
                        margin-top: 15px;
                    }
                    .info-item {
                        margin-bottom: 8px;
                    }
                    .info-item strong {
                        color: #495057;
                    }
                    .resultados-tabla { 
                        width: 100%; 
                        border-collapse: collapse; 
                        margin: 20px 0;
                    }
                    .resultados-tabla th, 
                    .resultados-tabla td { 
                        border: 1px solid #333; 
                        padding: 8px; 
                        text-align: left;
                    }
                    .resultados-tabla th { 
                        background: #f0f0f0; 
                        font-weight: bold;
                    }
                    .valor-normal { color: #28a745; font-weight: bold; }
                    .valor-alto { color: #dc3545; font-weight: bold; }
                    .valor-bajo { color: #ffc107; font-weight: bold; }
                    .notas-resultado {
                        margin-top: 30px;
                        border-top: 1px solid #ddd;
                        padding-top: 15px;
                    }
                    .notas-resultado ul {
                        padding-left: 20px;
                    }
                    .notas-resultado li {
                        margin-bottom: 5px;
                        font-size: 12px;
                    }
                    .firma-laboratorio {
                        margin-top: 40px;
                        text-align: center;
                    }
                    .linea-firma {
                        width: 200px;
                        height: 1px;
                        background: #333;
                        margin: 0 auto 10px;
                    }
                    .firma-section p {
                        margin: 0;
                        font-size: 12px;
                        line-height: 1.3;
                    }
                    @media print {
                        body { margin: 0; }
                    }
                </style>
            </head>
            <body>
                ${contenidoImpresion}
            </body>
            </html>
        `);
        
        ventanaImpresion.document.close();
        ventanaImpresion.focus();
        
        setTimeout(() => {
            ventanaImpresion.print();
            ventanaImpresion.close();
        }, 250);
    };

    // Validación en tiempo real para la cédula
    document.getElementById('cedula').addEventListener('input', function(e) {
        let valor = e.target.value.replace(/\D/g, ''); // Solo números
        
        if (valor.length >= 4) {
            valor = valor.substring(0, 4) + '-' + valor.substring(4);
        }
        if (valor.length >= 9) {
            valor = valor.substring(0, 9) + '-' + valor.substring(9);
        }
        if (valor.length > 14) {
            valor = valor.substring(0, 14);
        }
        
        e.target.value = valor;
    });

    // Validación para el código de laboratorio
    document.getElementById('codigo').addEventListener('input', function(e) {
        let valor = e.target.value.toUpperCase();
        e.target.value = valor;
    });

    // Establecer fecha máxima como hoy
    const fechaInput = document.getElementById('fecha');
    const hoy = new Date().toISOString().split('T')[0];
    fechaInput.setAttribute('max', hoy);

    // Autocompletar códigos para demostración
    const codigosDisponibles = Object.keys(resultadosEjemplo);
    const codigoInput = document.getElementById('codigo');
    
    codigoInput.addEventListener('focus', function() {
        if (!this.value) {
            const sugerencia = document.createElement('div');
            sugerencia.className = 'sugerencias-codigo';
            sugerencia.innerHTML = `
                <small style="color: #666; font-size: 0.8em; margin-top: 5px; display: block;">
                    Códigos de ejemplo para probar: ${codigosDisponibles.join(', ')}
                </small>
            `;
            this.parentNode.appendChild(sugerencia);
            
            setTimeout(() => {
                if (sugerencia.parentNode) {
                    sugerencia.remove();
                }
            }, 10000);
        }
    });

    // Animaciones de entrada
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    // Observar elementos para animaciones
    document.querySelectorAll('.info-item, .ayuda-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
});