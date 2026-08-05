$(document).ready(function () {
  $("#searchTable").on("keyup", function () {
    const value = $(this).val().toLowerCase();
    $("table td").each(function () {
      const rowText = $(this).text().toLowerCase();
      $(this).toggleClass("query", rowText.indexOf(value) >= 0);
      $(this).toggleClass("not-query", rowText.indexOf(value) === -1);
    });
  });
  $(".app_at_review").slideUp()
  $(".app_at_review").eq(0).slideDown();
  $("#btn1").click(() => {
    $(this).css("background-color", "rgb(211, 137, 0)");
    $(".app_at_review").slideUp()
    $(".app_at_review").eq(0).slideDown();
  })
  $("#btn2").click(() => {
    $(this).css("background-color", "rgb(211, 137, 0)");
    $(".app_at_review").slideUp()
    $(".app_at_review").eq(1).slideDown();
  })
  $("#btn3").click(() => {
    $(this).css("background-color", "rgb(211, 137, 0)");

    $(".app_at_review").slideUp()
    $(".app_at_review").eq(2).slideDown();
  })
  $("#btn4").click(() => {
    $(this).css("background-color", "rgb(211, 137, 0)");

    $(".app_at_review").slideUp()
    $(".app_at_review").eq(3).slideDown();
  })
  $("#btn5").click(() => {
    $(this).css("background-color", "rgb(211, 137, 0)");

    $(".app_at_review").slideUp()
    $(".app_at_review").eq(4).slideDown();
  })
  $("form").on("submit", (e) => {
    e.preventDefault()
  })
  //toggle btn for min screeen
  $("#toogleToMinScreenIMG").click(function () {
    $(".min-lists").slideToggle(500);
    if ($(this).attr("src") === "https://img.icons8.com/?size=1x&id=8113&format=png") {
      $(this).attr("src", "https://img.icons8.com/?size=1x&id=23543&format=png");
    } else {
      $(this).attr("src", "https://img.icons8.com/?size=1x&id=8113&format=png");
    }
  });

  $(".serv_imgs").on("click", function (e) {
    $(".at_click_diplay_ani").css("transform", "scale(1)")
    $(".at_click_diplay_img").attr("src", e.target.src)
  })
  $(".content_at_click_ani h1").click(() => {
    $(".at_click_diplay_ani").css("transform", "scale(0)")
  })
});