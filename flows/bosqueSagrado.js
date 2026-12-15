const { addKeyword } = require('@builderbot/bot');
const { reset, stop } = require('./idle-custom');
const flowRestartFinish = require('./restart');
const { RESTART_FOOTER } = require('./footer');
const { setLastFlow } = require('./last-flow');


const flowBosqueSagrado = addKeyword(['BOSQUESAGRADO'], { sensitive: true })
    .addAction(async (ctx, { gotoFlow }) => {
        reset(ctx, gotoFlow, 600000);
    })
    .addAnswer([
        '¡Bienvenido a la sección de BOSQUE SAGRADO! 🏡',
        'Es un placer atenderte. Sabemos que tu tiempo es valioso, y por eso te ofrecemos esta herramienta de comunicación directa a través del chatbot. Usar el chat te permitirá obtener respuestas rápidas y precisas sin esperar en líneas largas, lo que hace que tanto tu experiencia como la nuestra sea mucho más eficiente. Puedes hacer tus consultas en cualquier momento, y nosotros podremos ofrecerte un servicio más ágil y personalizado. NUMERO DEL CHAT BOT 305 4487368 ¡Hablemos por aquí y ahorra tiempo!\n',
        '¿Qué te gustaría hacer hoy? 🤔\n',
        '*Estados de Cuenta:* 📑',
        '*1.* Consulta de estados de cuenta.',

        '\n*Facturación y Pagos:* 💳',
        '*2.* Solicitud de factura.',
        '*3.* ¿Qué pasa si pago después de la fecha de vencimiento?',
        '*4.* Solicitud de soporte de pago del mes anterior.',
        '*5.* Corrección de factura.',
        '*6.* Enviar soporte de pago actual.',
        '*7.* Medios de pago de administración.',
        '*8.* Medios de pago de otros servicios (salón social, BBQ).',

        '\n*Zonas Comunes:* 🏊',
        '*9.* Horarios de piscina y turco.',
        '*10.* Reservas y costos del salón social y BBQ.',
        '*11.* Uso del gimnasio.',
        '*12.* Uso del coworking.',

        '\n*Información General:* ℹ️',
        '*13.* Horarios de atención en administración.',
        '*14.* Solicitud de paz y salvo.',
        '*15.* Reglamento de propiedad horizontal.',
        '*16.* Manual de convivencia.',
        '*17.* Diligenciamiento del censo poblacional.',
        '*18.* Norma para las mudanzas.',
        '*19.* Horarios de remodelación.',
        '*20.* Solicitud de endoso.',

        '\n*Reportes y Novedades:* 🛠️',
        '*21.* Radicar derechos de petición o PQR.',
        '*22.* PQRS.',
        '*23.* Reporte de daños locativos.',

        '\n*Contactos:* 📞',
        '*24.* Asesor.',
        '*25.* Portería.',
        '*26.* Canal oficial de comunidad.',

        '\n*Opciones de Navegación:* 🧭',
        '*27.* Volver al menú principal.',
        '*0.* Terminar la conversación.'
    ], { capture: true }, async (ctx, { flowDynamic, fallBack, endFlow, gotoFlow }) => {
        reset(ctx, gotoFlow, 600000);
        const reply = async (text) => await flowDynamic(text + RESTART_FOOTER);
        const option = ctx.body.trim();
        switch (option) {
            case '1':
                await reply(`CONSULTE SU FACTURA EN www.phenlinea.info
USUARIO: BSAGRADOxxx
CONTRASEÑA: xxxx
la cual encontrará en su factura. 📊`);
                break;
            case '2':
                await reply(`CONSULTE SU FACTURA EN www.phenlinea.info
USUARIO: BSAGRADOxxx
CONTRASEÑA: xxxx
la cual encontrará en su factura, o solicítelo al correo bosquesagradoph@gmail.com 🧾`);
                break;
            case '3':
                await reply(`PH & GESTIÓN    Administración profesional de propiedad horizontal

*¿Sabes qué pasa si pagas a partir del 1.º día del mes siguiente?* 🤔

Te explicamos las principales novedades que se generan cuando el pago de la administración se realiza por fuera del mes correspondiente:

1. El pago no se ve reflejado en la factura del mes en que se realizó, porque ya se cerró el período de facturación.
2. La factura del siguiente mes se verá doble, es decir, incluirá el valor del mes anterior más el valor del mes en curso y los intereses generados.
3. En este caso, se debe restar el valor del pago realizado fuera del mes, para dejar al día la cuenta.
4. Los intereses que se generan son procedentes, de acuerdo con el reglamento de la copropiedad.
5. Los intereses se calculan sobre el valor adeudado (cuota de administración) y no por el número de días de demora en el pago.

*¡Ten siempre presente!*
El pago de la administración de tu apartamento lo puedes realizar hasta el último día del mes.

¡Gracias por tu puntualidad y compromiso con la copropiedad! 🙌`);
                break;
            case '4':
                await reply('Solicitarlo vía correo electrónico bosquesagradoph@gmail.com 📧');
                break;
            case '5':
                await reply(`Para solicitar la revisión y aplicación de los pagos realizados, deberá enviar un correo electrónico a bosquesagradoph@gmail.com, explicando claramente su solicitud y adjuntando los respectivos soportes o comprobantes de pago.

La Administración realizará la validación correspondiente y efectuará los ajustes a que haya lugar en el estado de cuenta. 🧾`);
                break;
            case '6':
                await reply('Enviar el soporte de pago correspondiente al mes actual al correo electrónico bosquesagradoph@gmail.com, con el fin de que la Administración pueda validar y registrar oportunamente el pago en el estado de cuenta. 💸');
                break;
            case '7':
                await reply(`*MEDIOS DE PAGO ADMINISTRACIÓN* 💰

💻 *OPCIÓN 1 –*
CONSIGNAR EN CUENTA CORRIENTE 350003174 AV VILLAS Y ENVIAR SOPORTE DE PAGO AL CORREO bosquesagradoph@gmail.com 🔗 PAGO ADMINISTRACIÓN O ZONAS COMUNES:

🏠 *Referencia:* número del apartamento

Por favor, al momento de realizar el pago, verifique que la referencia corresponda al número de su apartamento, para facilitar la correcta identificación y aplicación del pago.`);
                break;
            case '8':
                await reply(`*MEDIOS DE PAGO OTROS SERVICIOS (SALÓN SOCIAL, BBQ)* 💳

🔗 *PAGO ADMINISTRACIÓN O ZONAS COMUNES:*
CONSIGNAR EN CUENTA CORRIENTE 350003174 AV VILLAS Y ENVIAR SOPORTE DE PAGO AL CORREO bosquesagradoph@gmail.com 🔗 PAGO ADMINISTRACIÓN O ZONAS COMUNES:
📌 *REFERENCIAS DE PAGO:*
🏠 Administración: ingresar el número del apartamento.
🏛️ Salón Social, 🔥 BBQ: 111

🏦 Puede realizar el pago desde diferentes entidades bancarias.
📩 Una vez realizado el pago, enviar comprobante al correo *bosquesagradoph@gmail.com*`);
                break;
            case '9':
                await reply(`*HORARIOS PISCINA Y TURCO* 🏊

*LUNES:* 🚫 Cerrada por mantenimiento, si es festivo se pasa para el día martes.
*Martes, jueves y sábados:* De 12:00 p. m. a 6:30 p. m.
*Miércoles y viernes:* De 9:00 a. m. a 3:00 p. m.
*Domingos y días festivos:* De 11:00 a. m. a 5:00 p. m.

*Cierre por alimentación:*
*Martes, jueves y sábados:* Alimentación de 3:00 p. m. a 4:00 p. m.
*Miércoles y viernes:* Alimentación de 12:00 p. m. a 1:00 p. m.
*Domingos y festivos:* Alimentación de 2:00 p. m. a 3:00 p. m.`);
                break;
            case '10':
                await reply(`☀️ *RESERVA BBQ*

Para realizar la reserva del salón social y BBQ, tenga en cuenta la siguiente información:

💰 *VALORES DE LA RESERVA*
Valor del alquiler: $150.000
Este valor debe ser transferido a la cuenta de la unidad.
CONSIGNAR EN CUENTA CORRIENTE 350003174 AV VILLAS Y ENVIAR SOPORTE DE PAGO AL CORREO bosquesagradoph@gmail.com
REFERENCIA: 111

Depósito: se debe firmar la carta de responsabilidad en la portería.
En caso de presentarse algún daño este será cobrado en el próximo ciclo de facturación.

Tasa de aseo: $58.364
Debe ser entregada en efectivo en la portería el día del evento.
En caso de no cancelar la tasa de aseo, el espacio deberá ser entregado completamente limpio y en orden, a más tardar a las 12:00 de la medianoche del día del evento o, como máximo, a las 7:00 a. m. del día siguiente.

🪑 *DOTACIÓN DISPONIBLE*
La reserva del salón y BBQ incluye:
3 mesa redondas
12 sillas
1 BBQ
1 Pipeta de gas

🕐 *HORARIOS DE USO DEL SALÓN SOCIAL Y BBQ*
Domingo a jueves: 9:00 a. m. a 10:00 p. m.
Viernes y sábado: 10:00 a. m. a 12:00 de la medianoche.

📅 *DISPONIBILIDAD Y CANCELACIÓN*
Por favor, indíquenos la fecha en la que desea realizar el evento para verificar la disponibilidad del salón social y BBQ. En la portería.
Una vez realizado el pago, si posteriormente se cancela la reserva, no se realizará devolución del dinero. El valor pagado será trasladado como abono a la administración del apartamento.

*Importante:* La reserva quedará confirmada una vez se verifique la disponibilidad y se cumplan las condiciones de pago establecidas.

1 microondas

📅 *DISPONIBILIDAD Y CANCELACIÓN*
Por favor, indíquenos la fecha en la que desea realizar el evento para verificar la disponibilidad del salón social.
Una vez realizado el pago, si posteriormente se cancela la reserva, no se realizará devolución del dinero. El valor pagado será trasladado como abono a la administración del apartamento.
*Importante:* La reserva solo quedará confirmada una vez se verifique la disponibilidad y se cumplan las condiciones de pago establecidas.`);
                break;
            case '11':
                await reply(`*USO DEL GIMNASIO* 🏋️

Se informa a todos los residentes que el gimnasio de la urbanización estará disponible en el siguiente horario:

*Horario de servicio:*
De 5:30 a. m. a 9:00 p. m.

*Condiciones de uso:*
Las llaves del gimnasio deberán solicitarse en la portería únicamente en el momento en que se vaya a hacer uso de las instalaciones.
Una vez finalizada la actividad física, las llaves deberán ser devueltas inmediatamente en la portería.
No está permitido conservar las llaves ni entregarlas a otros residentes.

Es importante cumplir con esta disposición para garantizar que todos los residentes tengan igualdad de oportunidades de acceso y puedan disfrutar del gimnasio.

Agradecemos su colaboración, responsabilidad y compromiso con el buen uso de las zonas comunes.`);
                break;
            case '12':
                await reply(`*USO DEL COWORKING* 💻

Se informa a todos los residentes que el espacio de coworking estará disponible para su uso en el siguiente horario:

*Lunes a domingo:* de 8:00 a. m. a 8:00 p. m.

*Condiciones de uso:*
Para ingresar al espacio, los residentes deberán solicitar las llaves en la Administración.
Una vez finalizado su uso, deberán realizar la devolución de las llaves en la Administración.
El espacio está destinado exclusivamente para actividades de trabajo individual, estudio y labores personales de los residentes.
No está permitido utilizar el espacio para reuniones empresariales, comerciales o actividades corporativas.
Los usuarios deberán hacer un uso adecuado de las instalaciones, mantener el orden y entregar el espacio en buenas condiciones.

Agradecemos a todos los residentes su colaboración y compromiso con el buen uso de las zonas comunes.`);
                break;
            case '13':
                await reply(`*HORARIO ADMINISTRACIÓN* 🕒

*LUNES, JUEVES*
8:00 AM A 4:00 PM

*SÁBADO 1 y 3*
8:00 AM A 12:00 PM`);
                break;
            case '14':
                await reply(`Con el fin de dar trámite a su solicitud, agradecemos enviar la siguiente información al correo bosquesagradoph@gmail.com 📧

* Nombre completo.
* Número de cédula.
* Número de apartamento.
* Número de cuarto útil (si aplica).
* Número de parqueadero(s).
* Copia del último recibo de pago.

Una vez recibida la información completa, la emisión del documento solicitado se realizará dentro de los tres (3) días hábiles siguientes.`);
                break;
            case '15':
                await reply(`Consulte el Reglamento de Propiedad Horizontal de la Urbanización Bosque Sagrado en el siguiente enlace:
🔗 https://drive.google.com/file/d/1cR3m7V5KDQFAjWeC8hocjZzkDLUbpRrB/view?usp=drive_link 📘`);
                break;
            case '16':
                await reply(`Este documento contiene las disposiciones, derechos, deberes y normas de convivencia aplicables a los propietarios y residentes de la copropiedad.

Consulte el Manual de Convivencia de la Urbanización Bosque Sagrado en el siguiente enlace:
🔗 https://drive.google.com/file/d/1CkyQxeBwuBru4i1Zw_pNntuXbcFBDWdE/view 📘

Este documento establece las normas, deberes y pautas de convivencia para propietarios, residentes y visitantes de la copropiedad.`);
                break;
            case '17':
                await reply('Los propietarios y residentes deberán solicitar el formato físico del censo poblacional en la portería, diligenciarlo con la información correspondiente y entregarlo una vez completado. 📝');
                break;
            case '18':
                await reply(`*NORMA PARA LAS MUDANZAS* 🚛

Se informa a todos los propietarios y residentes que cualquier mudanza, ya sea de ingreso o salida de la urbanización, deberá cumplir con las siguientes disposiciones:

*1. Notificación previa*
Toda mudanza deberá ser notificada previamente a la Administración, con una anticipación no mayor a una semana antes de la fecha programada. bosquesagradoph@gmail.com

*2. Horarios autorizados*
Lunes a viernes: de 8:00 a. m. a 5:00 p. m.
Sábados: de 9:00 a. m. a 5:00 p. m.
Domingos y festivos: No se permite realizar ningún tipo de mudanza.
Esta medida tiene como finalidad garantizar la tranquilidad y el descanso de todos los vecinos.

*3. Firma de carta de responsabilidad*
Antes de realizar la mudanza, será obligatorio diligenciar y firmar la respectiva carta de responsabilidad, mediante la cual el propietario o responsable se compromete a responder por cualquier daño que pueda ocasionarse a las zonas comunes, instalaciones o bienes de la urbanización durante el proceso.

*4. Responsabilidad por daños*
En caso de presentarse algún daño, este será notificado al propietario o responsable y el valor correspondiente será cargado en el próximo ciclo de facturación, conforme a la valoración del daño.

Agradecemos el cumplimiento de estas disposiciones y la colaboración de todos para conservar nuestras instalaciones y garantizar una sana convivencia.`);
                break;
            case '19':
                await reply(`*HORARIOS DE REMODELACIÓN* 🔨

*Horarios autorizados:*
Lunes a viernes: de 8:00 a. m. a 12:00 m. y de 2:00 p. m. a 5:00 p. m.
Sábados: de 9:00 a. m. a 1:00 p. m.
Domingos y festivos: No se permite realizar trabajos que generen ruido.
*Excepciones:* Se contemplarán únicamente situaciones de fuerza mayor debidamente comprobadas.

*Cumplimiento y medidas correctivas*
El incumplimiento de estas disposiciones dará lugar al trámite correspondiente, de conformidad con la Ley 1801 de 2016 (Código Nacional de Seguridad y Convivencia Ciudadana) y las demás normas aplicables.

Estas medidas buscan garantizar el descanso, la tranquilidad y la sana convivencia entre todos los residentes.
Agradecemos su comprensión y colaboración.`);
                break;
            case '20':
                await reply(`*PROCEDIMIENTO PARA SOLICITAR EL ENDOSO DE INCENDIO Y TERREMOTO* 🏦

El endoso aplica exclusivamente para propietarios que tengan deuda hipotecaria, siempre y cuando la copropiedad cuente con protección de seguro para las zonas comunes y privadas.

*Paso 1. Reunir la información necesaria*
Para solicitar el endoso, el propietario deberá reunir la siguiente información: nombre completo y número de cédula, dirección completa del inmueble, incluyendo apartamento, parqueadero, cuarto útil, torre y etapa, según corresponda; valor asegurado solicitado para el endoso, nombre del banco, NIT de la entidad bancaria y número de celular de contacto.

Como ejemplo, el valor asegurado podría ser de $450.000.000, el banco BANCOLOMBIA, con NIT 890903938-8 y número de celular 3001020233. Estos datos son únicamente ilustrativos y deberán reemplazarse por la información correspondiente a cada propietario.

*Nota sobre la dirección del inmueble:* Es importante confirmar directamente con el banco la dirección exacta del predio asociado al crédito hipotecario, ya que el endoso debe emitirse con la misma nomenclatura registrada por la entidad bancaria. Se deben incluir correctamente los datos de carrera, apartamento, cuarto útil, parqueadero, torre, etapa y demás identificaciones que correspondan.

*Nota sobre el valor asegurado:* El propietario deberá consultar con su entidad bancaria el valor exacto que se requiere asegurar para el trámite del endoso durante la vigencia correspondiente.

*Paso 2. Enviar la solicitud por correo electrónico*
Una vez reunida toda la información, el propietario deberá redactar y enviar la solicitud al correo electrónico endosos@cuanticoseguros.com, incluyendo todos los datos relacionados en el Paso 1.

En el asunto del correo se deberá indicar el nombre de la urbanización y el número del apartamento. Por ejemplo: Urbanización Refugio del Bosque – Apartamento 1105.

*Nota importante*
El endoso únicamente será emitido una vez la póliza de seguro se encuentre expedida y pagada. En caso de haber seleccionado la modalidad de pago a tres (3) meses sin intereses, algunas entidades bancarias no aceptarán el endoso hasta que la póliza haya sido recaudada en su totalidad.

*Información y dudas*
Para resolver inquietudes relacionadas con el procedimiento, los propietarios podrán comunicarse directamente a través del correo electrónico endosos@cuanticoseguros.com.

Lo pueden hacer por aquí para que estrenen la página web: https://cuanticoseguros.com.co/endosos`);
                break;
            case '21':
                await reply(`Los derechos de petición, peticiones, quejas y reclamos (PQR) deberán radicarse exclusivamente a través del correo electrónico:
📧 bosquesagradoph@gmail.com

Para facilitar su identificación y trámite, se solicita utilizar el siguiente asunto en el correo:
*ASUNTO:* DERECHO DE PETICIÓN O PQR – APARTAMENTO XXX – TEMA DE LA SOLICITUD.

En el cuerpo del correo se deberá describir claramente la solicitud y adjuntar los documentos o soportes correspondientes, cuando aplique.

La Administración dará trámite a las solicitudes conforme a los términos legales establecidos. 📄`);
                break;
            case '22':
                await reply('Radicar en el correo bosquesagradoph@gmail.com 📝');
                break;
            case '23':
                await reply(`Toda solicitud, queja o reporte deberá radicarse a través del correo electrónico de la Administración:
bosquesagradoph@gmail.com 🛠️

Es importante que la comunicación indique claramente el lugar o sitio donde se presenta la situación y, en lo posible, adjunte registro fotográfico que permita evidenciar los hechos y facilitar su respectiva verificación y gestión.

Agradecemos suministrar información clara y oportuna para garantizar una adecuada atención y seguimiento de cada caso.`);
                break;
            case '24':
                await reply('*CUANTICOSEGUROS* 📧 lidertecnico@cuanticoseguros.com');
                break;
            case '25':
                await reply('*PORTERÍA* 📞 Número celular: 300 4809186');
                break;
            case '26':
                await reply(`*CANAL OFICIAL DE COMUNIDAD BOSQUE SAGRADO* 📣

Número celular: 301 2369595
Canal de WhatsApp: https://whatsapp.com/channel/0029Vb9JeZNBFLgRCg7RXY2J
Comunidad de WhatsApp: https://chat.whatsapp.com/I7hkuYfUciWBm7WLZbgqFQ`);
                break;
            case '27':
                return gotoFlow(require('./welcome')); //Redirige al flujo de reinicio
            case '0':
                stop(ctx);
                return endFlow('¡Gracias por usar nuestro servicio! 🙌 ¡Hasta luego! 👋'); //Termina la conversación
            default:
                return fallBack('❌ Opción no válida. Responde con el número de una opción del menú.');
        }
        setLastFlow(ctx, flowBosqueSagrado);
        return gotoFlow(flowRestartFinish);
    })

module.exports = flowBosqueSagrado;
