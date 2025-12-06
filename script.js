document.addEventListener('DOMContentLoaded', () => {
  const stars = document.querySelectorAll('.star-rating span');
  const ratingInput = document.getElementById('rating-value');
  const form = document.getElementById('evaluation-form');
  const formContainer = document.getElementById('evaluation-form-container');
  const thankYouMessage = document.getElementById('thank-you-message');

  let currentRating = 0;

  stars.forEach(star => {
    star.addEventListener('mouseover', () => {
      resetStars();
      const rating = parseInt(star.dataset.value);
      for (let i = 0; i < rating; i++) {
        stars[i].classList.add('selected');
      }
    });

    star.addEventListener('mouseout', resetStars);

    star.addEventListener('click', () => {
      currentRating = parseInt(star.dataset.value);
      ratingInput.value = currentRating;
      // Manter a seleção após o clique
      for (let i = 0; i < currentRating; i++) {
        stars[i].classList.add('selected');
      }
    });
  });

  function resetStars() {
    stars.forEach((star, index) => {
      index < currentRating ? star.classList.add('selected') : star.classList.remove('selected');
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // Impede o envio real do formulário
    formContainer.style.display = 'none';
    thankYouMessage.style.display = 'block';
  });
});