let input = document.getElementById("input");
let addButton = document.getElementById("buttonClick");

function getChild(parent, name) {
  return parent.querySelector(`[data-name="${name}"]`);
}

function getTodayTimestamp(raw) {
  if (!raw) {
    let now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let ampm = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;
    hours = hours === 0 ? 12 : hours;

    return `Today at ${hours}:${minutes} ${ampm}`;
  } else {
    return `${hours}:${minutes} ${ampm}`;
  }
}

let instanceNew = function (text, timestamp) {
  let template = document.getElementById("template").cloneNode(true);
  template.removeAttribute("id");

  let textFrame = getChild(template, "Frame");
  let buttonsFrame = getChild(template, "ButtonFrame");
  let selectorButton = getChild(buttonsFrame, "SelectButton");
  let deleteButton = getChild(buttonsFrame, "DeleteButton");
  let timestampLabel = getChild(textFrame, "TimestampLabel");
  let textTitle = getChild(textFrame, "TextLabel");
  textTitle.textContent = text || input.value;
  timestampLabel.textContent = timestamp || getTodayTimestamp(false);
  localStorage.setItem(input.value, timestampLabel.textContent);
  input.value = "";

  selectorButton.addEventListener("click", () => {});

  template.style.display = "flex";
  return template;
};

window.onload = () => {
  for (let i = 0; i < localStorage.length; i++) {
    let key = localStorage.key(i);

    if (
      key === "TRACE" ||
      key == "" ||
      key == "lightMode" ||
      key == "todoItem" ||
      key == "loglevel"
    ) {
      return;
    }
    let value = localStorage.getItem(key);
    let newitem = instanceNew(value, value);
    document.getElementById("scrollingFrame").appendChild(newitem);
  }
};

addButton.addEventListener("click", () => {
  let newitem = instanceNew();
  document.getElementById("scrollingFrame").appendChild(newitem);
});

let dayCurrent = document.getElementById("Day");
let timeCurrent = document.getElementById("TimeNow");

setInterval(() => {
  let now = new Date();
  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  let dayName = days[now.getDay()];
  dayCurrent.textContent = dayName;
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  hours = hours === 0 ? 12 : hours;
  let minutesStr = minutes < 10 ? "0" + minutes : minutes;
  timeCurrent.textContent = `${hours}:${minutesStr} ${ampm}`;
}, 1000);
