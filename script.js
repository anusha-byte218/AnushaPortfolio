
$(document).ready(function () {

    // 1. Smooth page entrance
    $(".hero-content").hide().fadeIn(1200);
    $(".hero-art").hide().fadeIn(1600);

    // 2. Scroll reveal animation
    function revealElements() {
        $(".reveal").each(function () {
            let elementTop = $(this).offset().top;
            let windowBottom = $(window).scrollTop() + $(window).height() - 60;

            if (windowBottom > elementTop) {
                $(this).addClass("visible");
            }
        });
    }

    revealElements();

    $(window).on("scroll", function () {
        revealElements();
    });

    // 3. Rotating professional interests
    let words = [
        "Software Development",
        "Full Stack Development",
        "Artificial Intelligence",
        "Cloud Computing"
    ];

    let currentWord = 0;

    if ($("#typing").length) {
        setInterval(function () {
            currentWord = (currentWord + 1) % words.length;

            $("#typing").fadeOut(250, function () {
                $(this).text(words[currentWord]).fadeIn(350);
            });

        }, 2500);
    }

    // 4. Navigation hover effect
    $(".navbar nav a").hover(
        function () {
            $(this).css("color", "#10BFA3");
        },
        function () {
            if (!$(this).hasClass("active")) {
                $(this).css("color", "");
            }
        }
    );

    // 5. Card hover effects
    $(".interest-card, .education-info, .bio-detail-card").hover(
        function () {
            $(this).stop().css("border-color", "rgba(16,191,163,0.55)");
        },
        function () {
            $(this).stop().css("border-color", "");
        }
    );

    // 6. Skill tag animation
    $(".skill-tags span, .resume-tags span").hover(
        function () {
            $(this).stop().animate({
                opacity: 0.75
            }, 150);
        },
        function () {
            $(this).stop().animate({
                opacity: 1
            }, 150);
        }
    );

    // 7. Resume print / save as PDF
    $(".print-button").click(function () {
        window.print();
    });

    // 8. Smooth scroll for page links
    $('a[href^="#"]').on("click", function (event) {
        let target = $(this).attr("href");

        if (target.length > 1 && $(target).length) {
            event.preventDefault();

            $("html, body").animate({
                scrollTop: $(target).offset().top - 80
            }, 700);
        }
    });

});
