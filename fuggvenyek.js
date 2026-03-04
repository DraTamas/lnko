export function lnko(a, b){
    a=Math.abs(a)
    b=Math.abs(b)

    while (a!=b){
        if (a>b){
            a=a-b;
        }else{
            b=b-a;
        }
    }
    return a;
}