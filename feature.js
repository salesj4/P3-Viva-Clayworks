const swiper = new Swiper('.swiper-main', {
  slidesPerView: 'auto',
  centeredSlides: true,
  initialSlide: window.innerWidth <= 478 ? 0 : 2,
  spaceBetween: 30,

  pagination: {
    el: '.swiper-pagination',
    type: 'fraction',
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  virtual: {
    slides: [
      '<img src="images/market-1.webp" alt="green ceramic cup with grooves">',
      '<img src="images/market-2.webp" alt="blue ceramic sculptured vase with a white top half">',
      '<img src="images/market-3.webp" alt="green ceramic vase with grooves">',
      '<img src="images/market-4.webp" alt="light blue ceramic bowl with a white top half">',
      '<img src="images/market-5.webp" alt="brown ceramic bowl shape vase">',
      '<img src="images/market-6.webp" alt="black ceramic plate with blue specs">',
    ],
  },
});

const gallerySwiper = new Swiper('.swiper-gallery', {

    slidesPerView: 'auto',
    centeredSlides: true,
    initialSlide: window.innerWidth <= 478 ? 0 : 1,
    spaceBetween: 20,

    pagination: {
        el: '.swiper-gallery .swiper-pagination',
        type: 'fraction',
    },

    navigation: {
        nextEl: '.swiper-gallery .swiper-button-next',
        prevEl: '.swiper-gallery .swiper-button-prev',
    },

    virtual: {
        slides: [
            '<img src="images/events-1.webp" alt="an event poster titled lets tell a story with katy dryber for 260 dollars">',
            '<img src="images/events-2.webp" alt="an event poster titled little blue fibre and viva clayworks for october 25th and 65 dollars">',
            '<img src="images/events-3.webp" alt="an event poster titled the annual viva clayworks winter pottery market dated at november 7 to 8, 11am to 4pm">',
        ]
    }

});