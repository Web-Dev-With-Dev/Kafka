const { Kafka } = require("kafkajs");

exports.kafka = new Kafka({
    clientId : "my-app",
    brokers: ["172.30.128.1:9092"],
})