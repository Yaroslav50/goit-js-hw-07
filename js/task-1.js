'use strtict';
// const categories = document.querySelector('ul#categories');
// console.log(categories);
const liItems = document.querySelectorAll('li.item');
console.log(`Number of categories: ${liItems.length}`);
liItems.forEach(item => {
  const categoryName = item.querySelector('h2').textContent;
  const elQuantity = item.querySelectorAll('li').length;
  console.log(`Category: ${categoryName}`);
  console.log(`Elements: ${elQuantity}`);
});
