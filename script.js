
let canvas = document.getElementById("myCanvas");
let ctx = canvas.getContext("2d");

// Draw face
ctx.beginPath();
ctx.arc(200, 200, 150, 0, 2 * Math.PI);
ctx.fillStyle = "yellow";
ctx.fill();
ctx.strokeStyle = "black";
ctx.lineWidth = 4;
ctx.stroke();

// Draw left eye
ctx.beginPath();
ctx.arc(145, 150, 15, 0, 2 * Math.PI);
ctx.fillStyle = "black";
ctx.fill();

// Draw right eye
ctx.beginPath();
ctx.arc(255, 150, 15, 0, 2 * Math.PI);
ctx.fillStyle = "black";
ctx.fill();

// Draw nose
ctx.beginPath();
ctx.arc(200, 205, 10, 0, 2 * Math.PI);
ctx.fillStyle = "orange";
ctx.fill();

// Draw smiling mouth
ctx.beginPath();
ctx.arc(200, 200, 90, 0.2 * Math.PI, 0.8 * Math.PI);
ctx.strokeStyle = "red";
ctx.lineWidth = 6;
ctx.stroke();
