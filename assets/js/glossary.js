document.addEventListener('DOMContentLoaded', function () {
  var termHeadings = document.querySelectorAll('.term h3');

  termHeadings.forEach(function (heading) {
    heading.addEventListener('click', function () {
      this.classList.toggle('active');
      this.nextElementSibling.classList.toggle('show');
    });
  });
});