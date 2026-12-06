const eventName = 'ჯაზის საღამო';
const city ='თბილისი';
const date = '14 ივნისი';
const ticketPrice = 45;
const tickets = 3;
const ticket = ` ${eventName} — ${city}
 თარიღი: ${date}
 ბილეთი: ${tickets} × ${ticketPrice} ლარი
 სულ: ${tickets * ticketPrice} ლარი  `;

console.log(ticket);