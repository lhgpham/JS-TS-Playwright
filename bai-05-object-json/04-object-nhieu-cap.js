const adminUser = {
  email: 'admin@example.com',
  role: 'admin',
  profile: {
    displayName: 'Admin Anh Tester',
    language: 'en',
    address: { city: 'Hà Nội', country: 'Việt Nam' },
  },
};

console.log(adminUser.profile.address.city);
adminUser.profile.address.city = 'TPHCM';
console.log(adminUser.profile.address.city);//cap nhat gia tri
console.log(adminUser);
delete adminUser.profile.address.country;
adminUser.profile.address.language = 'en';
console.log(adminUser);

