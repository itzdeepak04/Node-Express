export function generateOtp()
{
    let otp='';
    for(let i=1;i<=4;i++)
    {
        otp+=Math.trunc(Math.random()*10);
    }
    return otp;
}