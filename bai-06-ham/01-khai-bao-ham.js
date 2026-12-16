function phaCaPhe(loai, soThiaDuong){
    const ly  = `1 ly ${loai}, ${soThiaDuong} thia duong`;
    return ly;
}
//Goi ham: moi lan 1 nguyen lieu khac
const lyCuaBun = phaCaPhe('americano', 2);
const lyCuaCow = phaCaPhe('latte', 5);
console.log(lyCuaBun);
console.log(lyCuaCow);

function loginCRM(){
    const email = 'admin@example.com';
    const password = '123456';
    console.log(`email : ${email}`);
    console.log(`password: ${password}`);
}
loginCRM();
loginCRM();