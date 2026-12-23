// JavaScript Document
//HTML5 Ad Template JS from DoubleClick by Google

var container;
var content;
var bgExit;


enablerInitHandler = function (e) {
  if (Enabler.isVisible()) {
    startAd();
  } else {
    Enabler.addEventListener(studio.events.StudioEvent.VISIBLE, startAd);
  }
};

// Start the creative
startAd = function (e) {
  // Assign All the elements to the element on the page
  container = document.getElementById("container_dc");
  content = document.getElementById("content_dc");
  bgExit = document.getElementById("background_exit_dc");
  rollOverDetailsButton = document.getElementById("rolloverContainer");
  // Add listeners
  addListeners();
  container.style.display = "block";
  startAnimation();
};

startAnimation = function () {
  gsap.timeline();
  gsap.from("#content_dc", {opacity:0.5, ease:Power2.easeOut, autoAlpha:0});


  gsap.from(["#orangeOverlay1", "#orangeOverlay2", "#copy1"], 0.5, {
    ease: "power2.out",
    y:-160,
    delay:1
  })

  gsap.to("#copy1", 0.5, {
    ease:"power2.easeOut",
    autoAlpha:0,
    delay:3.5
  })

  gsap.to(["#orangeOverlay1", "#orangeOverlay2"], 0.5, {
    height:"258",
    delay:4
  })

  gsap.from("#copy2a", 0.5, {
    ease:"power2.easeOut",
    autoAlpha:0,
    delay:4
  })

  gsap.from("#copy2b", 0.5, {
    ease:"back.out.(1)",
    autoAlpha:0,
    x:-10,
    delay:4.5
  })

  gsap.from("#copy2c", 0.5, {
    ease:"back.out.(1)",
    autoAlpha:0,
    x:-10,
    delay:5.5
  })

  gsap.from("#copy2d", 0.5, {
    ease:"back.out(1)",
    autoAlpha:0,
    x:-10,
    delay:6.5
  })

  gsap.to("#ctaFooterContainer", 0.5, {
    ease:"power2.easeOut",
    autoAlpha:0,
    x:10,
    delay:8.5
  })

  gsap.to("#footerCopy", 0.5, {
    ease:"power2.easeOut",
    bottom:35,
    delay:8.5
  })

  gsap.to("#pncLogo", 0.5, {
    ease:"power2.easeOut",
    bottom:78,
    delay:8.5
  })

  gsap.to(["#copy2a", "#copy2b", "#copy2c", "#copy2d"], 0.5, {
    ease:"power2.easeOut",
    autoAlpha:0,
    x:10,
    delay:8.5
  })

  gsap.to(["#orangeOverlay1", "#orangeOverlay2"], 0.5, {
    ease:"power2.easeOut",
    top:0,
    left:0,
    width:160,
    height:490,
    delay:8.5
  })

 gsap.from("#copy3", 1, {
    ease:"back.easeOut(1)",
    autoAlpha:0,
    left:-300,
    delay:8.5
 }) 

  gsap.from("#ctaFinalFrame", 0.5, {
    ease:"power2.easeOut",
    autoAlpha:0,
    left:-30,
    delay:8.5
  })

  gsap.to("#rolloverContainer", 0.5, {
    ease:"power2.easeOut",
    bottom:-90,
    delay:9
  })
};

//Add Event Listeners
addListeners = function (e) {
  bgExit.addEventListener("touchEnd", bgExitHandler, false);
  bgExit.addEventListener("click", bgExitHandler, false);
  rollOverDetailsButton.addEventListener("mouseover", rolloverOpen, false);
  rollOverDetailsButton.addEventListener("touchEnd", rolloverOpen, false);
  rollOverDetailsButton.addEventListener("mouseout", rolloverClose, false);
};
//Add Details Rollover
rolloverOpen = function (e) {
  gsap.to("#rolloverContainer", 0.5, {
    ease:"power2.easeOut",
    bottom:0
  })
};
rolloverClose = function (e) {
  gsap.to("#rolloverContainer", 0.5, {
    ease:"power2.easeOut",
    bottom:-90
  })
};

//Add exits
bgExitHandler = function (e) {
  Enabler.exit("HTML5_Background_Clickthrough");
};

//Wait for the content to load to call the start of the ad
window.onload = function () {
  if (Enabler.isInitialized()) {
    enablerInitHandler();
  } else {
    Enabler.addEventListener(
      studio.events.StudioEvent.INIT,
      enablerInitHandler,
    );
  }
};

// GSDevTools.create();

