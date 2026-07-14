// copy-to-clipboard
const copyBtn = document.querySelector("#copy-btn");
const codeBlock = document.querySelector("#code-block");
const copyConfirmation = document.querySelector(".copy-confirmation");

copyBtn.addEventListener("click", () => {
  navigator.clipboard
    .writeText(codeBlock.textContent)
    .then(() => {
      copyConfirmation.textContent = "Copied";
      copyConfirmation.style.display = "block";
      setTimeout(() => (copyConfirmation.style.display = "none"), 1000);
    })
    .catch(() => {
      alert("copy failed");
    });
});

// notification
const notificationPermissionBtn = document.querySelector(
  "#notification-permission-btn",
);
notificationPermissionBtn.addEventListener("click", () => {
  Notification.requestPermission().then((permission) => {
    console.log(permission);
  });
});

const form = document.querySelector("#form");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const notification = new Notification("Form submission", {
    body: "Form submitted successfully",
  });
});

// geolocation
const locationBtn = document.querySelector("#location-btn");
const locationInput = document.querySelector("#location");

locationBtn.addEventListener("click", () => {
  async function onSuccess(position) {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;
    console.log(latitude, longitude);
    const responce = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}`,
    );
    if (responce.status == 200) {
      const data = await responce.json();
      console.log(data.city);
      locationInput.value = data.city;
    }
  }
  function onError(error) {
    console.log("Error: ", error);
    alert("Unable to get location. Please enter manually.");
  }
  navigator.geolocation.getCurrentPosition(onSuccess, onError);
});

// share button - Web Share API
const shareBtn = document.querySelector("#share-btn");
const shareData = {
  title: "MDN",
  text: "Web development on MDN",
  url: "https://developer.mozilla.org",
};
shareBtn.addEventListener("click", () => {
  if (navigator.share) {
    navigator
      .share(shareData)
      .then((result) => console.log(result))
      .catch((error) => console.log(error));
  } else {
    // copy URL fallback
    navigator.clipboard
      .writeText(shareData.url)
      .then(() => {
        alert("URL copied to clipboard.");
      })
      .catch(() => alert("error"));
  }
});
