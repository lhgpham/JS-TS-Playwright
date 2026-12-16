const env = (process.env.ENV ?? 'staging').trim().toLowerCase();
let timeout;
switch (env) {
    case 'dev':
        timeout = 60000;
        break;
    case 'staging':
        timeout = 30000;
        break;
    case 'prod':
        timeout = 15000;
        break;
    default:
        console.log(`ENV "${env}" không hợp lệ, không rơi vào prod.`);
}
const configRetries = 0;
const retries = configRetries ?? 2;
if(timeout != undefined){
    console.log(`[${env}] timeout=${timeout}, retries=${retries}`);
}
