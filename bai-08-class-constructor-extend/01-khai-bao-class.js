class HocSinh{
    diaChiTruong = 'hanoi'; //bien toan cuc, co dinh
    constructor(name, age, address, score){
        this.hoten = name;  //hoten, tuoi, diaChi la bien toan cuc 
        this.tuoi = age;
        this.diaChi = address;
        this.diem = score;
    }
    getInfo(){
        console.log("ho ten: "+ this.hoten);
        console.log("tuoi: "+ this.tuoi);
    }
    //neu dung get thi phai bo dau () khi goi ham nay
    get getDiemTB(){
        console.log("diem: "+ this.diem);
    }
}


const hocSinh1 = new HocSinh("pham bun", 24, 'HN', 100);
const hocSinh2 = new HocSinh("pham vit", 14, 'HCMC',10);
hocSinh1.getInfo();
hocSinh2.getInfo();
hocSinh1.getDiemTB;
hocSinh2.getDiemTB;


class NhanVien{
    hoTen = 'hyun bin';
    tuoi = 40;
    getInfo(){
        console.log('ho ten: '+ this.hoTen);
        console.log('tuoi: '+ this.tuoi);
    }
}
const nhanVien1 = new NhanVien();
nhanVien1.getInfo();