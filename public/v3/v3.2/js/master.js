function mode_change(){
  if(document.documentElement.getAttribute('data-theme')=='light'){
    document.documentElement.setAttribute('data-theme','dark');
  }else{
    document.documentElement.setAttribute('data-theme','light');
  }
}

$(function () {
      $(".window").on('click', function () {
        console.log('hi');
        $window = $(this);
        $window.css('transition','0ms');
        $window.css('background-color','rgba(60, 60, 61, 0.4)');
        $window.css('box-shadow','none');
        setTimeout(function(){
          $window.css('transition','600ms');
          $window.css('background-color','var(--window-color)');
          $window.css('box-shadow','var(--window-shadow)');
         },1000);
      });
});

$(document).ready(function(){
  console.log($('.building').height());
  console.log($('.row').height());
  for(i=0;i<10;i++){
    $('.building .row').append("<div class=\"col\"><div class=\"window\"></div></div>");
  }
});
