window.addEventListener('DOMContentLoaded', (event) => {

    const apiKey = 'd77e8a80bfcc7551c3135a39d716ce92';

    const weatherElement = document.getElementById('weather');
    const sumbitBtn = document.getElementById('sumbitBtn');
    const input = document.getElementById('citiInput');
    const iconw = document.getElementById('img');
    const city = document.getElementById('city');

    sumbitBtn.addEventListener('click', (event) => {

        event.preventDefault();

        const cityName = input.value.trim();

        if (!cityName) {
            weatherElement.innerHTML = 'Пожалуйста, введите название города.';
            return;
        }

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

        fetch(url)
            .then((response) => response.json())
            .then((data) => {

                if (data.cod != 200) {
                    weatherElement.innerHTML = 'Город не найден!';
                    return;
                }

                const temperature = data.main.temp;
                const description = data.weather[0].description;

                console.log(data);

                city.innerText = data.name + " Страна: " + data.sys.country;

                iconw.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}.png`;

                weatherElement.innerHTML =
                    `Текущая температура: ${temperature}°C<br>
                    Описание: ${description}`;

            })

            .catch((error) => {
                console.error('Произошла ошибка:', error);
                weatherElement.innerHTML = 'Ошибка получения погоды!';
            });

    });

});
