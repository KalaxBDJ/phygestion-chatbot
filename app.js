require('dotenv').config()

const { createBot, createProvider, createFlow, MemoryDB } = require('@builderbot/bot')

const flowWelcome = require('./flows/welcome');
const flowRestartFinish = require('./flows/restart');
const flowMajagua = require('./flows/majagua');
const flowMosaico = require('./flows/mosaico');
const flowOporto = require('./flows/oporto');
const flowAltobelo = require('./flows/altobelo');
const flowLisboa = require('./flows/lisboa');
const flowNuevoMilenio = require('./flows/nuevoMilenio');
const flowOceana = require('./flows/oceana');
const flowParaiso = require('./flows/paraiso');
const flowAltea = require('./flows/altea');
const flowVillasol = require('./flows/villasol');
const flowLivorno = require('./flows/livorno');
const flowBosqueSagrado = require('./flows/bosqueSagrado');
const { idleFlow } = require('./flows/idle-custom');

//Deprecated
// const flowAmatista = require('./flows/amatista');
// const flowRoterdam = require('./flows/roterdam');

const axios = require('axios')

// PROVIDER=baileys is for local development (QR login with a test phone);
// production (Railway) leaves it unset and uses the Meta Cloud API.
const PROVIDER = (process.env.PROVIDER || 'meta').toLowerCase()
const PORT = +(process.env.PORT || 3000)

const flows = [
    flowWelcome,
    flowMajagua,
    flowMosaico,
    flowOporto,
    flowAltobelo,
    flowLisboa,
    flowNuevoMilenio,
    flowOceana,
    flowParaiso,
    flowAltea,
    flowVillasol,
    flowLivorno,
    flowBosqueSagrado,
    flowRestartFinish,
    idleFlow
]


// The Meta provider swallows send failures and has no request timeout, so a hung
// call blocks its whole send queue. Log every Graph API call and cap its duration.
const setupMeta = () => {
    axios.defaults.timeout = 15000
    axios.interceptors.response.use(
        (res) => {
            console.log(`[graph] ${res.status} ${res.config.method} ${res.config.url}`)
            return res
        },
        (err) => {
            console.error(`[graph] FAILED ${err.config?.url}: ${err.code || ''} ${err.response?.status || ''} ${JSON.stringify(err.response?.data || err.message)}`)
            return Promise.reject(err)
        }
    )

    const { MetaProvider } = require('@builderbot/provider-meta')
    const { TOKEN, NUMBER_ID, VERIFY_TOKEN, APP_SECRET } = process.env

    console.log(`[env] TOKEN set: ${!!TOKEN} (len ${TOKEN?.length}), NUMBER_ID: ${NUMBER_ID}, VERIFY_TOKEN set: ${!!VERIFY_TOKEN}, APP_SECRET set: ${!!APP_SECRET}`)
    if (!APP_SECRET) console.warn('[env] APP_SECRET is not set: webhook POSTs are not signature-checked, anyone who knows the URL can make the bot send messages')

    const adapterProvider = createProvider(MetaProvider, {
        jwtToken: TOKEN,
        numberId: NUMBER_ID,
        verifyToken: VERIFY_TOKEN,
        // When set, webhook POSTs must carry a valid X-Hub-Signature-256 from Meta or get a 401.
        appSecret: APP_SECRET || undefined,
        version: process.env.META_API_VERSION || 'v22.0',
    })

    // On startup the provider fetches the number's profile from Graph and emits 'error' if that
    // fails (bad token, Graph outage, timeout). Without a listener Node crashes the process.
    adapterProvider.on('error', (err) => {
        console.error(`[provider] error: ${err?.response?.status || ''} ${err?.message || err}`)
    })

    // Delivery statuses arrive on the same webhook as messages. Log them so a 200 from
    // the send API that never reaches the phone shows Meta's reason (e.g. 131047, 131026, 131042).
    adapterProvider.server.use((req, _res, next) => {
        if (req.method === 'POST') {
            const change = req.body?.entry?.[0]?.changes?.[0]
            const kind = change?.value?.statuses ? 'statuses' : change?.value?.messages ? 'messages' : 'other'
            console.log(`[webhook] POST field=${change?.field} kind=${kind}${kind === 'other' ? ' ' + JSON.stringify(change?.value).slice(0, 500) : ''}`)
        }
        const statuses = req.body?.entry?.[0]?.changes?.[0]?.value?.statuses
        statuses?.forEach((s) => {
            console.log(`[status] ${s.status} to ${s.recipient_id} id=${s.id}${s.errors ? ' errors=' + JSON.stringify(s.errors) : ''}`)
        })
        next()
    })

    return adapterProvider
}

const setupBaileys = () => {
    const { BaileysProvider } = require('@builderbot/provider-baileys')
    return createProvider(BaileysProvider)
}

const main = async () => {
    const adapterDB = new MemoryDB()
    const adapterFlow = createFlow(flows)
    const adapterProvider = PROVIDER === 'baileys' ? setupBaileys() : setupMeta()

    console.log(`[provider] ${PROVIDER} on port ${PORT}`)

    const { httpServer } = await createBot({
        flow: adapterFlow,
        provider: adapterProvider,
        database: adapterDB,
    })

    httpServer(PORT)
}

main()
