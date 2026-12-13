$(function () {
  $(".regular_3").slick({
    dots: true,
    infinite: true,
    arrows: true,
    appendArrows: $('.arrow_box'),
    prevArrow: '<img src="assets/img/arrow1.png" class="slide-arrow prev-arrow">',
    nextArrow: '<img src="assets/img/arrow2.png" class="slide-arrow next-arrow">',
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode: false,
    レスポンシブ: [
      {
        ブレークポイント: 767,
        設定: {
          slidesToShow: 1,
          slidesToScroll: 1,
          
        }
      }
    ]
  });
});