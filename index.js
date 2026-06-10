import dotenv from 'dotenv';
import { App } from '@slack/bolt';

dotenv.config({ path: 'C:\Users\visru\OneDrive\Desktop\hack club codes\slack_bot_project1\token.env' });

const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    appToken: process.env.SLACK_APP_TOKEN,
    socketMode: true
});

const jokes = [
    "Why don't scientists trust atoms? Because they make up everything!",
    "What did the ocean say to the beach? Nothing, it just waved!",
    "Why did the math book look sad? Because it had too many problems.",
    "What do you call fake spaghetti? An impasta!"
];

const dogFacts = [
    "Dogs have three eyelids.",
    "A dog’s sense of smell is at least 40x better than ours.",
    "Dogs can learn more than 1000 words and gestures.",
    "A Greyhound can run up to 45 miles per hour."
];

function getRandomItem(list) {
    return list[Math.floor(Math.random() * list.length)];
}

app.command('/dsb-ping67', async ({ ack, respond }) => {
    const start = Date.now();
    await ack();
    const latency = Date.now() - start;
    await respond({ text: `Pong!\nLatency: ${latency}ms` });
});

app.command('/joker', async ({ ack, respond }) => {
    await ack();
    await respond({ text: getRandomItem(jokes) });
});

app.command('/dog-fact', async ({ ack, respond }) => {
    await ack();
    await respond({ text: getRandomItem(dogFacts) });
});

app.command('/hello', async ({ ack, respond, command }) => {
    await ack();
    const userName = command.user_name || 'there';
    await respond({ text: `Hello, ${userName}! 👋` });
});

(async () => {
    await app.start();
    console.log('bot is running!');
})();
