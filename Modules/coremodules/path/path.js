const path=require('path');
const myPath='assets/images/vk.jpeg';
console.log(path.dirname(myPath));
console.log(path.extname(myPath));
console.log(path.basename(myPath));
console.log(path.join('backend', 'src', myPath));