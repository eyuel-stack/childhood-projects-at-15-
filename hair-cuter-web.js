$(document).ready(function() {
    $(document).on("scroll",function(){
        if(window.pageYOffset >= 50){
            $(".second_navigation_sample").css({
                'top':'0',
                'left':'0',
                'opacity':'1',
                "transition": ".7s",
            })
        }
        else if(window.pageYOffset <= 50){
            $(".second_navigation_sample").css({
                'top':'50px',
                'left':'0',
                'opacity':'0',
                "transition": ".7s",
            })
        }
    })  

    $("form").on("submit",(e)=>{
        e.preventDefault();
    })
})