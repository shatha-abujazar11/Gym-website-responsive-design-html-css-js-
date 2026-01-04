document.addEventListener("DOMContentLoaded", function () {

  const heroForm = document.querySelector(".hero-form");

  if (heroForm) {
    heroForm.addEventListener("submit", function (e) {
      e.preventDefault(); 
      alert("Thank you for joining Prowess Lift! 🎉");

      heroForm.reset();
    });
  }

  let text = document.getElementById('span');
  let bt = document.getElementById('btn');

bt.onclick = function(){
    if ( text.style.display == 'inline')
     {
        text.style.display='none';
        bt.innerHTML = 'Read More';
     } else {
         text.style.display = 'inline';
         bt.innerHTML="Read Less";
     }
 }


  const counters = document.querySelectorAll(".counters span");

  function animateCounters() {
    counters.forEach(counter => {
      const targetText = counter.textContent.trim();
      const targetNumber = parseInt(targetText); 

      if (isNaN(targetNumber)) return;

      let current = 0;
      const increment = Math.ceil(targetNumber / 80); 

      const updateCounter = () => {
        current += increment;
        if (current >= targetNumber) {
          counter.textContent = targetText; 
        } else {
          counter.textContent = current + "+"; 
          requestAnimationFrame(updateCounter);
        }
      };

      updateCounter();
    });
  }

  const countersSection = document.querySelector(".counters");

  if (countersSection) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          observer.unobserve(countersSection); 
        }
      });
    }, { threshold: 0.4 });

    observer.observe(countersSection);
  }

 

});