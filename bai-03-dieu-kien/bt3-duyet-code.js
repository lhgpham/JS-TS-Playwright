const status = 404;
const retries = 0;
const env = 'staging';
const errorCount = '0';
const actualTitle = 'Perfex CRM | Anh Tester Demo - Login';

if (status === 200) {
  console.log('Trang phản hồi thành công');
}

const retryCount = retries ?? 3;
console.log(`Số lần chạy lại: ${retryCount}`);

let baseUrl;
switch (env) {
  case 'dev':
    baseUrl = 'https://dev.crm.example.com';
    break;
  case 'staging':
    baseUrl = 'https://staging.crm.example.com';
    break;
  case 'prod':
    baseUrl = 'https://crm.anhtester.com';
    break;
  default:
    throw new Error(`ENV "${env}" không hợp lệ. Chỉ chấp nhận: dev, staging, prod`);
}
console.log(`Mở trang: ${baseUrl}`);

let result;
if (Number(errorCount) !== 0) {
  result = 'FAIL-ERROR';
} else if (!actualTitle.includes('Login')) {
  result = 'FAIL-TITLE';
} else {
  result = 'PASS';
}
console.log(result);
