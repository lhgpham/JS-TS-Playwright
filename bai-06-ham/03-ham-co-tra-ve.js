const globalTotalCustomer = 1000;
function getCustomerTotal(){
    const totalCustomer = '4111';
    const localCustomer = 1000;
    return totalCustomer;//mang gia tri ra ben ngoai ham de co the su dung ben ngoai ham
    
}
console.log('tong so luong customer: '+ getCustomerTotal());
const totalCustomer = getCustomerTotal()
console.log('so sanh tong so luong customer: '+ (totalCustomer ==='4110' ? 'Yes' : 'No'));

function getCustomerTotal2(){
    console.log("Tong so luong customer ben trong ham:"+ globalTotalCustomer);
}
getCustomerTotal2();