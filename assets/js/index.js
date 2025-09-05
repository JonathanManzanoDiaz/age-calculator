const result = document.getElementById("result");
const calculateBtn = document.querySelector(".calculate");
const dateInput = document.getElementById("dateInput");
const age = document.getElementById("age");

calculateBtn.addEventListener("click", () => {
  const inputDate = new Date(dateInput.value);
  const currentDate = new Date();
  const timeDiff = currentDate - inputDate;
  const daysDiff = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
  age.textContent = `${Math.floor(daysDiff / 365)} years ${Math.floor(
    (daysDiff % 365) / 30
  )} months`;
  result.style.display = "block";
  result.style.color = "#333";
});
