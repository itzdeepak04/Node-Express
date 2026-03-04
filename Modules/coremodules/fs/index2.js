const fs=require('fs');

console.log('Start');



//CREATE THE FILES ASYNCHRONOUSLY

// fs.writeFile('./demo2.js','let val="deepak"; console.log(val); ', (error)=>{
//     if(error)
//     {
//         console.log("File is not created", error.message);
//     }
//     else
//     {
//         console.log("File is created successfully")
//     }
// })


//READ THE FILES ASYNCHRONOUSLY

// fs.readFile('./demo2.js','utf-8', (error,data)=>{
//     if(error)
//     {
//         console.log("File can't be readable", error.message);
//     }
//     else
//     {
//         console.log(data);
//     }
// })
// console.log("End");


//UPDATE(Replacing) THE FILES ASYNCHRONOUSLY


// fs.writeFile('./demo2.js','let val="deepak"; let val2="Nahak"; console.log(val); ', (error)=>{
//     if(error)
//     {
//         console.log("File is not created", error.message);
//     }
//     else
//     {
//         console.log("File is created successfully")
//     }
// })
// console.log("End");


//UPDATE(Appending) THE FILES ASYNCHRONOUSLY


// fs.appendFile('./demo2.js','console.log(val); ', (error)=>{
//     if(error)
//     {
//         console.log("Data not appended", error.message);
//     }
//     else
//     {
//         console.log("Data appended successfully")
//     }
// })
// console.log("End");


//Link THE FILE ASYNCHRONOUSLY


// fs.link('./demo2.js','link2.js', (error)=>{
//     if(error)
//     {
//         console.log("Link file not created", error.message);
//     }
//     else
//     {
//         console.log("Link file created successfully successfully")
//     }
// })
// console.log("end");


//Copy THE FILE ASYNCHRONOUSLY


// fs.copyFile('./demo2.js','./copy2.js', (error)=>{
//     if(error)
//     {
//         console.log("Copy file not created", error.message);
//     }
//     else
//     {
//         console.log("Copy file created successfully successfully")
//     }
// })
// console.log("end");


//DELETE THE FILE ASYNCHRONOUSLY


// fs.unlink('./link2.js', (error)=>{
//     if(error)
//     {
//         console.log("File not deleted", error.message);
//     }
//     else
//     {
//         console.log("File deleted successfully")
//     }
// })
// console.log("end");


//RENAME THE FILE ASYNCHRONOUSLY


// fs.rename('./demo2.js','./file2.js', (error)=>{
//     if(error)
//     {
//         console.log("File not renamed ", error.message);
//     }
//     else
//     {
//         console.log("File renamed successfully")
//     }
// })


//CREATE THE FOLDER ASYNCHRONOUSLY


// fs.mkdir('./demo', (error)=>{
//     if(error)
//     {
//         console.log("Folder not created ", error.message);
//     }
//     else
//     {
//         console.log("Folder created successfully")
//     }
// })


//REMOVE THE FOLDER ASYNCHRONOUSLY


fs.rmdir('./demo', (error)=>{
    if(error)
    {
        console.log("Folder not removed ", error.message);
    }
    else
    {
        console.log("Folder removed successfully")
    }
})


console.log("end");