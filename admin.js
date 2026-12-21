const {kafka} = require("./client")

async function init() {
    const admin = kafka.admin();
    console.log('Admin connecting...');
    await admin.connect();
    console.log('Admin connected');

    console.log('Creating topic ...');
    await admin.createTopics({
        topics: [
            {
                topic : "rider-updates",
                numPartitions: 2,
            },
        ]
    });

    console.log('Topic created Successfully...');

    console.log('Admin Disconnecting...');
    await admin.disconnect();
    console.log('Admin Disconnected !!! ');
}

init();