const books = [
  {
    id: 1,
    title: 'JavaScript для початківців',
    author: 'Іван Петренко',
    year: 2021,
    description:
      'Книга знайомить з основами JavaScript та пояснює ключові поняття простою мовою.',
  },

  {
    id: 2,
    title: 'Сучасний JavaScript',
    author: 'Олена Коваль',
    year: 2020,
    description:
      'Посібник з сучасних можливостей JavaScript та прикладів їх використання.',
  },

  {
    id: 3,
    title: 'Веб-розробка з нуля',
    author: 'Андрій Мельник',
    year: 2019,
    description:
      'Книга про створення веб-застосунків з використанням HTML, CSS та JavaScript.',
  },
];

const root = document.getElementById('root');
const title = document.createElement('h1');
title.textContent = 'Список книг';

const mainDiv = document.createElement('div');

mainDiv.classList.add('container');

mainDiv.insertAdjacentHTML('afterbegin', "<div class='second-div'></div>");
mainDiv.insertAdjacentHTML('afterbegin', "<div class='first-div'></div>");
root.prepend(title);
root.append(mainDiv);

const firstDiv = document.querySelector('.first-div');

const list = document.createElement('ul');

firstDiv.prepend(list);

const markup = books
  .map(
    ({ id, title }) =>
      `<li id=${id}><h2>${title}</h2><button>View Details</button></li>`
  )
  .join('');

list.insertAdjacentHTML('afterbegin', markup);
