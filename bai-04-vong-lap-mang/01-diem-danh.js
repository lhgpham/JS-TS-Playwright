for(let i=1; i<=5; i++){
    console.log(`Diem danh ban so ${i}`);
    if(i ===3){
        console.log('khong chay duoc nua, dung')
        break;
    }
}
console.log('Done');

for(let i = 0; i<=10; i++){
    if(i%2===0){
        console.log(i + ' la so chan');
    }
    else console.log(i+ ' la so le')
}

for(let i =1; i<=5; i++){
    if (i===2){
        console.log(`TC${i} tam tat, bo qua`);
        continue; //nhay sang luot ke tiep cua vong lap for 
    }
    if (i===4){
        console.log(`TC${i} dung chay`);
        break;//thoat han vong lap
    }
    console.log(`TC${i}: PASS`);
}

// Gọi điện: chưa ai nghe máy thì gọi lại, nhiều nhất 3 lần
const maxCalls = 3;
let callCount = 0;
let isAnswered = false;

while (!isAnswered && callCount < maxCalls) {
  callCount++;
  console.log(`Gọi lần ${callCount}: không ai nghe máy`);
}
console.log(`Dừng sau ${callCount} lần gọi`);

const arr = ['a','b','c'];
console.log(arr.length);
console.log(arr[1]);
arr.push('d');
console.log(arr);
arr.pop();
console.log(arr);
arr.splice(1,2);//xoa phan tu thu 2(chi so 1) trong gio
console.log(arr);

