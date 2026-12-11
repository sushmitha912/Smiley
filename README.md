# Ex07 Smiley Drawing using HTML5 Canvas
## Date:11-12-2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
~~~
<!DOCTYPE html>
<html>
<head>
    <title>Smiley Drawing</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="container">

        <h1>Smiley Face</h1>
        <p>Drawing Smiley using HTML5 Canvas</p>

        <canvas id="myCanvas" width="400" height="400">
        </canvas>

    </div>

    <script src="script.js"></script>

</body>
</html>
body {
    background: linear-gradient(120deg, pink, lightblue);
    font-family: Arial;
    text-align: center;
    margin: 0;
    padding: 30px;
}

.container {
    background: white;
    width: 500px;
    margin: auto;
    padding: 20px;
    border-radius: 15px;
    box-shadow: 0 5px 15px gray;
}

h1 {
    color: purple;
}

p {
    color: gray;
}

canvas {
    background: white;
    border: 2px solid purple;
    border-radius: 10px;
}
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


## OUTPUT
<img width="1380" height="853" alt="Screenshot 2026-12-11 213734" src="https://github.com/user-attachments/assets/ca1e7a18-5b87-474c-8bf6-6522e4e02bf6" />



## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
