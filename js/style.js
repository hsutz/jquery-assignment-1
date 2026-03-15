/* global $ */

$(document).ready(function () {
  
  // ------------------------
  // EVENTS
  // ------------------------
  $("#btnClick").click(function(){
    alert("Button clicked!");
  });

  $("#btnDblClick").dblclick(function(){
    alert("Double clicked!");
  });

  $("#mouseBox").mouseenter(function(){
    $(this).css("background","lightgreen");
  });

  $("#mouseBox").mouseleave(function(){
    $(this).css("background","");
  });

  $("#mouseBox").hover(
    function(){ $(this).text("Hovering!"); },
    function(){ $(this).text("Hover over me!"); }
  );

  $("#focusInput").focus(function(){
    $(this).css("border","2px solid blue");
  });

  $("#focusInput").blur(function(){
    $(this).css("border","");
  });

  $("#onEventBtn").on("click", function(){
    alert("on() method used!");
  });

  // ------------------------
  // EFFECTS
  // ------------------------
  $("#btnHide").click(function(){ $("#textEffects").hide(); });
  $("#btnShow").click(function(){ $("#textEffects").show(); });
  $("#btnToggle").click(function(){ $("#textEffects").toggle(); });

  $("#btnFadeIn").click(function(){ $("#textEffects").fadeIn(); });
  $("#btnFadeOut").click(function(){ $("#textEffects").fadeOut(); });
  $("#btnFadeToggle").click(function(){ $("#textEffects").fadeToggle(); });
  $("#btnFadeTo").click(function(){ $("#textEffects").fadeTo("slow", 0.3); });

  $("#btnSlideUp").click(function(){ $("#textEffects").slideUp(); });
  $("#btnSlideDown").click(function(){ $("#textEffects").slideDown(); });
  $("#btnSlideToggle").click(function(){ $("#textEffects").slideToggle(); });

  // Image jQuery demo
  $("#imgFadeIn").click(function(){
    $("#demoImg").fadeIn();
  });

  $("#imgFadeOut").click(function(){
    $("#demoImg").fadeOut();
  });

  $("#imgFadeToggle").click(function(){
    $("#demoImg").fadeToggle();
  });

  $("#imgSlideToggle").click(function(){
    $("#demoImg").slideToggle();
  });

  // ------------------------
  // HTML
  // ------------------------
  $("#btnGet").click(function(){
    alert($("#htmlBox").html());
  });

  $("#btnSet").click(function(){
    $("#htmlBox").html("<b>New content set!</b>");
  });

  $("#btnAppend").click(function(){
    $("#htmlBox").append(" <i>(Appended)</i>");
  });

  $("#btnPrepend").click(function(){
    $("#htmlBox").prepend("<i>(Prepended) </i>");
  });

  $("#btnBefore").click(function(){
    $("#htmlBox").before("<p>Before the box</p>");
  });

  $("#btnAfter").click(function(){
    $("#htmlBox").after("<p>After the box</p>");
  });

  $("#btnRemove").click(function(){
    $("#htmlBox").remove();
  });

  $("#btnEmpty").click(function(){
    $("#htmlBox").empty();
  });

  $("#btnAddClass").click(function(){
    $("#htmlBox").addClass("highlight");
  });

  $("#btnRemoveClass").click(function(){
    $("#htmlBox").removeClass("highlight");
  });

  $("#btnToggleClass").click(function(){
    $("#htmlBox").toggleClass("highlight");
  });

  $("#btnCss").click(function(){
    $("#htmlBox").css({
      "color": "red",
      "font-size": "20px"
    });
  });

});
