const defaultUser = { email: 'admin@example.com', role: 'admin', profile: { language: 'en' } };
const customer = {  ...defaultUser, role: 'customer' }; //key viet sau ghi de key viet truoc=> nen phai dao nguoc thu tu cho ...defaultUser len truoc
console.log(customer.role);
const copy = { ...defaultUser, profile: { language: 'vi' }}; // ... chi cho phep cung tang => them phan long truc tiep;
console.log(defaultUser.profile.language);
const sameData = { role: 'admin' };
console.log(sameData.role === 'admin');//so xem co cung 1 object khong, khong so noi dung -> so tung thuoc tinh
console.log(defaultUser?.company?.name); //thieu du lieu TypeError: Cannot read properties of undefined=> Thêm ?. ở chỗ có thể thiếu
//const user = JSON.parse(defaultUser);//defaultUser đã là Object=> Bỏ JSON.parse
console.log(defaultUser.email); // user khong duoc define-> sua lai thanh defaultUser