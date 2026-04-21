import bcrypt from "bcrypt"

const serviceHashPassword = async(plainText : string): Promise<string>=>{
    return await bcrypt.hash(plainText,12);
}

const serviceComparePassword = async(plainText : string, hashPasswordValue : string) : Promise<boolean>=>{
    return await bcrypt.compare(plainText,hashPasswordValue);
}

export{

    serviceComparePassword,
    serviceHashPassword

}