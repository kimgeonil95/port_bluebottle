$(document).ready(function () {
    gsap.registerPlugin(ScrollTrigger);

    window.addEventListener('load', () => {
        document.documentElement.classList.add('intro-lock');
        document.body.classList.add('intro-lock');

        setTimeout(() => {
            document.documentElement.classList.remove('intro-lock');
            document.body.classList.remove('intro-lock');
        }, 2700);
    });

    // main_visual hover 효과
    $(".main_text1").mouseenter(function () {
        $(".main_video1").css("opacity", "100%");
    }).mouseleave(function () {
        $(".main_video1").css("opacity", "0%");
    });

    $(".main_text2").mouseenter(function () {
        $(".main_video2").css("opacity", "100%");
    }).mouseleave(function () {
        $(".main_video2").css("opacity", "0%");
    });

    $(".main_text3").mouseenter(function () {
        $(".main_video3").css("opacity", "100%");
    }).mouseleave(function () {
        $(".main_video3").css("opacity", "0%");
    });

    // sec01 gsap 슬라이드 효과
    gsap.utils.toArray("#sec01 p").forEach((panel) => {
        ScrollTrigger.create({
            trigger: panel,
            start: "top top",
            pin: true,
            pinSpacing: false
        });
    });


    // sec03 애니메이션 효과 (스크롤 시 요소 변경)
    let locations = $(".sec03_tit ul li");
    let images = $(".sec03_content p");
    let addresses = $(".sec03_addr li");

    let sec03 = $("#sec03");
    let totalSteps = locations.length; // 총 5개 (0~4 index)

    let currentIndex = 0;
    let tl = gsap.timeline({
        scrollTrigger: {
            trigger: sec03,
            start: "top 18%",
            end: `+=${window.innerHeight * totalSteps}`,
            pin: true,
            scrub: 1,
        }
    });

    for (let i = 0; i < totalSteps; i++) {
        tl.to({}, {
            duration: 1,
            onStart: () => {
                setActive(i);
            },
            onReverseComplete: () => {
                setActive(i - 1 >= 0 ? i - 1 : 0);
            }
        });
    }
    
    // 공통 함수로 묶어두기
    function setActive(index) {
        locations.removeClass("active").eq(index).addClass("active");
        images.removeClass("active").eq(index).addClass("active");
        addresses.removeClass("active").eq(index).addClass("active");
    }



    



    // PC 반응형
    if (matchMedia("screen and (min-width: 1025px)").matches) {

       // sec01 텍스트 효과
    $(window).scroll(function () {
        const nTop = $(this).scrollTop();
        if (nTop <= 1000) {
            $(".sec01_text div").css({ visibility: "hidden", width: "0%" });
        }
        if (nTop >= 1000) {
            $(".sec01_text div").css({ visibility: "visible", width: "100%" });
        }
        if (nTop >= 5000) {
            $(".sec01_text div").css({ visibility: "hidden", width: "0%" });
        }
        if (nTop >= 7000) {
            $(".sec01_text div").css("display","none");
        } else {
            $(".sec01_text div").css("display","block");
        }
    });

     }


     // tablet 반응형
     if (matchMedia("screen and (max-width: 1024px) and (min-width: 768px)").matches) {
        
               // sec01 텍스트 효과
    $(window).scroll(function () {
        const nTop = $(this).scrollTop();
        if (nTop <= 1000) {
            $(".sec01_text div").css({ visibility: "hidden", width: "0%" });
        }
        if (nTop >= 1000) {
            $(".sec01_text div").css({ visibility: "visible", width: "100%" });
        }
        if (nTop >= 6500) {
            $(".sec01_text div").css({ visibility: "hidden", width: "0%" });
        }
        if (nTop >= 9500) {
            $(".sec01_text div").css("display","none");
        } else {
            $(".sec01_text div").css("display","block");
        }
    });

      }


          // mobile 반응형
    if (matchMedia("screen and (max-width: 767px)").matches) {

        // sec01 텍스트 효과
     $(window).scroll(function () {
         const nTop = $(this).scrollTop();
         if (nTop <= 1000) {
             $(".sec01_text div").css({ visibility: "hidden", width: "0%" });
         }
         if (nTop >= 1000) {
             $(".sec01_text div").css({ visibility: "visible", width: "100%" });
         }
         if (nTop >= 5000) {
             $(".sec01_text div").css({ visibility: "hidden", width: "0%" });
         }
         if (nTop >= 7000) {
             $(".sec01_text div").css("display","none");
         } else {
             $(".sec01_text div").css("display","block");
         }
     });
 
      }







    
    // AOS 초기화
    AOS.init();
});