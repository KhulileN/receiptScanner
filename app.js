const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");
const menuToggle = document.querySelector(".menu-toggle");
const navBar = document.querySelector(".navbar");
const uploadTrigger = document.querySelector(".upload-trigger");
const receiptUpload = document.querySelector("#receiptUpload");
const uploadResult = document.querySelector("#uploadResult");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    panels.forEach((panel) => panel.classList.remove("active"));

    tab.classList.add("active");
    const target = document.querySelector(`#tab-${tab.dataset.tab}`);
    if (target) {
      target.classList.add("active");
    }
  });
});

menuToggle.addEventListener("click", () => {
  navBar.classList.toggle("nav-open");
});

uploadTrigger.addEventListener("click", () => {
  receiptUpload.click();
});

receiptUpload.addEventListener("change", (event) => {
  const [file] = event.target.files;
  if (!file) {
    uploadResult.textContent = "No file uploaded yet.";
    return;
  }

  uploadResult.textContent = `Uploaded: ${file.name} (${Math.round(
    file.size / 1024
  )} KB)`;
});
