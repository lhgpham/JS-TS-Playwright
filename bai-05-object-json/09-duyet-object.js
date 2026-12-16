const config = {
    baseURL : 'https://crm.anhtester.com',
    timeout: 3000,
    headless: true,
};
console.log(Object.keys(config));
console.log(Object.values(config));
console.log(Object.entries(config));

for(const key of Object.keys(config)){
    console.log(`${key}: ${config[key]}`);
}