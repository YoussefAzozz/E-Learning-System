import joi from "joi";


export const signupSchema = 

   joi.object({
        firstName:  joi.string().alphanum().min(3).max(20),
        lastName:  joi.string().alphanum().min(3).max(20),
        userName:  joi.string().alphanum().min(3).max(50).required(),
        email:  joi.string().email({minDomainSegments:2 , maxDomainSegments:4 , tlds:{allow:['com','net','edu','eg']}}).lowercase().required(),
        password:  joi.string().pattern(new RegExp("^[a-zA-Z0-9]{3,30}$")).lowercase().required(),
        cPassword:  joi.string().valid(joi.ref('password')).required(),
        phone: joi.string().required(),
        age: joi.number().integer().positive().min(10).max(95),
        role: joi.string().valid('student' , 'instructor' , 'admin').required()
    }).required();


export const loginSchema =  joi.object({
    email:  joi.string().email({minDomainSegments:2 , maxDomainSegments:4 , tlds:{allow:['com','net','edu','eg']}}).lowercase().required(),
    password:  joi.string().pattern(new RegExp("^[a-zA-Z0-9]{3,30}$")).lowercase().required()
}).required();


export const forgotPasswordSchema = joi.object({
    email:  joi.string().email({minDomainSegments:2 , maxDomainSegments:4 , tlds:{allow:['com','net','edu','eg']}}).lowercase().required(),
    password:  joi.string().pattern(new RegExp("^[a-zA-Z0-9]+$")).lowercase().required(),
    confirmPassword:  joi.string().valid(joi.ref('password')).required(),
    forgetPassCode: joi.string().pattern(new RegExp("^[1-9]{4}$")).required()
}).required(); 


// export const tokenParams = joi.object({
//     userToken: joi.string().pattern(new RegExp("[a-zA-Z0-9-_]+\.[a-zA-Z0-9-_]+\.[a-zA-Z0-9-_]+")).required()
// }).required();