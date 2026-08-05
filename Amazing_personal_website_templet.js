$(document).ready(function() {
    let prevScrollPos = window.pageYOffset;
    $(document).on("scroll",function(){
        var currentScrollPos = window.pageYOffset;
        if (prevScrollPos > currentScrollPos) {
            $("#navigationDiv").css({
                'transform':'scale(1)',
                "transition": ".5s",
              })
        } else {
            $("#navigationDiv").css({
                'transform':'scale(0)',
                "transition": ".5s",
              })
        }
        prevScrollPos = currentScrollPos;
    })  
  });
  //animatipon text
const textArray = ["web designer", "web developer", "front end developer"];
let currentIndex = 0;
$("#animateTxts").html(textArray[currentIndex]);
setInterval(() => {
  currentIndex++;
  if (currentIndex >= textArray.length) {
    currentIndex = 0;
  }
  $("#animateTxts").html(textArray[currentIndex]);
}, 3000);
//end animation txt
//Dark mode
var checkBoxValue;
if ($('#darkModeCheckBox').is(':checked')) {
  checkBoxValue = $('#darkModeCheckBox').val();
  console.log($('#darkModeCheckBox').val())
}
//end dark mode
$(document).ready(()=>{
$("#allshow").click(function () { 
  $(".imgs-continer div").show(1500);
});
$("#devshow").click(function () { 
  $(".imgs-continer div").not(".dev").hide(1500);
  $(".dev").show()
});
$("#designshow").click(function () { 
  $(".imgs-continer div").not(".design").hide(1500);
  $(".design").show()
});
$("#markshow").click(function () { 
  $(".imgs-continer div").not(".mark").hide(1500);
  $(".mark").show()
});
$("form").on("submit",(e)=>{
  e.preventDefault();
})


$("#toogleToMinScreenIMG").click(function(){
  $(".min-lists").slideToggle(500);
  if ($(this).attr("src") === "https://img.icons8.com/?size=1x&id=8113&format=png") {
    $(this).attr("src", "https://img.icons8.com/?size=1x&id=23543&format=png");
  } else {
    $(this).attr("src", "https://img.icons8.com/?size=1x&id=8113&format=png");
 }
});

})


