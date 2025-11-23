let index = 0;

// const changeColors = () => {
//   const colors = ["red", "yellow", "green", "orange", "purple"];

//   // return colors;

//   document.getElementsByTagName("body")[0].style.background = colors[index++];
//   if (index == colors.length) {
//     return (index = 0);
//   }
// };

const elm = document.getElementsByTagName("body")[0];

const buttonClick = () => {
  const colors = ["red", "yellow", "green", "orange", "purple"];

  elm.style.background = colors[index++];

  if (index === colors.length) {
    return (index = 0);
  }
};

const changeColorButton = elm.querySelector(".btn");

changeColorButton.addEventListener("click", buttonClick);
