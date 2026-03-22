const express = require('express');
const app = express();
const fs = require('fs');

// Mock dependencies
const mockRedis = class {
    constructor() { }
    on() { }
    connect() { }
    disconnect() { }
    quit() { }
};
require.cache[require.resolve('ioredis')] = { exports: mockRedis };

const mockMongoose = {
    connect: () => Promise.resolve(),
    Schema: class {
        static Types = { ObjectId: 'ObjectId' };
    },
    Types: { ObjectId: 'ObjectId' },
    model: () => ({
        find: () => ({ sort: () => ({ limit: () => Promise.resolve([]) }) }),
        findOne: () => Promise.resolve(),
        create: () => Promise.resolve(),
        findById: () => Promise.resolve(),
        findByIdAndUpdate: () => Promise.resolve(),
        findByIdAndDelete: () => Promise.resolve(),
        aggregate: () => Promise.resolve([])
    }),
    connection: { on: () => { } }
};
require.cache[require.resolve('mongoose')] = { exports: mockMongoose };

const mockMysql = {
    createConnection: () => ({ connect: () => { }, on: () => { } }),
    createPool: () => ({ getConnection: () => { } })
};
// require.cache[require.resolve('mysql2')] = { exports: mockMysql }; 

const mockImageKit = class {
    constructor() { }
    upload() { }
};
require.cache[require.resolve('imagekit')] = { exports: mockImageKit };

const routeFiles = [
    './routes/frontend/authRoutes',
    './routes/frontend/submissionRoute',
    './routes/frontend/emailRoutes',
    './routes/frontend/lead',
    './routes/frontend/adminRoutes',
    './routes/frontend/customer',
    './routes/frontend/user',
    './routes/frontend/thirdpartyappRoutes',
    './routes/frontend/workflowRoute',
    './routes/frontend/manualLeadRoutes',
    './routes/frontend/task',
    './routes/frontend/todoRoute',
    './routes/frontend/calendarRoutes',
    './routes/frontend/company',
    './routes/frontend/ticketRoutes',
    './routes/frontend/announcementRoutes',
    './routes/frontend/googelAuthRoute'
];

fs.writeFileSync('log.txt', 'Starting tests\n');

async function testRoutes() {
    for (const file of routeFiles) {
        try {
            fs.appendFileSync('log.txt', `START: ${file}\n`);
            const route = require(file);
            app.use('/', route);
            fs.appendFileSync('log.txt', `PASS: ${file}\n`);
        } catch (err) {
            fs.appendFileSync('log.txt', `FAIL: ${file}\n`);
            fs.appendFileSync('log.txt', `${err.message}\n`);
            if (err.message.includes('Missing parameter name')) {
                fs.appendFileSync('log.txt', 'FOUND IT!\n');
                process.exit(1);
            }
        }
    }
}

testRoutes();
