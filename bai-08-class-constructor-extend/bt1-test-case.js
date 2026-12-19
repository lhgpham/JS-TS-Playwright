class TestCase {
  constructor(id, title, status = "not-run") {
    this.id = id;
    this.title = title;
    this.status = status;
  }
  markPassed() {
    this.status = "passed";
    return this.status;
  }
  markFailed() {
    this.status = "failed";
    return this.status;
  }
  summary() {
    return `[${this.status}] ${this.id} - Mở trang ${this.title}`;
  }
}
const tc1 = new TestCase("TC01", "đăng nhập");
const tc2 = new TestCase("TC02", "đăng ký");
const tc3 = new TestCase("TC03", "khách hàng");
tc1.markPassed();
tc2.markPassed();
tc3.markFailed();

const testCases = [tc1, tc2, tc3];
for (const tc of testCases) {
  console.log(tc.summary());
}
