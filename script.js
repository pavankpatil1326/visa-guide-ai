const canvas = document.getElementById("scroll-canvas");
const context = canvas.getContext("2d");

const frameCount = 374;
const currentFrame = index => (
  `frames/frame_${index.toString().padStart(6, '0')}.jpg`
);

const images = [];

// Create a placeholder image to get dimensions and draw first frame
const firstImg = new Image();
firstImg.src = currentFrame(1);
firstImg.onload = function() {
  canvas.width = firstImg.width;
  canvas.height = firstImg.height;
  context.drawImage(firstImg, 0, 0);
};

// Preload images
for (let i = 1; i <= frameCount; i++) {
  const img = new Image();
  img.src = currentFrame(i);
  images.push(img);
}

window.addEventListener('scroll', () => {  
  const scrollTop = document.documentElement.scrollTop;
  const maxScrollTop = document.documentElement.scrollHeight - window.innerHeight;
  const scrollFraction = Math.max(0, Math.min(1, scrollTop / maxScrollTop));
  
  const frameIndex = Math.min(
    frameCount - 1,
    Math.ceil(scrollFraction * frameCount)
  );
  
  requestAnimationFrame(() => updateImage(frameIndex + 1));
});

function updateImage(index) {
  const img = images[index - 1];
  if (img && img.complete) {
    context.drawImage(img, 0, 0);
  }
}
