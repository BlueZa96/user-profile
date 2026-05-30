const prompt = require("prompt-sync")();

let name = null;
let age = null;
let subscription = null;
let lastLogin = null;
let bonus = null;
let isHaveError = false;

const subscriptionAcceptList = [
    'free',
    'basic',
    'premium'
]

function validateAge(age){
    if(typeof age !== 'number' || age <= 0 || !age){
        console.log('Ошибка проверки возраста, убедитесь в корректности ввода');
        isHaveError = true;
    }
}

const validateName = function(name){
    if(!name){
        console.log('Ошибка проверки имени, убедитесь в корректности ввода');
        isHaveError = true;
    }
}

const validateSubscription = (subscriptionId) => {
    console.log(subscriptionId);
    if(subscriptionId < 0 || subscriptionId > subscriptionAcceptList.length || !subscriptionId){
        console.log('Ошибка проверки подписки, свяжитесь с тех поддержкой для решения вопроса');
        isHaveError = true;
    }
}

const getTimeOfDay = () => {
    const hours = lastLogin.getHours();
    
    if(hours >= 5 && hours <= 11){
        return 'Утро';
    }

    if(hours >= 12 && hours <= 17){
        return 'День';
    }

    if(hours >= 18 && hours <= 21){
        return 'Вечер';
    }

    if(hours >= 22 || hours <= 4){
        return 'Ночь'
    }
}

const getAccessLevel = () => {
    switch(subscription){
        case 'premium':
            return 'Полный доступ';
        case 'basic':
            return 'Ограниченный доступ'
        case 'free':
            return 'Доступ только к бесплатному контенту'
        default:
            return 'Ошибка доступа';
    }
}

function displayAge(){
    let ageResultString = `Вам ${age} лет.`

    if(age < 18){
        ageResultString += `Вы не совершеннолетний пользователь`
    }

    return ageResultString;
}

function displayTime(){
    const hours = lastLogin.getHours();
    let timeResultString = `Сейчас ${getTimeOfDay()}.`;

    if(hours >= 22 || hours <= 5){
        timeResultString += `Позднее время для входа`
    }
    
    return timeResultString;
}

function displayUserInfo(){
    if(!isHaveError){
        console.log(
        `Привет, ${name}!\n` +
        `${displayAge()}\n` +
        `${displayTime()}\n` +
        `Уровень доступа: ${getAccessLevel()}\n` +
        `Ваш бонус: ${bonus}\n`
        );
    }
}

function selectUserSubscription(){
    console.log('Выерите тариф:')
    subscriptionAcceptList.map((item, index) => {
        console.log(index + '.' + item);
    });
    return prompt();
}

function displayBonus(){
    bonus = age % 10;

    if (subscription === 'premium') {
        bonus += 5;
    } else if (subscription === 'basic') {
        bonus += 2.5;
    } else {
        bonus += 0.5;
    }
}

function displayFirstStartMessage(){
    name = validateName(prompt('Введите Ваше имя: '));
    age = validateAge(Number(prompt('Введите Ваш возраст: ')));
    subscription = subscriptionAcceptList[validateSubscription(selectUserSubscription())];
    lastLogin = new Date();
    displayBonus();
}

function appStart(){
    displayFirstStartMessage();
    displayUserInfo();
}

appStart();