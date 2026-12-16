const a = '  $2,400.00 ';
const b = '3.600.000 ₫';
const c = 'Showing 1 to 25 of 137 entries';
const number_a = Number(a.replaceAll(',','').replace('$','').trim());
console.log(number_a, typeof(number_a));
const number_b = Number(b.replaceAll('.','').replace('₫','').trim());
console.log(number_b, typeof(number_b));
const c_new = c.split(' ')[5];
console.log(c_new, typeof(c_new));

