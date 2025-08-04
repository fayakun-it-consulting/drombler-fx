
const fs = require('fs');
const JavaToTypescriptConverter = require('java2typescript');

export default function (){

    let folderRegEx = new RegExp("^dombler-fx-core");

    fs.readdir("..", function (err: any, files: any[]){
            files.forEach(async (file: string) => {
                // will also include directory names
                if (folderNameStartWithPattern(file, folderRegEx)) {
                    const configuration = {
                        packageRoot: "../" + file,
                    };

                    const converter = new JavaToTypescriptConverter(configuration);
                    await converter.startConversion();
                }
            });
        });
}

function folderNameStartWithPattern(folder: any, pattern: RegExp){
    if (pattern.test(folder))
        return true;
    else
        return false;
}