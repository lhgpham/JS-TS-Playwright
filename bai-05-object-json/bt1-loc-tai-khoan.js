const fs = require('node:fs');
const jsonText = fs.readFileSync('bai-05-object-json/data/users.json', 'utf-8');
const users = JSON.parse(jsonText);
const result = users.filter((user) => user.isActive === true);
const emails = result.map((user) => user.email);
console.log(emails);
for(const {email, role} of result){
    console.log(`${email}: ${role}`);
}
