export function register(){
    console.log('Сервер запустился, все good!');   
}

export function onRequestError(error, request, context) {
    console.log('💥 Поймали ошибку:', error.message, request.path);
}