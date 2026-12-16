const loginUrl = 'https://crm.anhtester.com/admin/authentication';
const maxAttempts = 3;
let attempt = 0;
let isPageOpened = false;
while (!isPageOpened && attempt< maxAttempts){
    attempt++;
    isPageOpened = attempt ===4;
    console.log(`Lan thu ${attempt}: ${isPageOpened ? 'PASS' : 'FAIL'}`);
}
if(isPageOpened){
    console.log(`Mo duoc ${loginUrl} sau ${attempt} lan thu`);
}
else{
    console.log(`Khong mo duoc ${loginUrl} sau ${maxAttempts} lan thu`);
}