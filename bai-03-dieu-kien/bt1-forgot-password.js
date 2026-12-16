const raw_pageTitle = '\n            Forgot Password        ';
const new_pageTitle = raw_pageTitle.trim()
if( new_pageTitle === 'Forgot Password'){
    console.log("PASS");
}
else console.log("FAIL");
const result = new_pageTitle === 'Forgot Password' ? 'PASS' :'FAIL';
console.log(result);
const result_fail = raw_pageTitle === 'Forgot Password' ? 'PASS' :'FAIL';
console.log(result_fail);
