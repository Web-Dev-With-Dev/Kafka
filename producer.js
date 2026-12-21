const{kafka} = require("./client")
const readline = require("readline")

const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout,
})

async function init() {

    const producer = kafka.producer();

    console.log('Producer conneting...');
    await producer.connect();
    console.log('Producer connected!!!');

    rl.setPrompt('> ')
    rl.prompt();

    rl.on('line' , async function (line) {
        const [riderName , loccation] = line.split(' ')
        await producer.send({
            topic : 'rider-updates',
            messages : [
                { 
                    partition : loccation.toLowerCase() === 'north' ? 0 : 1,
                    key : 'locationUpdate',
                    value : JSON.stringify({name : riderName , loc : loccation}),
                },
            ],
        });
    }).on('close' , async () => {
        producer.disconnect();
    })
}

init();