let errorType = document.querySelector(".errorType"),
  errorMassage = document.querySelector(".errorMassage"),
  errorDescription = document.querySelector(".description"),
  title = document.querySelector("title");

setErrorPage(501);
function setErrorPage(
  type = 404,
  msg = "Page Not Found",
  desc = "Looks like the page you're looking for doesn't exist or may have been moved. Let's get you back to where you belong.",
) {
  errorType.innerHTML = type;
  errorMassage.innerHTML = msg;
  errorDescription.innerHTML = desc;
  title.innerHTML = `SemiCode | ${type}`;
}
