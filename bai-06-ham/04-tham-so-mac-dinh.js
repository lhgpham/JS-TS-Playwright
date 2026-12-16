function buildURL(path, baseURL = 'https://crm.anhtester.com'){
    return `${baseURL}${path}`;
}
console.log(buildURL('/admin/authentication'));
console.log(buildURL('/admin/authentication','http://localhost:8080'));

//vi du truong hop SAI
function buildURLSai(baseURL = 'https://crm.anhtester.com', path){
    return `${baseURL}${path}`;
}
console.log(buildURLSai('https://crm.anhtester.com'));

