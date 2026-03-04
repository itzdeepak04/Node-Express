const fs=require('fs');
console.log("start");




//CREATE THE FILES SYNCHRONOUSLY

//  try{
//     fs.writeFileSync('./demo.js','let a=10; let b=20; console.log(a+b);')
//     console.log("File is created");
//  }
//  catch(error)
//  {
//     console.log("File not created something went wrong", error.message);
//  }


//READ THE FILES SYNCHRONOUSLY

//    try{
//      const data=fs.readFileSync('./demo.js', 'utf-8');
//     console.log(data);
//    }
//    catch(error){
//       console.log("File cannot be read something went wrong", error.message);
//    }
//  console.log("end");


// 
//UPDATE(Replacing) THE FILES SYNCHRONOUSLY

//  try{
//     fs.writeFileSync('./demo.js','let a=10; let b=20; let c=30; console.log(a+b+c);')
//     console.log("File is created");
//  }
//  catch(error)
//  {
//     console.log("File not created something went wrong", error.message);
//  }
//  console.log("end");



//UPDATE(Appending) THE FILES SYNCHRONOUSLY

//  try{
   //     fs.appendFileSync('./demo.js','console.log(a+b+c);')
   //     console.log("Data appended successfully");
   //  }
   //  catch(error)
   //  {
      //     console.log("Data not appended", error.message);
      //  }
      //  console.log("end");


//LINK THE FILE SYNCHRONOUSLY


// try{
//     fs.linkSync('./demo.js','./link.js')
//     console.log("Link file created successfully");
//  }
//  catch(error)
//  {
//     console.log("Link file not created", error.message);
//  }
//  console.log("end");



 
//COPY THE FILE SYNCHRONOUSLY


// try{
//     fs.copyFileSync('./demo.js','./copy.js')
//     console.log("Copy file created successfully");
//  }
//  catch(error)
//  {
//     console.log("Copy file not created", error.message);
//  }
//  console.log("end");



//DELETE THE FILE SYNCHRONOUSLY


// try{
//     fs.unlinkSync('./link.js')
//     console.log("File deleted successfully");
//  }
//  catch(error)
//  {
//     console.log("File not deleted", error.message);
//  }
//  console.log("end");



//RENAME THE FILE SYNCHRONOUSLY


// try{
//     fs.renameSync('./demo.js','./file.js')
//     console.log("File renamed successfully");
//  }
//  catch(error)
//  {
//     console.log("File not renamed", error.message);
//  }



//CREATE THE FOLDER SYNCHRONOUSLY


// try{
//     fs.mkdirSync('./demo2')
//     console.log("Folder created successfully");
//  }
//  catch(error)
//  {
//     console.log("Folder not created", error.message);
//  }


//Remove THE FOLDER SYNCHRONOUSLY


try{
    fs.rmdirSync('./demo2')
    console.log("Folder removed successfully");
 }
 catch(error)
 {
    console.log("Folder not removed", error.message);
 }

 console.log("end");