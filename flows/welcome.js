const { addKeyword, EVENTS } = require('@builderbot/bot');
const { start } = require('./idle-custom');
const flowMosaico = require('./mosaico');
const flowOporto = require('./oporto');
const flowAltobelo = require('./altobelo');
const flowLisboa = require('./lisboa');
const flowNuevoMilenio = require('./nuevoMilenio');
// const flowRoterdam = require('./roterdam'); //Deprecated
const flowVillasol = require('./villasol');
const flowLivorno = require('./livorno');
const flowBosqueSagrado = require('./bosqueSagrado');

const flowWelcome = addKeyword(EVENTS.WELCOME)
    .addAction(async (ctx, { gotoFlow }) => {
        start(ctx, gotoFlow, 600000); //Inicia el temporizador al entrar en el flujo
        console.log(`Chatbot iniciado por usuario: ${ctx.from}`)
    })
    .addAnswer([
        '¡Hola! 👋 Bienvenido a este *Chatbot*. ¡Espero que estés teniendo un gran día! 😊\n',
        'Para empezar, por favor elige la unidad a la que perteneces:',
        '*1.* MOSAICO 🏠',
        '*2.* OPORTO 🏠',
        '*3.* ALTOBELO 🏠',
        '*4.* LISBOA 🏠',
        '*5.* NUEVO MILENIO 🏠',
        '*6.* VILLASOL 🏠',
        '*7.* LIVORNO 🏠',
        '*8.* BOSQUE SAGRADO 🏠',
    ], { capture: true }, async (ctx, { gotoFlow, fallBack }) => {
        const option = ctx.body.trim();
        if (option === '1' || option === 'MOSAICO') {
            return gotoFlow(flowMosaico);
        } else if (option === '2' || option === 'OPORTO') {
            return gotoFlow(flowOporto);
        } else if (option === '3' || option === 'ALTOBELO') {
            return gotoFlow(flowAltobelo);
        } else if (option === '4' || option === 'LISBOA') {
            return gotoFlow(flowLisboa);
        } else if (option === '5' || option === 'NUEVO MILENIO') {
            return gotoFlow(flowNuevoMilenio);
        } else if (option === '6' || option === 'VILLASOL') {
            return gotoFlow(flowVillasol);
        } else if (option === '7' || option === 'LIVORNO') {
            return gotoFlow(flowLivorno);
        } else if (option === '8' || option === 'BOSQUE SAGRADO') {
            return gotoFlow(flowBosqueSagrado);
        } else {
            return fallBack('❌ Opción no válida. Responde con un número del 1 al 8.');
        }
});

module.exports = flowWelcome;