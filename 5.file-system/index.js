const fs=require('fs');
const path = require('path');

// create a folder
const dataFolder = path.join(__dirname,'data');

// if(!fs.existsSync(dataFolder))
// {
//     fs.mkdirSync(dataFolder);
//     console.log("Data folder has been created");
// }


// // create a folder within that data folder
// const filePath = path.join(dataFolder,"mytext.txt");

// fs.writeFileSync(filePath,"im writing data into my text file");


// // Read content from the file
// const contentInFile = fs.readFileSync(filePath,"utf8");
// console.log("THE CONTENT IN THE FILE IS : ",contentInFile);

// //Append the file
// fs.appendFileSync(filePath,"\nHey this is an appened line");
// const updatedContent = fs.readFileSync(filePath,"utf8");
// console.log("THE NEW CONTENT IN THE FILE IS :",updatedContent);

// same operations in ASYNC WAY
const asyncFilePath = path.join(dataFolder,"asyncText.text");
console.log(asyncFilePath);

fs.writeFile(asyncFilePath,"Hey im in asyncText file",(err)=>
{
    if(err) throw err;
    console.log("Async text file has been created");

    fs.readFile(asyncFilePath,"utf8",(err,data)=>
    {
        if(err) throw err;
        console.log("ASyncText Content: ",data);
    })

    fs.appendFile(asyncFilePath,"appendation of AsyncFile",(err)=>
    {
        if(err) throw err;
        console.log("APPENDATION HAS BEEN SUCCESSFUL");
    })
    fs.readFile(asyncFilePath,"utf8",(err,updatedAsyncFileContent)=>
    {
        if(err)throw err;
        console.log("CONTENT AFTER UPDATION :",updatedAsyncFileContent);
    })
})
