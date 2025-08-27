function fakt(n:number){
    if(n==0) return 1;
    let x=1;
    for(let i=1;i<=n;i++){
        x*=i
    }
    return x
}

function f(n:number){
    let a=fakt(n)
    let b=Math.pow(2,n)
    let r=Math.ceil(a/b)
    return r
}

// tes
let arr:number[]=[0,1,2,3,4,5,6]
for(let i=0;i<arr.length;i++){
    console.log("f("+arr[i]+") =", f(arr[i]!))
}
