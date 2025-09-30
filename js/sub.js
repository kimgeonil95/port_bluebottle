$(document).ready(function(){


  // 검색창
  $('.search').click(function(){
    $('.search_box').show();
  });
  $('.search_box p img').click(function(){
    $('.search_box').hide();
  });




    //모바일 gnb 메뉴
    $('.m_menu').click(function(){
      $('.m_gnb').slideToggle();
  });

  // 메뉴버튼 모양 변경
  $('.m_menu').click(function(){
      if ($(this).hasClass('m_menu1')) {

          $('.m_menu p:first-child').css({'transform': 'rotate(45deg)', 'top' : '-5px'});
          $('.m_menu p:last-child').css({'transform': 'rotate(-45deg)', 'top' : '-5px'});
          $(this).removeClass('m_menu1').addClass('m_menu2');
      } else if ($(this).hasClass('m_menu2')) {

          $('.m_menu p:first-child').css({'transform': 'rotate(0deg)', 'top' : '-10px'});
          $('.m_menu p:last-child').css({'transform': 'rotate(0deg)', 'top' : '0px'});
          $(this).removeClass('m_menu2').addClass('m_menu1');
      }
  });



  //모바일 gnb 드롭다운
  $('.m_coffee').click(function(){
      $('.sub_coffee').slideToggle();
  });
  $('.m_drink').click(function(){
      $('.sub_drink').slideToggle();
  });



});



// pc반응형
if (matchMedia("screen and (min-width: 1025px)").matches) {


  // sub1 제목 고정
document.addEventListener("DOMContentLoaded", function () {
  const brandText = document.querySelector(".brand p");
  const brandSection = document.querySelector(".sub1_bottom");
  const footer = document.querySelector("footer");

  let brandStart = brandSection.offsetTop; // .sub1_bottom 시작 위치
  let stopPosition = footer.offsetTop - brandText.offsetHeight - 50; // footer 닿기 전 멈춤 위치

  window.addEventListener("scroll", function () {
      let scrollY = window.scrollY;

      if (scrollY >= brandStart - 100 && scrollY < stopPosition) {
          brandText.style.position = "fixed";
          brandText.style.top = "300px";
          brandText.style.left = "260px";
      } else if (scrollY >= stopPosition) {
          brandText.style.position = "absolute";
          brandText.style.top = `${stopPosition - brandStart}px`; // footer에 닿으면 멈춤
          brandText.style.left = "0";
      } else {
          brandText.style.position = "static"; // 원래 자리로 복귀
      }
  });
});



// sub1 영상 사이즈 조절
document.addEventListener("DOMContentLoaded", function () {
  const videoContainer = document.querySelector(".sub1_video");

  window.addEventListener("scroll", function () {
    let scrollY = window.scrollY;
    let triggerPoint = 200; // 200px 이상 스크롤 시 축소 시작

    if (scrollY > triggerPoint) {
      videoContainer.classList.add("shrink");
    } else {
      videoContainer.classList.remove("shrink");
    }
  });
});



}








