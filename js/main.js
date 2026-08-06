function preload(){
	$('.preload').delay(5000).fadeOut(700);
	$('.wrapper-home').delay(4000).fadeIn(600,function(){
		$('.botella').delay(1000).fadeIn(900);
		$('.unleas').delay(1400).fadeIn(1000);
		$('.text-1 ').delay(1800).fadeIn(900);
		AOS.init({disable: 'mobile'});
	})
	

		

}

jQuery(document).ready(function($) {
	
	preload();
	//UIkit.lightboxPanel(element).startAutoplay();



	/*$('.wrapper-home').fadeIn(600,function(){
		$('.botella').fadeIn(900);
		$('.unleas').fadeIn(1000);
		$('.text-1 ').fadeIn(900);
		AOS.init({disable: 'mobile'});
	})*/



	///------menu mobile
	  var menu = new MmenuLight(
	    document.querySelector( '#menu' ),
	    'all'
	  );

	  var navigator = menu.navigation({
	    // selectedClass: 'Selected',
	    // slidingSubmenus: true,
	    // theme: 'dark',
	    // title: 'Menu'
	  });

	  var drawer = menu.offcanvas({
	    // position: 'left'
	  });

	  //  Open the menu.
	  document.querySelector( 'a[href="#menu"]' )
	    .addEventListener( 'click', evnt => {
	      evnt.preventDefault();
	      drawer.open();
	    });




});
