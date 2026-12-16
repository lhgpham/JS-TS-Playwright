let ADMIN_EMAIL = 'test123@gmail.com';
const adminUser={
    email: ADMIN_EMAIL ?? 'admin@example.com', //?? de khai bao gia tri mac dinh: k thay gia tri thi lay gia tri mac dinh 
    role: 'admin',
    loginPath: '/admin/authentication',
    displayName: 'Admin Tester'
}
console.log(adminUser.displayName);
console.log(adminUser);
console.log(adminUser['role']);
for(let key of Object.keys(adminUser)){
    console.log(key+ " : "+ adminUser[key]);
}