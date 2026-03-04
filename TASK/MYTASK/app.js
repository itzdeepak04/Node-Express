// console.log('hii');
const express=require('express');
const fs=require('fs');

//1
// fs.readFile('package.json','utf-8',()=>{
//     console.log('A');
// })
// console.log('B');

//2
// const app=express();
// app.get('/user/:id',(req,res)=>{res.send(req.params.id)});
// app.listen(8000,'localhost',()=>{
//     console.log('http://localhost:8000')
// })

//3
// setTimeout(()=>console.log('t'),0);
// Promise.resolve().then(()=>console.log('p'));
// console.log('s');

//4
// const arr=[1,2,3];
// const out=arr.map(x=>x*2);
// console.log(out);


// var arr1='john'.split('');
// var arr2=arr1.reverse();
// var arr3='jones'.split('');
// arr2.push(arr3);
// console.log('arr1'+arr1.length + 'arr1'+arr1.slice(-1));
// console.log('arr2'+arr2.length + 'arr2'+arr2.slice(-1));

// (function ()
// {
//     var a=b=3;
// })();
// console.log(typeof a !=='undefined');
// console.log(typeof b !=='undefined');

// var a={},b={key:'b'},c={key:'c'};
// a[b]=123;
// a[c]=456;
// console.log(a);

// console.log('0 || 1='+(0 ||1));
// console.log('1 || 2='+(1 ||2));
// console.log('0 || 1='+(0 ||1));
// console.log('0 || 1='+(0 ||1));

// var d={};
// ['zebra','horse'].forEach(function(k)
// {
//     d[k]=undefined;
// });
// console.log(d);

// const arr=[1,2,3];
// arr.length=1;
// console.log(arr);
// console.log(null==undefined);

function parent()
{
    let data=child;
    console.log(data());
    function child()
    {
        return 10;
    }
}
parent();