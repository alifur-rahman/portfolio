    //load function page load 
function preLoader(load=true){
    if(load){
        $('.preloader').css({
            'display' : 'flex'
        })
    }
    else{
        $('.preloader').css({
            'display' : 'none'
        })
    }
}

$(document).ready(function () {
    // $('.nav-icon').click(function(){
    // 	$('.header_menu_area ul').slideToggle(1000);
    // 	return false;
    // });

    preLoader();

    $('.show-nav').click(function () {
        $('.responsive-menu').animate({
            'left': '0%',
        }, 500);
        $(this).css({
            'display': 'none',
        });
        $('.close-nav').css({
            'display': 'block',
        });
        return false;

    });


    $('.close-nav').click(function () {
        $('.responsive-menu').animate({
            'left': '-100%',
        }, 500);
        $(this).css({
            'display': 'none',
        });
        $('.show-nav').css({
            'display': 'block',
        });

        return false;

    });

    //color changer JS modification          
    $('.single_portfolio').click(function () {
        $('.color-changer-area').animate({
            'top': '30%'
        }, 1000);
    });
    $('.slideshow nav .icon.nav-close').click(function(){
        $('.color-changer-area').animate({
            'top': '50%'
        }, 1000);
    });



    var al_selector = document.querySelectorAll("a[load]");

    for (let index = 0; index < al_selector.length; index++) {
      al_selector[index].addEventListener("click", function () {
        preLoader();
    
        var url = this.getAttribute("load");
    
        // Detect if running from file:// (not a web server)
        if (window.location.protocol === "file:") {
          // fallback: redirect instead of AJAX load
          window.location.href = url;
          return false;
        }
    
        // Otherwise, run AJAX-based loading
        $("body").load(url, function (response, status) {
          setTimeout(() => {
            preLoader(false);
          }, 3000);
    
          if (status === "error") {
            console.error("Failed to load:", url);
          }
        });
    
        return false;
      });
    }
    
   
   
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    
    

});


$(document).ready(function() {
    // Add timestamp to prevent caching
    var timestamp = new Date().getTime();
    var githubImageUrl = "https://github-readme-streak-stats.herokuapp.com?user=alifur-rahman&theme=dark&hide_border=true&border_radius=5&card_height=150&t=" + timestamp;
    
    var img = new Image();
    
    $(img).on('load', function() {
        $('#githubStreakImage').attr('src', githubImageUrl);
        $('#loadingMsg').fadeOut(300, function() {
            $('#githubArea').fadeIn(400);
        });
    }).on('error', function() {
        $('#loadingMsg').fadeOut(300, function() {
            $('#experienceArea').fadeIn(400);
        });
    });
    
    img.src = githubImageUrl;
    
    // Fallback after 4 seconds
    setTimeout(function() {
        if ($('#loadingMsg').is(':visible')) {
            $('#loadingMsg').fadeOut(300, function() {
                $('#experienceArea').fadeIn(400);
            });
        }
    }, 4000);
});





$(window).on('load', function() {
    setTimeout(() => {
        preLoader(false);
    }, 3000);
   
});