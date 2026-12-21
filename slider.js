(() => {
  const slides = [
    {
      title: 'Rostov-on-Don, Admiral',
      city: 'Rostov-on-Don\nLCD admiral',
      area: '81 m²', time: '3.5 months', cost: 'Upon request',
      photo: 'assets/number_one.png'
    },
    {
      title: 'Sochi Thieves',
      city: 'Sochi\nThieves',
      area: '105 m²', time: '4 months', cost: 'Upon request',
      photo: 'assets/number_two.png'
    },
    {
      title: 'Rostov-on-Don Patriotic',
      city: 'Rostov-on-Don\nPatriotic',
      area: '93 m²', time: '3 months', cost: 'Upon request',
      photo: 'assets/number_three.png'
    }
  ];

  const root = document.querySelector('.projects');
  const photo = root.querySelector('.projects__photo');
  const fields = root.querySelectorAll('[data-field]');
  const [previous, next] = root.querySelectorAll('.projects__arrow');
  let current = 0;

  const selectors = slides.map((slide, index) => {
    const link = document.createElement('a');
    link.href = '#' + photo.id;
    link.textContent = slide.title;
    root.querySelector('.projects__links').append(link);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', 'Show ' + slide.title);
    root.querySelector('.projects__dots').append(dot);

    link.addEventListener('click', event => {
      event.preventDefault();
      showSlide(index);
    });
    dot.addEventListener('click', () => showSlide(index));
    return [link, dot];
  });

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    const slide = slides[current];
    photo.src = slide.photo;
    photo.alt = 'Apartment interior — ' + slide.title;
    fields.forEach(field => {
      field.textContent = slide[field.dataset.field];
    });
    selectors.forEach((pair, i) => {
      pair.forEach(control => {
        control.classList.toggle('is-active', i === current);
        control.setAttribute('aria-current', String(i === current));
      });
    });
  }

  previous.addEventListener('click', () => showSlide(current - 1));
  next.addEventListener('click', () => showSlide(current + 1));
  showSlide(0);
})();
