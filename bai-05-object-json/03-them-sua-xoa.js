const adminUser ={
    email: 'admin@gmail.com',
    role : 'admin',
    tempNote: 'ghi chu tam'
};
adminUser.role = 'member'; //sua thuoc tinh da co
adminUser.isActive = true; //them thuoc tinh moi
delete adminUser.tempNote; //xoa thuoc tinh
console.log(adminUser)