// PAGE SWITCH

function nextPage(pageNumber){

  const pages =
    document.querySelectorAll('.page');

  pages.forEach(page => {
    page.classList.remove('active');
  });

  document
    .getElementById(`page${pageNumber}`)
    .classList.add('active');

  if(pageNumber === 2){
    activateRevealAnimation();
  }
}

// MATRIX EFFECT

const canvas =
  document.getElementById('matrix');

const ctx =
  canvas.getContext('2d');

canvas.width =
  window.innerWidth;

canvas.height =
  window.innerHeight;

const letters =
  '01アイウエオカキクケコサシスセソ';

const fontSize = 16;

const columns =
  Math.floor(canvas.width / fontSize);

const drops = [];

for(let i = 0; i < columns; i++){
  drops[i] = 1;
}

function drawMatrix(){

  ctx.fillStyle =
    'rgba(0,0,0,0.05)';

  ctx.fillRect(
    0,
    0,
    canvas.width,
    canvas.height
  );

  ctx.fillStyle = '#d291ff';

  ctx.font =
    `${fontSize}px monospace`;

  for(let i = 0; i < drops.length; i++){

    const text =
      letters[
        Math.floor(
          Math.random() * letters.length
        )
      ];

    ctx.fillText(
      text,
      i * fontSize,
      drops[i] * fontSize
    );

    if(
      drops[i] * fontSize > canvas.height
      &&
      Math.random() > 0.975
    ){
      drops[i] = 0;
    }

    drops[i]++;
  }
}

setInterval(drawMatrix, 33);

// PAGE 3

function openGift(){

  document
    .getElementById('wishTitle')
    .classList.remove('hidden');

  document
    .getElementById('finalScene')
    .classList.remove('hidden');

  document
    .getElementById('giftBox')
    .innerHTML = '💜';
}

// TEXT REVEAL

function activateRevealAnimation(){

  const reveals =
    document.querySelectorAll('.reveal-text');

  const observer =
    new IntersectionObserver((entries) => {

      entries.forEach(entry => {

        if(entry.isIntersecting){
          entry.target.classList.add('active');
        }

      });

    },{
      threshold:0.2
    });

  reveals.forEach(item => {
    observer.observe(item);
  });
}