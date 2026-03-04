const val=require('os');
console.log(val.totalmem());
console.log(val.freemem());
// console.log(val.cpus());
console.log(val.cpus().length);
console.log(val.hostname());
console.log(val.type());
console.log(val.release());
console.log(val.arch());