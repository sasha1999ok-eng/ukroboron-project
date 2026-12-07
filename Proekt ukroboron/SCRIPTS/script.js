function $(selector) {
    return document.querySelector(selector);
}

function $$(selector) {
    return document.querySelectorAll(selector);
}

function openOv(id) {
    $('#' + id).classList.add('on');
}

function closeOv(id) {
    $('#' + id).classList.remove('on');
}

$$('.ov').forEach(function (overlay) {
    overlay.addEventListener('click', function (event) {
        if (event.target === overlay) {
            overlay.classList.remove('on');
        }
    });
});

$('#theme').onclick = function () {
    document.body.classList.toggle('night');
    var isNight = document.body.classList.contains('night');
    $('#theme').textContent = isNight ? '☀️ День' : '🌙 Ніч';
};

$$('.tabs button').forEach(function (button) {
    button.onclick = function () {
        $$('.tabs button, .tab').forEach(function (element) {
            element.classList.remove('on');
        });
        button.classList.add('on');
        $$('.tab')[button.dataset.t].classList.add('on');
    };
});

var data = [
    ["Антонов", "Київ · авіабудування", "#2f5d3a", "#6fbf7f"],
    ["Південмаш", "Дніпро · ракетно-космічна галузь", "#1f4e79", "#7fb3e0"],
    ["КБ «Луч»", "Київ · ракетні комплекси", "#7a3b1f", "#e0a37f"],
    ["Завод Малишева", "Харків · бронетехніка", "#4a4a2a", "#c9c96f"],
    ["КБ Морозова", "Харків · конструкторське бюро", "#3b2f5d", "#a99be0"],
    ["Мотор Січ", "Запоріжжя · авіадвигуни", "#5d2f2f", "#e09b9b"],
    ["Артилерія", "Самохідні гаубиці", "#2f4f4f", "#7fe0d0"],
    ["БпЛА", "Безпілотні літальні апарати", "#1d3d2a", "#f2c94c"],
    ["Морські дрони", "Безекіпажні катери", "#12395c", "#4fc3f7"],
    ["Радіоелектроніка", "РЕБ та зв'язок", "#4a2f5d", "#e07fe0"]
];

function makeImage(title, subtitle, color1, color2) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="320">'
        + '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">'
        + '<stop offset="0" stop-color="' + color1 + '"/>'
        + '<stop offset="1" stop-color="' + color2 + '"/>'
        + '</linearGradient></defs>'
        + '<rect width="640" height="320" fill="url(#g)"/>'
        + '<text x="320" y="160" font-size="42" fill="#fff" text-anchor="middle" font-family="Arial" font-weight="bold">' + title + '</text>'
        + '<text x="320" y="205" font-size="20" fill="#fff" text-anchor="middle" font-family="Arial">' + subtitle + '</text>'
        + '</svg>';
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

var images = [];
for (var i = 0; i < data.length; i++) {
    images.push(makeImage(data[i][0], data[i][1], data[i][2], data[i][3]));
}

var current = 0;
var timer = null;

function show(index) {
    current = (index + images.length) % images.length;
    $('#gimg').src = images[current];
    $('#gcap').textContent = data[current][0] + ' — ' + data[current][1];
}

function play() {
    timer = setInterval(function () {
        show(current + 1);
    }, 3000);
    $('#auto').textContent = '⏸ Стоп';
}

function stop() {
    clearInterval(timer);
    timer = null;
    $('#auto').textContent = '▶ Старт';
}

$('#prev').onclick = function () {
    show(current - 1);
};
$('#next').onclick = function () {
    show(current + 1);
};
$('#auto').onclick = function () {
    if (timer) {
        stop();
    } else {
        play();
    }
};

images.forEach(function (src, index) {
    var thumb = document.createElement('img');
    thumb.src = src;
    thumb.width = 80;
    thumb.height = 40;
    thumb.style.cursor = 'pointer';
    thumb.style.borderRadius = '6px';
    thumb.onclick = function () {
        show(index);
    };
    $('#thumbs').append(thumb);
});

show(0);
play();

[6, 7, 8].forEach(function (index) {
    var img = document.createElement('img');
    img.src = images[index];
    img.draggable = true;
    img.id = 'd' + index;
    img.ondragstart = function (event) {
        event.dataTransfer.setData('t', img.id);
    };
    $('#src').append(img);
});

var dropZone = $('#drop');

dropZone.ondragover = function (event) {
    event.preventDefault();
    dropZone.classList.add('over');
};

dropZone.ondragleave = function () {
    dropZone.classList.remove('over');
};

dropZone.ondrop = function (event) {
    event.preventDefault();
    dropZone.classList.remove('over');
    var element = document.getElementById(event.dataTransfer.getData('t'));
    if (element) {
        dropZone.append(element);
    }
};

$$('img').forEach(function (img, index) {
    img.classList.add('e' + (index % 5));
});

setInterval(function () {
    $('#clock').textContent = new Date().toLocaleTimeString('uk-UA');
}, 1000);

var facts = [
    "Ан-225 «Мрія» — найбільший вантажний літак у світі, створений в Україні.",
    "Українські конструкторські бюро розробляють ракетно-космічну техніку ще з радянських часів.",
    "З 2022 року в Україні стрімко зросло виробництво безпілотників різних типів.",
    "Харків — один з головних центрів бронетанкобудування України.",
    "Запорізька «Мотор Січ» виготовляє двигуни для літаків і вертольотів."
];

$('#fact').onclick = function () {
    var index = Math.floor(Math.random() * facts.length);
    $('#factTxt').textContent = facts[index];
};

function toggleHelp() {
    $('#help').classList.toggle('on');
}
$('#helpBtn').onclick = toggleHelp;

var qa = [
    ["привіт|добр", "Вітаю! Чим допомогти?"],
    ["тем|ніч|день", "Кнопка «Ніч/День» у шапці змінює фон, шрифти та вигляд зображень."],
    ["галере|слайд|фото", "Галерея перемикається кнопками «Назад/Вперед», а «Стоп/Старт» керує автопрокруткою."],
    ["розробник|автор", "Натисніть «Про розробника» у шапці — відкриється вікно з інформацією про автора."],
    ["антонов|мрія", "«Антонов» — київський авіабудівний концерн, автор Ан-225 «Мрія» та Ан-124 «Руслан»."],
    ["харків|малишев|морозов", "У Харкові працюють Завод Малишева та КБ імені Морозова — центр бронетехніки."],
    ["дрон|бпла|безпілот", "Безпілотні системи — один із найшвидше зростаючих напрямів галузі з 2022 року."],
    ["запоріж|мотор", "«Мотор Січ» у Запоріжжі виробляє авіаційні двигуни."],
    ["клавіатур", "Кнопка «⌨ Клавіатура» відкриває екранну клавіатуру для введення запитання."],
    ["таймер|годинник|drag", "Внизу сторінки є годинник, факти та блок Drag & Drop зі «Складом»."]
];

function ask() {
    var value = $('#msg').value.trim();
    if (!value) {
        return;
    }

    var log = $('#log');
    var me = document.createElement('div');
    me.className = 'me';
    me.textContent = value;
    log.append(me);

    var found = null;
    for (var i = 0; i < qa.length; i++) {
        var pattern = new RegExp(qa[i][0]);
        if (pattern.test(value.toLowerCase())) {
            found = qa[i];
            break;
        }
    }

    var bot = document.createElement('div');
    bot.className = 'bot';
    bot.textContent = '🤖 ' + (found
        ? found[1]
        : 'Не зрозумів. Запитайте про галерею, тему, розробника, підприємства чи дрони.');
    log.append(bot);

    log.scrollTop = log.scrollHeight;
    $('#msg').value = '';
}

$('#send').onclick = ask;
$('#msg').onkeydown = function (event) {
    if (event.key === 'Enter') {
        ask();
    }
};

$('#kbT').onclick = function () {
    $('#kb').classList.toggle('on');
};

"йцукенгшщзхї,фівапролджє,ячсмитьбю".split(',').forEach(function (row) {
    var container = document.createElement('div');
    row.split('').forEach(function (char) {
        var button = document.createElement('button');
        button.textContent = char;
        button.onclick = function () {
            $('#msg').value += char;
        };
        container.append(button);
    });
    $('#kb').append(container);
});

var space = document.createElement('button');
space.textContent = 'пробіл';
space.onclick = function () {
    $('#msg').value += ' ';
};

var back = document.createElement('button');
back.textContent = '⌫';
back.onclick = function () {
    $('#msg').value = $('#msg').value.slice(0, -1);
};

$('#kb').append(space, back);