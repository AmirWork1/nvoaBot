import { createChat } from 'https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js';

	


const init = () =>{
    createChat({
	webhookUrl: 'http://localhost:5678/webhook/c4180219-4863-4357-8a2d-74b723580cbe/chat',
	webhookConfig: {
		method: 'POST',
		headers: {}
	},
	target: '#n8n-chat',
	mode: 'window',
	chatInputKey: 'chatInput',
	chatSessionKey: 'sessionId',
	loadPreviousSession: true,
	metadata: {},
	showWelcomeScreen: false,
	defaultLanguage: 'en',
	initialMessages: [
		"ברוך הבא"
	],
	i18n: {
		en: {
			title: `דברי ישעיהו`,
			subtitle: "הכל ברוח טובה כן זה לא באמת",
			footer: '',
			getStarted: 'New Conversation',
			inputPlaceholder: 'Type your question..',
		},
	},
	enableStreaming: false,
});
//   createChat1({
// 	webhookUrl: 'http://localhost:5678/webhook/86625171-a0a3-4a24-928c-c012fc221cc5/chat',
// 	webhookConfig: {
// 		method: 'POST',
// 		headers: {}
// 	},
// 	target: '#n8n-chat',
// 	mode: 'window',
// 	chatInputKey: 'chatInput',
// 	chatSessionKey: 'sessionId',
// 	loadPreviousSession: true,
// 	metadata: {},
// 	showWelcomeScreen: false,
// 	defaultLanguage: 'en',
// 	initialMessages: [
// 		"ברוך הבא"
// 	],
// 	i18n: {
// 		en: {
// 			title: `דברי איוב`,
// 			subtitle: "הכל ברוח טובה כן זה לא באמת",
// 			footer: '',
// 			getStarted: 'New Conversation',
// 			inputPlaceholder: 'Type your question..',
// 		},
// 	},
// 	enableStreaming: false,
// });
}
init();


