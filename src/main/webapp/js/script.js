document.addEventListener('DOMContentLoaded', () => {
  // Attraction category filter
  const filterButtons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.card');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');

      const filter = button.getAttribute('data-filter');

      cards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Random Belfast facts
  const facts = [
    "The name Belfast comes from the Irish 'Béal Feirste', meaning 'mouth of the sandy ford'.",
    'The twin yellow gantry cranes at Harland & Wolff are nicknamed Samson and Goliath.',
    'C.S. Lewis, author of The Chronicles of Narnia, was born in East Belfast in 1898.',
    'The Crown Liquor Saloon on Great Victoria Street is a National Trust-owned Victorian gin palace dating back to 1826.',
    "Belfast's Albert Memorial Clock tilts slightly because it was built on reclaimed marshy land.",
  ];

  const factBtn = document.getElementById('fact-btn');
  const factText = document.getElementById('fact-text');
  let currentIndex = -1;

  factBtn.addEventListener('click', () => {
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * facts.length);
    } while (nextIndex === currentIndex);

    currentIndex = nextIndex;
    factText.textContent = facts[currentIndex];
  });
});
