
// var rightNow = new Date();

// console.log(rightNow.getDay())
// console.log(rightNow.getDate())
// console.log(rightNow.getFullYear())
// console.log(rightNow.getHours())
// console.log(rightNow.getMilliseconds())
// console.log(rightNow.getMinutes())
// console.log(rightNow.getMonth())
// console.log(rightNow.getSeconds())
// console.log(rightNow.getTime())


//  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// const monthsnames = ["Jan", "Feb", "Mar", "Apr"]


//  console.log(dayNames[rightNow.getDay()])
//  console.log(monthNames[rightNow.getMont()])

// setInterval(function (){
//     let currentTime = moment().format("DD/MM/YYYY hh;mm;ss.SSS A")
//     document.querySelector(".my-para").innerText = currentTime
// }, 1 )





//   let today = new Date();



// today.setFullYear(2019)
// today.setMonth(3)
// today.setDate(8)

// console.log(today.getFullYear())
// console.log(today.getMonth())
// console.log(today.getDate())




function updateDateTime() {
    let now = new Date();

    let date = now.toDateString();
    let hours = String(now.getHours()).padStart(2, '0');
    let minutes = String(now.getMinutes()).padStart(2, '0');
    let seconds = String(now.getSeconds()).padStart(2, '0');
    let milliseconds = String(now.getMilliseconds()).padStart(3, '0');

    document.getElementById("date").innerText = date;
    document.getElementById("time").innerText =
        `${hours}:${minutes}:${seconds}`;
    document.getElementById("ms").innerText =
        `.${milliseconds}`;
}

setInterval(updateDateTime, 1);
updateDateTime();
