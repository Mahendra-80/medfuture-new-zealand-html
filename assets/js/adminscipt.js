(function ($) {
  $("#sidebar_menu").metisMenu();
$("#admin_profile_active").metisMenu();

   $(".bell_notification_clicker").on("click", function () {
$(".Menu_NOtification_Wrap").toggleClass("active");
});
$(".open_miniSide").click(function () {
$(".sidebar").toggleClass("mini_sidebar");
$(".main_content ").toggleClass("full_main_content");
$(".footer_part ").toggleClass("full_footer");
});
$(".sidebar_icon").on("click", function () {
$(".sidebar").toggleClass("active_sidebar");
});
$(".sidebar_close_icon i").on("click", function () {
$(".sidebar").removeClass("active_sidebar");
});
$(document).click(function (event) {
if (!$(event.target).closest(".sidebar_icon, .sidebar").length) {
$("body").find(".sidebar").removeClass("active_sidebar");
}
});
$(document).click(function (event) {
if (
!$(event.target).closest(
  ".bell_notification_clicker ,.Menu_NOtification_Wrap"
).length
) {
$("body").find(".Menu_NOtification_Wrap").removeClass("active");
}
});

$("#sidebar_menu").find("a").removeClass("active");
$("#sidebar_menu").find("li").removeClass("mm-active");
$("#sidebar_menu").find("li ul").removeClass("mm-show");
var current = window.location.pathname;
console.log(current.indexOf())


$("#sidebar_menu >li a").filter(function () {
var link = $(this).attr("href");
console.log(current.indexOf(link))
if (link) {
if (current.indexOf(link) != -1) {
  console.log("hello")
  $(this)
    .parents()
    .parents()
    .children("ul.mm-collapse")
    .addClass("mm-show")
    .closest("li")
    .addClass("mm-active");
  $(this).addClass("active");
  return false;
}
}
});
})(jQuery);




// Date Picker
$( function() {
$( "#datepicker" ).datepicker({
  dateFormat: "dd-mm-yy"
  ,	duration: "fast"
});
$( "#createdate" ).datepicker({
  dateFormat: "dd-mm-yy"
  ,	duration: "fast"
});	$( "#receiveddate" ).datepicker({
  dateFormat: "dd-mm-yy"
  ,	duration: "fast"
});
} );
 // Process Bar 
 function drawProgress(progress, radius, canvasId, counterId) {
  var canvas = document.getElementById(canvasId);
  var context = canvas.getContext("2d");

  // Clear canvas
  context.clearRect(0, 0, canvas.width, canvas.height);

  // Draw background circle
  var centerX = canvas.width / 2;
  var centerY = canvas.height / 2;
  var startAngle = -Math.PI / 2; // Start at the top
  var endAngle = startAngle + (2 * Math.PI);
  context.beginPath();
  context.arc(centerX, centerY, radius, startAngle, endAngle);
  context.lineWidth = 10;
  context.strokeStyle = "#f2f2f2";
  context.stroke();

  // Draw progress arc
  var progressAngle = (2 * Math.PI) * (progress / 100) + startAngle;
  context.beginPath();
  context.arc(centerX, centerY, radius, startAngle, progressAngle);
  context.lineWidth = 10;
  context.strokeStyle = "#4caf50";
  context.stroke();

  // Update progress counter
  var counter = document.getElementById(counterId);
  counter.textContent = progress + "%";
}

// Usage example
var currentProgress1 = 0;
var targetProgress1 = 75;
var currentProgress2 = 0;
var targetProgress2 = 50;
var animationSpeed = 1; // Speed of animation (1 - 100)
var radius1 = 80; // Radius for progress bar 1
var radius2 = 60; // Radius for progress bar 2

function animateProgress() {
  if (currentProgress1 < targetProgress1 || currentProgress2 < targetProgress2) {
    if (currentProgress1 < targetProgress1) {
      currentProgress1 += animationSpeed;
      drawProgress(currentProgress1, radius1, "progressCanvas1", "progressCounter1");
    }
    if (currentProgress2 < targetProgress2) {
      currentProgress2 += animationSpeed;
      drawProgress(currentProgress2, radius2, "progressCanvas2", "progressCounter2");
    }
    requestAnimationFrame(animateProgress);
  }
}

animateProgress();

