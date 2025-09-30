(function(){
  const spider = document.getElementById('followSpider');
  if(!spider) return;

  let mouseX = null, mouseY = null;
  let spiderX = null, spiderY = null;
  const ease = 0.18;
  let initialized = false;

  spider.ondragstart = () => false;

  window.addEventListener('pointermove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if(!initialized){
      spiderX = mouseX;
      spiderY = mouseY;
      const w = spider.offsetWidth || 88;
      const h = spider.offsetHeight || 88;
      spider.style.transform = `translate(${spiderX - w/2}px, ${spiderY - h/2}px) rotate(0deg)`;
      initialized = true;
    }
  }, {passive:true});

  function tick(){
    if(mouseX === null || mouseY === null) {
      requestAnimationFrame(tick);
      return;
    }

    if(spiderX === null || spiderY === null){
      spiderX = mouseX;
      spiderY = mouseY;
    }

    spiderX += (mouseX - spiderX) * ease;
    spiderY += (mouseY - spiderY) * ease;

    const dx = mouseX - spiderX;
    const dy = mouseY - spiderY;
    const rad = Math.atan2(dy, dx);
    const deg = rad * 180 / Math.PI;
    const rotation = deg + 90;
    const w = spider.offsetWidth || 88;
    const h = spider.offsetHeight || 88;

    spider.style.transform = `translate(${spiderX - w/2}px, ${spiderY - h/2}px) rotate(${rotation}deg)`;

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
})();