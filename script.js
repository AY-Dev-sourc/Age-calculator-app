const button = document.getElementById('submit');
const lableDay = document.querySelector('.field label[for="day"]');
const lableMonth = document.querySelector('.field label[for="month"]');
const lableYear = document.querySelector('.field label[for="year"]');
const inputDay = document.getElementById('day');
const inputMonth = document.getElementById('month');
const inputYear = document.getElementById('year');
const errDay = document.getElementById('errDay');
const errMonth = document.getElementById('errMonth');
const errYear = document.getElementById('errYear');
const outDay = document.getElementById('days');
const outMonth = document.getElementById('months');
const outYear = document.getElementById('years');

function SetError(label,input,err,msg){
    label.classList.add('error');
    label.classList.add('error');
    label.classList.add('error');

    input.classList.add('error');
    input.classList.add('error');
    input.classList.add('error');

    err.textContent = msg;
    err.textContent = msg;
    err.textContent = msg;
};
function ClearError(label,input,err){
    label.classList.remove('error');
    label.classList.remove('error');
    label.classList.remove('error');

    input.classList.remove('error');
    input.classList.remove('error');
    input.classList.remove('error');

    err.textContent = '';
    err.textContent = '';
    err.textContent = '';
};

function AgeCalculator(birthDay,birthMonth,birthYear){
    const today = new Date();
    const d = today.getDate();
    const m = today.getMonth() + 1;
    const y = today.getFullYear();

    let D = d - birthDay;
    let M = m - birthMonth;
    let Y = y - birthYear;

    if(D < 0){
        M -= 1;
        const daysInPrevMonth = new Date(y, m - 1, 0).getDate();
        D += daysInPrevMonth;
    }
    if(M < 0){
        Y--;
        M += 12;
    }

    return {D,M,Y};
};

function validation(){
    let isValid = true;

    ClearError(lableDay,inputDay,errDay);
    ClearError(lableMonth,inputMonth,errMonth);
    ClearError(lableYear,inputYear,errYear);

    const now = new Date();
    const currentYear = now.getFullYear();

    const day = parseInt(inputDay.value.trim());
    const month = parseInt(inputMonth.value.trim());
    const year = parseInt(inputYear.value.trim());

    if(!day){ SetError(lableDay,inputDay,errDay,'This field is required'); isValid = false; }
    else if(day < 1 || day > 31){ SetError(lableDay,inputDay,errDay,'Must be a valid day'); isValid = false; }

    if(!month){ SetError(lableMonth,inputMonth,errMonth,'This field is required'); isValid = false; }
    else if(month < 1 || month > 12){ SetError(lableMonth,inputMonth,errMonth,'Must be a valid month'); isValid = false; }

    if(!year){ SetError(lableYear,inputYear,errYear,'This field is required'); isValid = false; }
    else if(year < 1000 || year > currentYear){ SetError(lableYear,inputYear,errYear,'Must be in the past'); isValid = false; }

    const birthDate = new Date(year, month-1, day);
    if(isValid && (birthDate > now || birthDate.getDate() !== day)){
        SetError(lableDay,inputDay,errDay,'Must be a valid date');
        SetError(lableMonth,inputMonth,errMonth,'Must be a valid date');
        SetError(lableYear,inputYear,errYear,'Must be a valid date');
        isValid = false;
    }

    return isValid ? { day, month, year } : null;
}


button.addEventListener('click', (e)=>{
    e.preventDefault();
    const values = validation();
    if (values) {
        const { Y, M, D } = AgeCalculator(values.day, values.month, values.year);
        outYear.textContent = Y;
        outMonth.textContent = M;
        outDay.textContent = D;
    }
});

[inputDay, inputMonth, inputYear].forEach(el => {
    el.addEventListener('input', () => {
        const regex = /^[1-9]\d*$/;
        if (!regex.test(el.value.trim())) {
            el.value = ""; 
        }
    });
});

