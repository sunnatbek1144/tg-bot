import TelegramBot from 'node-telegram-bot-api'

const token = "8564086006:AAGi0LAZpop8LxCh59P8ZVXoPuEbsYBd9Kk";

const bot =  new TelegramBot(token, {polling: true})


bot.on("message",  function (msg) {
	console.log(msg);
	const id = msg.chat.id
	const firstName = msg.chat.first_name

	bot.sendMessage(id, `Salom ${firstName} 🙌`, {
		reply_markup: {
			inline_keyboard: [
				[{text: "Menu 🍔", callback_data: "menu"}],
			],
		}
	})
})