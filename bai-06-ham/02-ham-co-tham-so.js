function login(email,password){
    console.log("input email:", email);
    console.log("input password:", password);
}
login('abc@gmail.com','12345');
login('bcd@gmail.com','6789');

function tinhLaiSuat(tienGui, laiSuat, thoiGian){
    const tienLai = tienGui * (laiSuat/100) * thoiGian;
    return tienLai;
}
const tienLaiCuoi = tinhLaiSuat(100000000, 0.8, 12);
console.log("Tien lai: "+ tienLaiCuoi);

const tienLaiCuoi2 = tinhLaiSuat(200000000, 0.6, 12);
console.log("Tien lai: "+ tienLaiCuoi2);

function getCustomerTotal(){
    //dung automation playwright de get text tu UI so luong customer
}