🌌 nebulaHands

Real-time hand-controlled 3D particle nebula powered by Three.js and AI hand tracking

Overview

nebulaHands is a real-time, browser-based interactive 3D particle system that reacts dynamically to human hand gestures captured via a webcam.
It transforms hand movements—such as rotation, opening, and closing—into fluid, organic particle motion, creating an immersive generative art experience.

Built with Three.js and AI-powered hand tracking, nebulaHands demonstrates the fusion of creative coding, computer vision, and WebGL performance.



https://github.com/user-attachments/assets/32889da7-17e5-45bb-9ed3-d5cc73a0eeaf





https://github.com/user-attachments/assets/6c37f57d-0659-47ed-a29b-f4dff4c256bb


✨ Features

🎥 Real-time Hand Tracking

Webcam-based hand detection using MediaPipe / TensorFlow.js

Accurate palm position, finger openness, and hand rotation

🌐 High-Performance 3D Particle System

Tens of thousands of GPU-accelerated particles

BufferGeometry with custom attributes

Smooth organic motion using noise-based forces

✋ Gesture-Based Interaction

Open hand → particles expand outward

Closed fist → particles contract inward

Rotate hand → particle system rotates in real time

Move hand → particle cloud translates in 3D space

Depth change → particle density and glow intensity adapt

🎨 Advanced Visual Effects

Custom GLSL shaders

Additive blending and glow

Depth fading for cinematic visuals

⚡ Optimized Performance

Runs at ~60 FPS on modern browsers

GPU-driven rendering

Efficient animation loop with smooth damping

🖥️ Responsive & Browser Ready

No installation required

Works on desktop browsers

Automatically adapts to screen resize

🎬 Demo
Demo Preview (GIF / Video)

📌 Add a demo GIF or video here for maximum impact

![nebulaHands Demo](assets/demo.gif)


Recommended:

Record a short GIF showing:

Hand rotation

Open/close gesture

Particle expansion and contraction

🛠️ Tech Stack

Three.js — WebGL-based 3D rendering

JavaScript (ES6+)

MediaPipe Hands / TensorFlow.js — AI hand tracking

GLSL — Custom shaders

Web APIs — getUserMedia, requestAnimationFrame

🚀 Getting Started
Prerequisites

A modern web browser (Chrome recommended)

Webcam access enabled

Local server (required for webcam access)

Installation

Clone the repository

git clone https://github.com/your-username/nebulaHands.git


Navigate into the project

cd nebulaHands


Run a local server

Using VS Code Live Server
or

npx serve


or

python -m http.server


Open in browser

http://localhost:3000


(or the port your server provides)

🕹️ Controls & Gestures
Gesture	Effect
Open hand	Particles expand outward
Closed fist	Particles collapse inward
Rotate hand	Rotates particle nebula
Move hand	Translates particle cloud
Move closer to camera	Increases density & glow

⚠️ Use one hand for best tracking accuracy.

📁 Project Structure
nebulaHands/
├── index.html
├── src/
│   ├── scene.js          # Three.js scene & camera
│   ├── particles.js      # Particle system logic
│   ├── shaders/
│   │   ├── vertex.glsl
│   │   └── fragment.glsl
│   ├── handTracking.js   # Hand detection & gesture mapping
│   └── main.js           # App entry point
├── assets/
│   └── demo.gif
├── README.md
└── LICENSE

📈 Use Cases

Interactive digital art installations

Creative coding portfolios

AI + WebGL experiments

Gesture-based UI research

Generative art showcases

🧠 Learning Outcomes

This project demonstrates:

Real-time AI gesture processing

GPU-accelerated particle systems

Shader-based visual effects

Smooth interaction mapping

Performance-conscious WebGL design

🤝 Contributing

Contributions are welcome.

Fork the repository

Create a feature branch

Commit your changes

Open a pull request

📄 License

This project is licensed under the MIT License — free to use, modify, and distribute.

👤 Author

Mauz Ahmed
Creative Developer | Flutter & WebGL Engineer

If you find this project useful or inspiring, please ⭐ the repository.
