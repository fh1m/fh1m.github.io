/** What a machine is made of, what each part does in it, and why that one. Only parts named in the project's own repository or notes. [part, what it does here] */
export const parts: Record<string, [string, string][]> = {
  durbin: [
    ["Two AR0234 cameras", "Global shutters. The whole picture is one moment, so a moving robot doesn’t come out bent."],
    ["XIAO ESP32-S3", "Raises the wire both cameras are on, and catches the edge when each shutter really opens. One 80 MHz clock for everything."],
    ["BNO08x motion sensor", "Tilt and turning, stamped by the same controller. Ten minutes, not one sample lost."],
    ["Two transistors, 2N2222", "The cameras speak in 1.8 volts and the controller listens at 3.3. These two sit in the middle and shout."],
    ["V4L2, read raw", "OpenCV is lovely and hides the camera’s own clock. I needed the clock."],
    ["Python, and nearly nothing else", "The core needs one library. So it runs on whatever computer the robot’s got."],
  ],
  arati: [
    ["Kutum: a Raspberry Pi 5 with a Hailo-8", "Runs the program that sees and decides. The Hailo’s a chip that only does neural networks."],
    ["The SROT control board", "Rakibul’s. Five hundred times a second it works out what seven thrusters should do. My code can ask. It can’t reach past it."],
    ["One USB-C cable", "Everything the two computers say to each other goes down it, in a language called MAVLink."],
    ["A pressure sensor", "How deep. Water’s heavy, and that’s very convenient."],
    ["Seven thrusters", "One pushes, two steer, two hold depth and two keep it level."],
    ["A magnet", "The kill switch. Move it and the power board cuts the thrusters by itself."],
    ["ROS 2 and a Kalman filter", "The first lets the programs talk. The second takes several bad guesses about where we are and makes one better one."],
  ],
  "e-bhapa": [
    ["An Arduino Uno", "The whole brain. It does one thing at a time, and while it waits for an echo it does nothing at all."],
    ["One ultrasonic sensor", "Clicks, and times the echo. It can’t tell a cat from a wall."],
    ["A motor board", "Keeps speed in one byte. Ask it for −255 and it hears 1."],
    ["Four hobby motors", "Superb at going forwards."],
    ["A servo for the head", "Burnt out before we started. The head’s been looking straight ahead since 2024."],
  ],
  dristy: [
    ["A K210 chip", "Two small processors and a part that only does neural networks, on a board the size of a biscuit."],
    ["8 MiB of memory", "All of it. There’s no operating system, so I decide where every byte lives."],
    ["One camera, 320 by 240", "Always the newest picture. If the robot’s late for one, it’s gone."],
    ["A serial wire", "The answer comes out here: 22 bytes, starting 0x55 0xAA so old tools still understand it."],
  ],
  "mongol-tori": [
    ["Two links, 15.5 and 14 inches", "A shoulder and an elbow. Together they reach 29.5, and never closer than 1.5."],
    ["Hobby servos", "They only take whole degrees. That alone can put the finger 0.4 inches out."],
    ["A camera and a detector", "Finds the keys. It’s sure what they are and vague about where."],
    ["A small text reader", "Works out which box is which letter."],
    ["A screen for lining it all up", "One nudge of the camera and every map is wrong, politely."],
  ],
  passless: [
    ["Your phone or laptop’s key", "It’s made there and it stays there. It never comes to my server."],
    ["WebAuthn", "The part of your browser that signs a fresh question each time, and refuses if the address is wrong."],
    ["Flask and SQLite", "Keep the public half of the key and a counter. Steal the lot and you still can’t sign in."],
  ],
};
