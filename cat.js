  function switchOff() {
      document.getElementById("bulbImage").src =
        "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-off-img.png";
      document.getElementById("catImage").src =
        "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/cat-eyes-img.png";
      document.getElementById("switchStatus").textContent = "Switched Off";
    }

    function switchOn() {
      document.getElementById("bulbImage").src =
        "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-on-img.png";
      document.getElementById("catImage").src =
        "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/cat-img.png";
      document.getElementById("switchStatus").textContent = "Switched On";
    }