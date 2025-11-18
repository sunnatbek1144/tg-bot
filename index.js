import TelegramBot from 'node-telegram-bot-api'

const token = "8564086006:AAGi0LAZpop8LxCh59P8ZVXoPuEbsYBd9Kk";

const bot =  new TelegramBot(token, {polling: true})


// bot.on("message",  function (msg) {
// 	console.log(msg);
// 	const id = msg.chat.id
// 	const firstName = msg.chat.first_name

// 	bot.sendMessage(id, `Salom ${firstName} 🙌`, {
// 		reply_markup: {
// 			keyboard: [
// 				[{text: "Mashinalar", callback_data: "mashinalar"}],
// 			],
// 			inline_keyboard:[
// 				[{text:"mashinalar"},{text:"BMW"},{text:"Mersedes-Bens"}],
// 			[
// 				{text:"Jetour"},{text:"Wolls-Wagen"},{text:"Chevrolet"}
// 			]
// 			]
// 		}
// 	})
// })
bot.on("message", function (msg) {
  const chatId = msg.chat.id;
	const firstName = msg.chat.first_name
  bot.sendMessage(chatId, `Salom! Men yangi botman 🤖`,{
		reply_markup:{
			keyboard: [
				[{text:"Mashinalar"},{text:"Menu"},{text:"Aloqa"}]
			]
		}
	}

)});
