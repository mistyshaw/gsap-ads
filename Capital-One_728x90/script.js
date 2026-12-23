var container;
var content;
var bgExit;
var startTime;
var endTime;

//Start the creative
startAd = function (e) {
	//Assign elements
	container = document.getElementById('banner_container_dc');
	content = document.getElementById('content_dc');
	bgExit1 = document.getElementById('backgroundExit1');
	bgExit2 = document.getElementById('backgroundExit2');
	legal = document.getElementById('legal');
	//Add listeners
	addListeners();

	container.style.display = "block";


	//Establish start date to record display running time later
	startTime = new Date();

	//Lets buils this ish
	buildTimeline(this);

};

//Add Event Listeners
addListeners = function (e) {
	bgExit1.addEventListener('touchEnd', bgExitHandler, false);
	bgExit1.addEventListener('click', bgExitHandler, false);
};

addHoverListener = function(e) {

}

//Add exits
bgExitHandler = function (e) {
	window.open(window.clickTag);
};

//Wait for the content to load to call the start of the ad
window.onload = function () {
	startAd();
};	

bgOverHandler = function(e){
	if (e.type == 'mouseover'){
		TweenMax.fromTo("#cta .shine", 1, {x: -200 }, {x: 200, ease: Sine.easeInOut});
	}
}


buildTimeline = function(e){



	// text 1 second top 10px

	//Set transform origin - just keeping this in JS for ease of experimentation
	TweenMax.set("#spotlight", {transformOrigin: "50% -25%"});

	var repeatIndex = 0;
	var tl = new TimelineMax({
		onComplete: function(){
			//Establish timeline will lopp to .6 second mark on complete - loop after banner "fades in" (cover autoAlpha off)
			tl.play(.6)
		}
	});
	
	var text1 = new SplitText("#text-1", {type:"chars,words", position:"relative"});
	var text2 = new SplitText("#text-2", {type:"chars,words", position:"relative"});

	tl.to("#cover", .3, {autoAlpha: 0})
	.staggerFrom(text1.chars, 1, { opacity: 0}, 0.1 , "+=2")
	.from("#credit-container", 2, {width: 0, alpha: 0}, "-=2")
	.from(".credit-card img", 1.5, {alpha: 0} )
	.to(".credit-card ", 1.5, {"border-color": "rgba(255,255,255,0)"}, "-=1")
	.staggerFrom(text2.chars, 1, { opacity: 0}, 0.025 , "-=2")
	.to("#text-1", 1.6, { top: 10 }, "-=3")
	.from("#spotlight", 5, { transform: "rotate(70deg)", top: "-=100", left: "-=200" , ease: Sine.easeOut }, ".1")

	//Last animation of proper timeline - oncOmplete funtion to stop timeline here and apply logic for loops
	.to("#top-offset", 5, { attr: { offset: "58%"}, ease: Sine.easeOut, onComplete: function(){
	
		//Stop animation - check if loops are less than desired then play if under
		tl.stop();
		if(repeatIndex < 2){
			tl.play()	
		}
		repeatIndex++; //increment repeat index to track repeats


		//getting time to know banner running time
		endTime = new Date();
		var timeDiff = endTime - startTime; //in ms
		// strip the ms
		timeDiff /= 1000;
		// get seconds 
		var seconds = timeDiff;
		//Log time - comment out for production
		//console.log(seconds + " seconds");

		//Set over handler - off for this build
		//bgExit1.addEventListener('mouseover', bgOverHandler, false);
		
	} }, "-=5")


   //Fade-Out portion of animatoion timeline to help with looping
	.to("#credit-container", .6, {alpha: 0}, "+=8")
	.to("#text-1", .6, {alpha: 0}, "-=.6")
	.to("#spotlight", .6, {alpha: 0}, "-=.6")
	.to("#text-2", .6, {alpha: 0}, "-=.6")


	//.to("#cta .shine", 1, { left: "150%", ease: Sine.easeInOut }, "-=1.5")
	tl.timeScale(2);
}


