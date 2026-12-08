/* eslint-disable */
// Serverless-версия мок-API (json-server) для Vercel.
// Фронт в production ходит на `/api/...` (см. webpack.config.ts → getApiUrl),
// vercel.json перенаправляет все `/api/*` сюда.
//
// Данные хранятся одним JSON-документом в Upstash Redis (подключается из Vercel Marketplace).
// При первом запуске Redis заполняется из json-server/db.json.
// Если переменные Redis не заданы — работает в памяти (изменения не сохраняются).

const jsonServer = require('json-server');
const { Redis } = require('@upstash/redis');
const seed = require('../json-server/db.json');

const DB_KEY = 'cv-project:db';

const redisUrl = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const redis = redisUrl && redisToken ? new Redis({ url: redisUrl, token: redisToken }) : null;

const clone = (obj) => JSON.parse(JSON.stringify(obj));

async function loadState() {
    if (!redis) return null;
    const state = await redis.get(DB_KEY);
    if (state) return state;
    await redis.set(DB_KEY, seed);
    return clone(seed);
}

async function saveState(state) {
    if (redis) await redis.set(DB_KEY, state);
}

const router = jsonServer.router(clone(seed));
const server = jsonServer.create();

server.use(jsonServer.defaults({ logger: false }));
server.use(jsonServer.bodyParser);

// Фронт ходит на /api/articles, а роуты json-server — /articles
server.use((req, res, next) => {
    req.url = req.url.replace(/^\/api(?=\/|$|\?)/, '') || '/';
    next();
});

// Перед каждым запросом подтягиваем актуальное состояние из Redis
// (инстансов функции может быть несколько, у каждого своя память)
server.use(async (req, res, next) => {
    try {
        const state = await loadState();
        if (state) router.db.setState(state);
        next();
    } catch (e) {
        console.error(e);
        res.status(500).json({ message: 'DB load error' });
    }
});

server.post('/login', (req, res) => {
    const { username, password } = req.body || {};
    const users = router.db.get('users').value() || [];
    const userFromBd = users.find(
        (user) => user.username === username && user.password === password,
    );

    if (userFromBd) {
        return res.json(userFromBd);
    }

    return res.status(403).json({ message: 'User not found' });
});

// проверяем, авторизован ли пользователь
server.use((req, res, next) => {
    if (!req.headers.authorization) {
        return res.status(403).json({ message: 'AUTH ERROR' });
    }
    return next();
});

// После изменяющих запросов сохраняем состояние в Redis до отправки ответа
// (после ответа serverless-функция может быть заморожена)
router.render = async (req, res) => {
    if (req.method !== 'GET') {
        try {
            await saveState(router.db.getState());
        } catch (e) {
            console.error(e);
            return res.status(500).json({ message: 'DB save error' });
        }
    }
    return res.jsonp(res.locals.data);
};

server.use(router);

module.exports = server;
