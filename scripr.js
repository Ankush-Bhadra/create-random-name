

let btn = document.querySelector('button')
let main = document.querySelector('main')
let body = document.querySelector('body')

let arr =['i am ankush','shib','honey','soumik','anirban']

btn.addEventListener('click',function(){
    let a = Math.floor(Math.random()*arr.length)
    let h1 = document.createElement('h1')
    h1.innerHTML=arr[a]
    let x= Math.random()*100
    let y= Math.random()*100
    let rot= Math.random()*360
    let scl= Math.random()*4
    let c1= Math.random()*256
    let c2= Math.random()*256
    let c3= Math.random()*256

    h1.style.left = x + '%'
    h1.style.top = y + '%'
    h1.style.rotate = x + '%'
    h1.style.scale = x + '%'
    h1.style.position='absolute'
    h1.style.transition='transform 0.3s ease'
    h1.style.transform = `rotate(${rot}deg) scale(${scl})`
    h1.style.color=`rgb(${c1},${c2},${c3})`
    btn.style.color=`rgb(${c1},${c2},${c3})`
    body.style.backgroundColor=`rgb(${c1},${c2},${c3})`
    main.appendChild(h1)
})