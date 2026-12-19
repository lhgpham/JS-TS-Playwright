const users = [
  { email: 'admin@example.com', role: 'admin' },
  { email: 'customer@example.com', role: 'customer' },
];
const getEmails = (list) => { return list.map((user) => user.email); }; //thiếu return, arrow function có dấu {} thì bắt buộc phải có return=> thêm return vào
console.log(getEmails(users));
const createResult = (status) => ({ status: status }); //{ } bị hiểu là thân hàm, kết quả undefined=>sửa lại thêm dấu ()
console.log(createResult('PASS'));
function buildUrl(baseUrl = 'https://crm.anhtester.com', path) {
  return `${baseUrl}${path}`;
}
console.log(buildUrl('https://crm.anhtester.com','/admin/authentication'));//Tham số mặc định đứng trước tham số bắt buộc, Đối số gán lệch, tham số sau thành undefined=> Đưa tham số mặc định xuống cuối
function getRole() {
  return users[0].role;
}
console.log(getRole());//thiếu dấu (), Không gọi hàm, in ra [Function: getRole] => sửa lại thêm ()
function done() {
  console.log('xong');
}
setTimeout(done, 100);//done() gọi hàm ngay lập tức rồi truyền kết quả undefined vào setTimeout, lỗi ERR_INVALID_ARG_TYPE => bỏ (), truyền chính hàm done làm callback