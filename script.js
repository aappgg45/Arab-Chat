const messageInput = document.getElementById('message');
const sendButton = document.getElementById('send');
const responseDiv = document.getElementById('response');

let responses = {};

fetch('عامل ايه.txt')
	.then(response => response.text())
	.then(text => {
		responses['عامل ايه'] = text.split('\n');
	});

fetch('كيف حالك.txt')
	.then(response => response.text())
	.then(text => {
		responses['كيف حالك'] = text.split('\n');
	});

fetch('شكرا.txt')
	.then(response => response.text())
	.then(text => {
		responses['شكرا'] = text.split('\n');
	});

sendButton.addEventListener('click', () => {
	const message = messageInput.value.trim();
	const response = getResponse(message);
	responseDiv.innerText = response;
	messageInput.value = '';
});

function getResponse(message) {
	let response = '';
	const messages = message.split(' ');
	for (const msg of messages) {
		if (responses[msg]) {
			response += getRandomResponse(responses[msg]) + ' ';
		} else if (msg.includes('عامل')) {
			response += getRandomResponse(responses['عامل ايه']) + ' ';
		} else if (msg.includes('كيف')) {
			response += getRandomResponse(responses['كيف حالك']) + ' ';
		} else if (msg.includes('شكر')) {
			response += getRandomResponse(responses['شكرا']) + ' ';
		}
	}
	return response.trim();
}

function getRandomResponse(responses) {
	const randomIndex = Math.floor(Math.random() * responses.length);
	return responses[randomIndex];
}