

let date = document.querySelector(`.date`);
let image = document.querySelector(`.photo-add, .photo-remove`);
let white = document.querySelector(`.white-box,.white-box-remove`);

function img() {

    if (date.value === '2006-12-26') {
        image.classList.toggle('photo-add');
        image.classList.toggle('photo-remove');

        white.classList.toggle('white-box');
        white.classList.toggle('white-box-remove');
        date.value = ``;
    }

    else if (date.value === '2007-12-26') {
        image.classList.toggle('photo-add');
        image.classList.toggle('photo-remove');

        white.classList.toggle('white-box');
        white.classList.toggle('white-box-remove');
        date.value = ``;
    }
    else {
        image.classList.add(`photo-add`);
        image.classList.remove(`photo-remove`);
        white.classList.remove(`white-box`);
        white.classList.add(`white-box-remove`);
        date.value = ``;
    }
}
date.value = ``;

function enter(event) {
    if (event.key === `Enter`) {
        img();
    }
}

