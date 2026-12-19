// Lấy class cha từ file nằm cùng thư mục pages/

import { BasePage } from "./basePage.js";

export class LoginPage  {
    basePage = new BasePage();
    login(email, password){
        this.basePage.open();
        this.basePage.getTitle();
    }
//this dai dien cho class: neu khai bao bien o ngay trong class, k thuoc ham trong class (bien toan cuc) thi khi goi vao trong ham phai dung this. 
//neu goi truc tiep trong ham thi ngay trong ham do goi luon ma khong can dung this

}