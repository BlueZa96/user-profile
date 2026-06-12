const prompt = require("prompt-sync")();

let name = null;
let age = null;
let subscription = null;
let lastLogin = null;
let bonus = null;
let hasError = false;

const subscriptionAcceptList = [
    'free',
    'basic',
    'premium'
]

function validateString(str){
    return String(str).trim().length > 2;
}

function validateNumber(number){
    return Number.isFinite(Number(number));
}

const validateSubscription = (subscriptionId) => {
    return subscriptionId && subscriptionId >= 1 && subscriptionId <= subscriptionAcceptList.length && validateNumber(subscriptionId);
}

const getTimeOfDay = (hours) => {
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
        ageResultString += ` Вы не совершеннолетний пользователь`
    }

    return ageResultString;
}

function displayTime(){
    if (!lastLogin) {
        return 'Время последнего входа неизвестно.';
    }

    const hours = lastLogin.getHours();
    let timeResultString = `Сейчас ${getTimeOfDay(hours)}.`;

    if(hours >= 22 || hours <= 5){
        timeResultString += `Позднее время для входа`
    }
    
    return timeResultString;
}

function displayUserInfo(){
    if(!hasError){
        console.log(
        `Привет, ${name}!\n` +
        `${displayAge()}\n` +
        `${displayTime()}\n` +
        `Уровень доступа: ${getAccessLevel()}\n` +
        `Ваш бонус: ${bonus}\n`
        );
    }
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

function displaySubscriptionList(){
    console.log('Выерите тариф:')
    subscriptionAcceptList.forEach((item, index) => {
        console.log((index + 1) + '.' + item);
    });
}

function displayFirstStartMessage(){
    name = startNameInput();
    age = startAgeInput();
    subscription = subscriptionAcceptList[selectUserSubscription()];
    lastLogin = new Date();
    displayBonus();
}

function startNameInput(){
    console.log('Введите Ваше имя: ');
    const newName = prompt()

    if(!validateString(newName)){
        console.log('Ошибка проверки имени, убедитесь в корректности ввода');
        return afterErrorCallBack(startNameInput);
    }

    return newName;
}

function startAgeInput(){
    console.log('Введите Ваш возраст: ');
    const newAge = prompt()

    if(!validateNumber(newAge) || newAge <= 0){
        console.log('Ошибка проверки возраста, убедитесь в корректности ввода');
        return afterErrorCallBack(startAgeInput);
    }

    return newAge;
}

function selectUserSubscription(){
    displaySubscriptionList();

    const subscriptionId = Number(prompt());
    if(!validateSubscription(subscriptionId)){
        console.log('Ошибка проверки подписки, свяжитесь с тех поддержкой для решения вопроса');
        return afterErrorCallBack(selectUserSubscription);
    }

    return subscriptionId - 1; 
}

function afterErrorCallBack(callback){
    console.log('Выберите следующее действие:');
    console.log('1. Повторить ввод');
    console.log('2. Завершить работу приложения');

    const actionId = Number(prompt())
    if(validateNumber(actionId)){
        switch(actionId){
            case 1:
                return callback();
                break;
            case 2:
                process.exit(0);
                break;
            default:
                process.exit(0);
        }
    }else{
        return afterErrorCallBack(callback);
    }
}

function appStart(){
    displayFirstStartMessage();
    displayUserInfo();
}

appStart();