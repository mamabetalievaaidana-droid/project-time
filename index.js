let time = document.querySelector(".time");
let date = document.querySelector(".date");

let hours = time.querySelector("hours");
let minutes = time.querySelector(".minutes");

let day = date.querySelector(".months");
let months = date.querySelector(".months");
let year = date.querySelector(".year");

Date.prototype.formatDate = function (formatDate = "dd-mm-yy") {
    const replaces = {
        yyyy: this.getFullYear(),
        mm: ("0" + (this.getMonth() +1)).slice(-2),
        dd: ("0" + this.getDate()).slice(-2),
        hh: ("0" + this.getHours()).slice(-2),
        MM: ("0" + this.getMinutes()).slice(-2),
        ss: ("0" + this.getSeconds()).slice(-2),
    };

    let result = formatDate;

    for (const replace in replaces) {
        result = result.replace(replace, replaces[replace]);
    }

    return result;
};

function updateDateTime() {
    let date = new Date();

    hours.textContent = date.formatDate("hh");
    minutes.textContent = date.formatDate("MM");
    seconds.textContent = date.formatDate("ss");

    day.textContent = date.formatDate("dd");
    months.textContent = date.formatDate("mm");
    year.textContent = date.formatDate("yyyy");
}

updateDateTime();
setInterval(updateDateTime, 1000);

// function twoSum(a, b) {
//  return a + b;
// }

// console.log(twoSum(30, 30));