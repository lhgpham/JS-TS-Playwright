const users = [
    { email: 'admin@example.com', role: 'admin', loginPath: '/admin/authentication' },
    { email: 'projectmanager@example.com', role: 'project-manager', loginPath: '/admin/authentication' },
    { email: 'customer@example.com', role: 'customer', loginPath: '/authentication/login' },
];
//Ham nhan 1 HAM KHAC (callback), roi goi lai no cho tung user
function chayVoiMoiUser(danhsach, callback){
    for(const user of danhsach){
        callback(user);
    }
}
//cach 1: truyen 1 ham co ten
function inEmail(user){
    console.log('Email: ', user.email);
}
chayVoiMoiUser(users, inEmail);