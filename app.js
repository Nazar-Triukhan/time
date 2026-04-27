// const minutRef = document.querySelector('.num')
// const secondRef = document.querySelector('.second')
// const startBtnRef = document.querySelector('.start')
// const timeRef = document.querySelector('.time')

// let id = null


// startBtnRef.addEventListener('click',() => {
//     const min = parseInt(minutRef.value)
//     const sec = parseInt(secondRef.value)

//     let total = (min * 60) + sec
//     id = setInterval(() => {
//         if(total <= 0 ){
//             timeRef.textContent = 'час вийшов'
//             clearInterval(id)
//             return
//         }
//         total--   
//         let m = Math.floor(total / 60) 
//         let s = total % 60
//         timeRef.textContent = `Хвилини: ${m < 10? '0' + m : m} , Секунди: ${s < 10? '0' + s : s}`
        
//     },1000)
// })


const text = document.querySelector('.text')

let total = 1000

let id = setInterval(() => {
    if(total <= 0){
        clearInterval(id)
        text.textContent = 'Час вийшов'
        return
    }
    total--
      const days = Math.floor(total / 86400);
      const hours = Math.floor((total % 86400) / 3600);
      const minutes = Math.floor((total % 3600) / 60);
      const seconds = total % 60;
    text.textContent = `До кінця акцій залишилося: Дні: ${days < 10? '0' + days: days} , Години: ${hours < 10? '0' + hours: hours} , Хвилии: ${minutes < 10? '0' + minutes: minutes} , Секунди: ${seconds < 10? '0' + seconds: seconds}`
},10)