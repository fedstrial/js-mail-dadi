const allowedMails = [
	"alice@example.com",
	"bob@gmail.com",
	"charlie@yahoo.com",
	"david@outlook.com",
	"eve@company.org",
	"frank@protonmail.com",
	"grace@school.edu",
	"heidi@startup.io",
	"ivan@mydomain.net",
	"judy@workplace.com",
	"karen@nonprofit.org",
	"leo@designstudio.com",
	"mia@techhub.io",
	"nick@consulting.net",
	"olivia@healthcare.org",
	"peter@finance.com",
	"quinn@developers.dev",
	"rachel@university.edu",
	"sam@agency.co",
	"tina@researchlab.org",
	"ursula@travelers.io",
	"victor@innovation.net",
	"wendy@global.org",
	"xavier@creativehub.com",
	"zoe@environment.org"
];

const userInput = prompt("Insert your email")
let allowed = false

for (let i = 0; i < allowedMails.length; i++) {
	const allowedMail = allowedMails[i];

	if (userInput === allowedMail) {
		allowed = true;
		break
	}
}

if (allowed) {
	alert("Email found in the list")
} else {
	alert("Email not found in the list")
}