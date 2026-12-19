const overlay = document.getElementById("overlay");
  const popupFrame = overlay.querySelector("iframe");

  // Open popup on button 2
  document.getElementById("scan-plant").onclick = function () {
    popupFrame.src = "qcpage.html";  // page for button 2
    overlay.style.display = "block";
  };

  document.getElementById("but3").onclick = function () {
    popupFrame.src = "schemerecomendation.html";  // page for button 2
    overlay.style.display = "block";
  };





  // Open popup on button 4
  document.getElementById("but4").onclick = function () {
    popupFrame.src = "record.html";  // page for button 4
    overlay.style.display = "block";
  };

  // Close popup
  function closePopup() {
    overlay.style.display = "none";
    popupFrame.src = ""; // clear iframe (optional)
  }