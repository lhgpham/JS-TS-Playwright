const { default: test } = require("playwright/test");

const testCase = {
  id: 'CRM_LOGIN_TC_001',
  title: 'Mở trang đăng nhập khi chưa có phiên thì thấy biểu mẫu đăng nhập',
  priority: 'High',
  isAutomated: true,
  tags: ['@Smoke', '@CriticalPathSmoke', '@LoginPath'],
  steps: [
    'Mở https://crm.anhtester.com/admin/authentication',
    'Đọc URL trên thanh địa chỉ',
    'Đọc chữ trên tab trình duyệt',
    'Nhìn tiêu đề hiển thị trong khối biểu mẫu',
  ],
};
console.log(testCase.tags);
console.log(testCase.tags[0]);
console.log(testCase.tags.length);
console.log(testCase.tags.includes('@Smoke'));
console.log(testCase.tags.map(v=> v.toUpperCase())); //map: doi tung phan tu
console.log(testCase.tags.find(v=> v.includes('Path'))); //lay phan tu dau tien thoai mai dieu kien
console.log(testCase.tags.filter(v=> v.includes('Path')));