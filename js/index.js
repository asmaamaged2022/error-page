let errorType = document.querySelectorAll(".errorType"),
  errorMassage = document.querySelector(".errorMassage");

setErrorPage();
function setErrorPage(type = 404, msg = "Page Not Found") {
  errorType.forEach((item) => {
    item.innerHTML = type;
  });
  errorMassage.innerHTML = msg;
}
