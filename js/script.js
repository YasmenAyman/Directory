$(document).ready(function () {

    const isRTL = document.documentElement.getAttribute("dir") === "rtl"; // Check the direction attribute of the HTML
    new WOW().init();
    
$(".hero_slider").owlCarousel({
    items: 1,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    dots: false,
    lazyLoad: false,
    rtl: isRTL,
    nav: false,
    thumbs: false,
    navText: ["<i class='fa fa-chevron-left'></i>", "<i class='fa fa-chevron-right'></i>"],
    smartSpeed: 1000,
    margin: 0,
    responsiveClass: true,
    loop: $(".hero_slider .item").length > 1
});
$(".gallery_slider").owlCarousel({
    items: 1,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    dots: true,
    lazyLoad: false,
    rtl: isRTL,
    nav: false,
    thumbs: false,
    navText: ["<i class='fa fa-chevron-left'></i>", "<i class='fa fa-chevron-right'></i>"],
    smartSpeed: 1000,
    margin: 0,
    responsiveClass: true,
    loop:$(".gallery_slider .item").length > 1
});
$(".related_Ads_slider").owlCarousel({
        autoplay: true,
        autoplayTimeout: 3000,
        autoplayHoverPause: true,
        dots: false,
        lazyLoad: false,
        rtl: isRTL,
        nav: false,
        thumbs: false,
        navText: ["<i class='fa fa-chevron-left'></i>", "<i class='fa fa-chevron-right'></i>"],
        smartSpeed: 1000,
        margin: 15,
        responsiveClass: true,
        responsive: {
            0: {
                items: 2
            },
            460: {
                items: 3
            },
            991: {
                items: 4
            }
        },
        loop:$(".related_Ads_slider .item").length > 1
    });

// blog card video

document.querySelectorAll('.play-button').forEach((button) => {
  button.addEventListener('click', function () {
    const blogCard = this.closest('.blog-video'); // Find the closest video container
    const iframe = blogCard.querySelector('iframe'); // Select the iframe inside
    const overlay = blogCard.querySelector('.video-overlay'); // Select the overlay

    // Set iframe src to include autoplay=1
    const videoSrc = iframe.getAttribute('src'); 
    iframe.setAttribute('src', videoSrc + (videoSrc.includes('?') ? '&autoplay=1' : '?autoplay=1'));

    // Show the iframe and hide the poster
    iframe.classList.add('active');
    overlay.classList.add('hidden');
  });
});

Fancybox.bind("[data-fancybox]", {
  // Your custom options
});


document.querySelectorAll('.faq-question').forEach((question) => {
    question.addEventListener('click', () => {
        // Close all other items
        document.querySelectorAll('.faq-question').forEach((q) => {
            if (q !== question) {
                q.classList.remove('active');
                q.nextElementSibling.style.display = 'none';
            }
        });

        // Toggle the current one
        question.classList.toggle('active');
        const answer = question.nextElementSibling;
        answer.style.display = answer.style.display === 'block' ? 'none' : 'block';
    });
});


    // Initialize Select2 on the multi-select element
    $('.tags-basic-multiple').select2({
        placeholder: "Tags", // Placeholder text
        allowClear: true  // Allows the user to clear the selection
    });
    $('.Attribute-basic-multiple').select2({
        placeholder: "Attributes", // Placeholder text
        allowClear: true  // Allows the user to clear the selection
    });

});

$(document).ready(function(){
$('.productCarousel').owlCarousel({
    loop: $(".productCarousel .item").length > 1,
    items: 1,
    slideSpeed: 2000,
    nav:true,
    dots:false,
    autoplay: true,
    rtl: isRTL,
    thumbs: true,
    thumbImage: true,
    thumbContainerClass: 'owl-thumbs',
    thumbItemClass: 'owl-thumb-item'
   });

});

// $(document).ready(function() {
//     $(".heart_btn").click(function() {
//         let icon = $(this).find("i");
        
//         if (icon.hasClass("bi-heart")) {
//             icon.removeClass("bi-heart").addClass("bi-heart-fill");
//             $(this).addClass("active");
//         } else {
//             icon.removeClass("bi-heart-fill").addClass("bi-heart");
//             $(this).removeClass("active");
//         }
//     });
// });
