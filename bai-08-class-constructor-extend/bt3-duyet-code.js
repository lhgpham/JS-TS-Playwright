class BasePage {
  constructor(path) {
    this.url = `https://crm.anhtester.com${path}`;
  }
  open() {
    console.log(`Mở trang ${this.url}`);
  }
}
class LoginPage extends BasePage {
  constructor() {
    super('/admin/authentication');
    this.emailLabel = 'Email Address';//Class con có constructor nhưng this xuất hiện trước cả super-> Đưa super(...) lên dòng đầu constructor
  }
  login(email) {
    console.log(`Điền "${email}" vào ô ${this.emailLabel}`);//method đọc thuộc tính mà thiếu this. -> sửa lại thành this.emailLabel
 //   console.log(email.includes('@') ? 'PASS' : 'FAIL'); // Class trang tự so sánh kết quả, tự in PASS/FAIL-> Method của class trang chỉ thao tác hoặc trả giá trị; việc kiểm tra chuyển về test
  }
}
const loginPage = new LoginPage(); //thiếu new => sửa lại thêm new 
loginPage.open();
loginPage.login('admin@example.com');
