/**
 * What each project page is made of, beyond the facts in elements.ts. To add a project: one entry in `projects` (elements.ts), one here, and a pictogram.
 * win   the picture in its window on /work: [src, focal point]. `whole` shows it uncropped. win2 rolls in when the card is pointed at.
 * play  things to operate: [bench id from ExploreMount, title, hint].
 * how   how it works, in the order it happens.
 * turn  what I thought, and what turned out to be true. Both halves need a source on the page.
 * tabs  one frame, several pictures, a key for each.
 */
export const kinds = { robots: "Robots", vision: "Vision", boards: "Boards", software: "Software", again: "Old work, graded again" } as const;
export type Kind = keyof typeof kinds;
export interface Tab { name: string; src: string; alt: string; says: string }
export interface Work {
  kind: Kind[]; name?: string; win?: [string, string?]; win2?: [string, string?]; whole?: boolean; plot?: boolean;
  play?: [string, string, string?][]; how?: [string, string][]; turn?: { thought: string; found: string; href?: string; link?: string };
  tabs?: { title: string; credit?: string; items: Tab[] }; wipe?: { title: string; a: [string, string, string]; b: [string, string, string]; w: number; h: number };
  fixes?: [string, string, string][]; shots?: [string, string][];
}
const PR = (repo: string, n: number) => `https://github.com/Compasless/${repo}/pull/${n}`;

export const work: Record<string, Work> = {
  arati: {
    kind: ["robots"], win: ["/media/arati/sauvc-pool.webp"], win2: ["/media/bench/arati-card.webp"],
    tabs: { title: "What the operator sees", items: [
      { name: "Cockpit", src: "/media/tools/batighor-cockpit.webp", alt: "Batighor’s cockpit: two camera views, a mission list and thruster state", says: "Batighor, the operator’s screen. The name means lighthouse. Recorded pool footage through the real software, on a bench. The position is made up." },
      { name: "The brakes", src: "/media/tools/safety-chain.webp", alt: "Diagram of the chain of things that can stop the robot", says: "Everything that can stop the robot, in the order it gets a say." },
      { name: "Letting go slowly", src: "/media/tools/lock-ladder.webp", alt: "Diagram of the steps a target lock goes through as detections go missing", says: "What it does when the thing it was following vanishes for a few frames. Panicking isn’t on the list." },
      { name: "A wire, read", src: "/media/arati/wire-frame.webp", alt: "A MAVLink message broken into its bytes", says: "One message between the two computers, byte by byte." }] },
  },
  duburi: {
    kind: ["robots", "vision"], win: ["/media/arati-docs/robosub-deploy.webp"], win2: ["/media/turn/duburi.webp"],
    how: [["See", "Two cameras, one ahead and one down. A detector finds the props and a tracker keeps hold of which is which."], ["Decide", "A mission script picks the next task and what to do when the thing it wanted isn’t there."], ["Move", "The autopilot takes headings and depths and turns them into thrust."], ["Share", "In 2026 there were two vehicles, so they also had to tell each other what was done."]],
    turn: { thought: "A better detector makes a better robot.", found: "It can score beautifully in training and still fail in a pool. The water’s murky, the picture’s blurred, and by the time anyone acts on it, it’s old.", href: "/notes/duburi/", link: "How Duburi learned to see" },
    wipe: { title: "Same map, better water", a: ["/media/y2024/map-june.webp", "A map with round holes in it, barely visible in thick green water", "24 June 2024. It’s in there"], b: ["/media/y2024/map-july.webp", "The same map, standing in clear blue water", "July 2024"], w: 640, h: 480 },
    shots: [["/media/press/tbs-robosub-2025.webp", "RoboSub 2025, on the dock. The Business Standard."], ["/media/archive/torpedo-2025.webp", "An early torpedo-board detector. It called the holes by their animals."], ["/media/archive/two-cameras.webp", "Forward and downward cameras in one operator view."], ["/media/press/robosub-cheque.webp", "With the entrepreneurship cheque, at RoboSub 2025. Photo: BRACU Express."], ["/media/duburi/team-pool.webp", "Pool day. It’s mostly waiting."], ["/media/archive/duburi-pool-03.webp", "The 4.2 hull in the water."], ["/media/duburi/cfd.webp", "Flow round the hull. The mechanical team’s work."], ["/media/dubomini/open.webp", "Dubomini with its lid off. The team’s own render."], ["/media/dubomini/nose.webp", "Dubomini’s forward window. Render: BRACU Duburi."], ["/media/duburi/torpedo.webp", "The launcher. Also theirs."]],
  },
  "mongol-tori": {
    kind: ["robots", "vision"], win: ["/media/lab/keyboard-detail.webp", "50% 40%"], win2: ["/media/bench/arm-card.webp"],
    how: [["Find the keys", "A detector boxes every key it can see."], ["Read them", "A small OCR step says which box is which letter."], ["Turn pixels into inches", "Calibration maps the picture onto the keyboard."], ["Bend the arm", "Two links, 15.5 and 14 inches. Trigonometry gives the two angles."], ["Press", "And only then find out whether all of the above was true."]],
    turn: { thought: "If the maths says the fingertip is on the key, it’s on the key.", found: "The servos only take whole degrees. For one ordinary target that alone puts the tip 0.4 inches off, about half a key.", href: "/notes/rovers/", link: "The arm, joint by joint" },
    shots: [["/media/lab/detect-keyboard.webp", "The whole keyboard, as the detector saw it."], ["/media/robot-class/one-big-key.webp", "December 2025. I asked a general model to find the keys, to save me drawing the boxes. It found one key. It’s also the spacebar."]],
  },
  "e-bhapa": {
    kind: ["robots", "again"], win: ["/media/e-bhapa/robot-preview.webp"], win2: ["/media/e-bhapa/bhapa.webp", "50% 25%"],
    how: [["Click", "The sensor sends out a sound too high to hear."], ["Listen", "The echo’s delay is the distance to the wall."], ["Choose", "Closer than 25 cm, back off and turn. Otherwise, go."], ["Go", "Four motors, two sides. In theory they can turn at different speeds."]],
    turn: { thought: "−255 means full speed backwards.", found: "The motor library stores speed in one byte, so −255 arrives as 1. My robot’s idea of reversing was to nearly stop.", href: "/notes/e-bhapa/", link: "The whole autopsy" },
  },
  rupsha: {
    kind: ["robots"], win: ["/media/bench/rupsha-card.webp"], win2: ["/media/lab/sim-rover-terrain.webp"],
    how: [["See a marker", "One camera, pitched up 17 degrees, looks for a printed tag on a post."], ["Aim", "The Pi asks for a speed and a curve, not for wheel angles."], ["Steer", "The board turns the curve into two different front-wheel angles, because the inside wheel turns tighter."], ["Stop", "If the Pi goes quiet, the board stops the rover by itself."]],
    turn: { thought: "If it can see the marker, it can drive up to it.", found: "Up close, the marker climbed out of the top of the picture. I tilted the camera up 17°, and now it parks 1.69 m away, in the simulator." },
    shots: [["/media/lab/sim-rover-terrain.webp", "Its world so far: a simulated one."]],
  },
  aerd: {
    kind: ["robots"], name: "Rockets", win: ["/media/aerd/cover.webp"], win2: ["/media/archive/engine-test.webp"], play: [["flight", "Flown at 2:12 in the morning. On a laptop.", "Drag to walk round it"], ["chute", "When do you open the parachute?", "Too early and it drifts. Too late and it tears."]],
    how: [["Predict", "RocketPy flies the rocket on paper before anyone lights anything."], ["Measure", "A ROS 2 stack reads the sensors on the stand and writes everything down."], ["Fly", "Or in January 2024, float. The balloon came down near Comilla, about 120 km away, and the team went and got it."], ["Compare", "Then put the flight next to the prediction and see who was lying."]],
    turn: { thought: "Rocket work is mostly engines.", found: "It’s procurement too, and that was partly mine. The sensor you can actually get decides the design.", href: "/notes/rockets/", link: "Before the water, a rocket" },
    shots: [["/media/aerd/engine-sequence.webp", "The hybrid engine test, second by second. Built by the team; the engine isn’t my design."], ["/media/press/dailystar-hybrid-rocket.webp", "The Daily Star, September 2023."], ["/media/aerd/mou-01.webp", "Signing with AIUB, who gave us somewhere to do this."], ["/media/aerd/mou-02.webp", "The same day."]],
  },
  gimbal: {
    kind: ["robots", "again"], name: "Rocket gimbal", win: ["/media/bench/gimbal-card.webp"],
    how: [["Feel the tilt", "One small motion sensor: gyro and accelerometer, blended."], ["Work out the correction", "How far off, how fast it’s getting worse, how long it’s been off."], ["Tilt the nozzle", "Two servos point the thrust the other way."]],
    turn: { thought: "My filter was smoothing the sensor.", found: "The value it was meant to remember was a local variable. Every loop it started from whatever was lying in memory.", href: "/lessons/a-filter-with-no-memory/", link: "A filter with no memory" },
    fixes: [["The original sketch", "Two servos, one motion sensor, one PID output driving both.", "https://gist.github.com/e3a64a4dc321eee82a6d761142e63ba2"], ["Version two", "Separate loops, with time in milliseconds. That makes the I gain a thousand times too big and the D gain a thousand times too small.", "https://gist.github.com/139d52f53c70b3b8b7f45b944ee0ea1c"]],
  },
  meghdhut: {
    kind: ["robots"], play: [["t-drift", "Home, without GPS", "A sum, not a flight. Send it up blind, then let it look down."]], win: ["/media/lab/meghdut-tui-1.webp", "50% 0%"],
    how: [["Know roughly where you are", "From the motion sensor, for a second or two at a time."], ["Check against the ground", "A camera looking down says how the ground is sliding past."], ["Say how sure you are", "If the two disagree, the estimate has to admit it."], ["Be able to come home", "Decided before take-off, not during."]],
    tabs: { title: "The part I can show", items: [{ name: "Terminal", src: "/media/lab/meghdut-tui-1.webp", alt: "A terminal interface with a simulated drone status", says: "The desk side of it, talking to a simulated flight controller. There’s no real drone on the other end yet." }, { name: "The gossip lane", src: "/media/lab/meghdut-tui-2.webp", alt: "The same terminal, listing every message in both directions", says: "Every message in both directions. I called this bit the gossip lane." }] },
  },
  durbin: {
    kind: ["vision", "boards"], win: ["/media/bench/durbin-card.webp"],
    how: [["Pulse", "One pin goes high. Both cameras are wired to it."], ["Open", "Both shutters open together. They’re global shutters, so the whole picture is one moment."], ["Answer", "Each camera’s strobe wire says when it really opened."], ["Match", "Pictures arrive over USB whenever they like. Counting pulses says which one belongs to which."]],
    turn: { thought: "The calibration board was fine and the detector was broken.", found: "The tags were printed with a one-bit border and the detector wanted two. Zero of 35 found, then 35 of 35. There’s a test for it now.", href: "https://github.com/fh1m/durbin/commit/6b7e65a5af78933ea8544ea8845a29b8a2317b10", link: "The commit" },
    fixes: [["Who’s following whom?", "At 30 pictures a second, one pulse opened both shutters 152 times out of 152, 0 µs apart. At 120 it’s the other way round: the cameras keep their own time and the controller stays in step. That’s the 86,456.", "https://github.com/fh1m/durbin#what-is-measured"], ["Ten minutes of motion data", "At 256 and 200 Hz, nothing dropped.", "https://github.com/fh1m/durbin/blob/main/docs/findings.md"]],
  },
  batighor: {
    kind: ["robots", "software"], win: ["/media/batighor/batighor.webp", "0% 0%"], win2: ["/media/batighor/vision.webp", "0% 0%"], play: [["helm", "Who’s driving?", "You’re Fahim. Rakibul’s on the other laptop."]],
    how: [["Open a web page", "The robot serves it. There’s nothing to install, and there’s no internet at a pool."], ["See what it sees", "Its own pictures, with its own opinions drawn on top."], ["Ask for the helm", "One pilot. Everybody else watches."], ["Or just press STOP", "You don’t have to ask for that."]],
    tabs: { title: "Some of the fifteen tabs", items: [{ name: "Vision", src: "/media/batighor/vision.webp", alt: "Two camera views with coloured boxes, and a ladder showing which method is holding the target", says: "What each camera has hold of, and how. The thin grey boxes are things it nearly believed." }, { name: "Flow", src: "/media/batighor/flow.webp", alt: "The downward camera with a hundred small arrows on it, and plots of speed", says: "The floor going past. Every arrow is one speck it managed to follow." }, { name: "Chain", src: "/media/batighor/chain.webp", alt: "A list of every stage from camera to motor with how old its data is", says: "How old everything is, from the picture to the motor. The most useful tab, and the ugliest." }, { name: "Health", src: "/media/batighor/board_health.webp", alt: "A list of parts marked ok, warning, fail or unknown", says: "OK, warning, fail, and unknown. Unknown gets its own colour. It’s earned it." }, { name: "Map", src: "/media/batighor/map.webp", alt: "A plan of a pool with a gate, a bin and the robot drawn on it", says: "Where it thinks it is, with a circle for how sure. It’s on a bench here, so it’s wrong, and it says so." }] },
    turn: { thought: "Measure everything, all the time. It’s only numbers.", found: "Nobody was looking at that tab, and it was using 17 % of a processor core to keep it up to date. Now it only measures while somebody’s watching.", href: "https://github.com/Compasless/arati_ws/blob/main/src/arati_batighor/arati_batighor/chain.py", link: "The file" },
    shots: [["/media/batighor/first-go.webp", "February 2026, nine months before. My first go at one, with nothing plugged in. It already wrote -- for everything it didn’t know."]],
    fixes: [["The rules, on one page", "Who may drive, who may stop, and what silence means. It’s plain Python with no robot in it.", "https://github.com/Compasless/arati_ws/blob/main/src/arati_batighor/arati_batighor/seat.py"]],
  },
  kutum: {
    kind: ["robots", "boards", "software"], play: [["burn", "Burn it", "Go on. That’s what it’s for."]],
    how: [["Write it down", "Every package, every version, every wire’s name, in files."], ["Check it", "A doctor reads it all back and touches nothing."], ["Change it all at once", "A new version is built beside the old one, and they swap in one move."], ["Copy off what only it has", "Calibrations. Recordings. The things you can’t type again."]],
    turn: { thought: "The code’s in git, so we’ve lost nothing.", found: "The code was in git. The machine wasn’t. Which version, which setting, which line in which file: that was on the card that burned, and in people’s heads.", href: "https://github.com/Compasless/arati_ws/tree/main/kutum", link: "The folder" },
    fixes: [["It says no before it writes anything", "If a mission’s running, or the motors are armed, or it can’t tell, it won’t update the robot.", "https://github.com/Compasless/arati_ws/blob/main/kutum/armed_probe.py"]],
  },
  dristy: {
    kind: ["vision", "boards"], play: [["t-pixels", "What fits in 8 megabytes?", "Start with one phone photo. Come down."]], win: ["/media/dristy/object.webp"], win2: ["/media/dristy/colour.webp"],
    how: [["Take a picture", "Straight into memory, placed by hand, because there are 8 MiB and no more."], ["Run one question", "A small neural net, or something older and cheaper."], ["Throw the picture away", "Nobody downstream asked for it."], ["Send the number", "A few bytes down a wire, to a robot that’s busy."]],
    turn: { thought: "Keep every frame in a queue so none gets lost.", found: "A robot doesn’t want every frame. It wants the newest one. So there’s no queue. There’s a mailbox with room for one letter.", href: "/notes/dristy/", link: "Fitting a camera into 8 MiB" },
    tabs: { title: "Ask it something", items: [
      { name: "What’s that?", src: "/media/dristy/object.webp", alt: "The camera’s own screen with a box round a monitor, 61 percent", says: "A monitor, 61% sure. About seven answers a second." }, { name: "Where’s the colour?", src: "/media/dristy/colour.webp", alt: "The camera’s own screen with colour blobs marked", says: "Up to 16 patches of a colour, about 19 times a second. No neural net. It’s arithmetic." }, { name: "Did it move?", src: "/media/dristy/motion.webp", alt: "The camera’s own screen showing a motion score of 99", says: "Motion, 99. Something did." }] },
    shots: [["/media/dristy/k210-budget.webp", "Where the 8 MiB go."]],
  },
  "green-at-depth": {
    kind: ["vision", "again"], win: ["/media/notes/green-at-depth-desk-2023-arrow.webp"], win2: ["/media/notes/green-at-depth-detect_2m.webp"],
    how: [["Pick a green", "The 2023 rule: any pixel whose hue is in this range is the arrow."], ["Add water", "A model of how water eats red first, then the rest, metre by metre."], ["Look again", "Same rule, same arrow, deeper."]],
    turn: { thought: "Deep enough, it’ll stop seeing the arrow.", found: "Long before that, at 2 m, it starts seeing arrows that aren’t there. Orange turns into the green it was told to look for.", href: "/notes/green-at-depth/", link: "Green, at depth" },
  },
  "interview-bottle": {
    kind: ["vision", "again"], win: ["/media/notes/interview-bottle-2023-shot.webp", "50% 30%"], win2: ["/media/notes/interview-bottle-dry_vs_3m-readable.webp"], play: [["leak", "Grade it twice", "Same model. Different exam."]],
    how: [["Collect", "Twenty-five photographs of bottles, from Kaggle."], ["Label", "Draw a box round each one, by hand."], ["Train", "A small detector for 4,200 steps, out of the 50,000 in the recipe."], ["Grade", "On a file called test. That was the mistake."]],
    turn: { thought: "Perfect score. I’m good at this.", found: "The test file and the training file are the same file, byte for byte. On photos it hadn’t seen it scores 0.405.", href: "/notes/interview-bottle/", link: "The interview bottle" },
  },
  "half-a-second": {
    kind: ["vision", "again"], win: ["/media/notes/half-a-second-run-2024-1.webp"], win2: ["/media/notes/half-a-second-live_2024_rerun.webp"], play: [["ahead", "Be the bottle", "It guesses where you’ll be from how you’re moving now."]],
    how: [["Find the bottle", "A detector, every so often."], ["Follow it", "A cheaper tracker in between."], ["Guess ahead", "Where will it be in half a second?"], ["Wait half a second", "Hardly anyone does this step."]],
    turn: { thought: "It prints two decimal places, so it knows.", found: "Half a second ahead it’s 139 px off on average. A Kalman filter gets 119. Neither deserves a decimal.", href: "/notes/half-a-second/", link: "Half a second" },
  },
  "trust-issues": {
    kind: ["vision", "again"], win: ["/media/notes/trust-issues-thirty.webp"], win2: ["/media/notes/trust-issues-2023.webp"], plot: true,
    how: [["Measure", "A sensor reads a number at a distance you know."], ["Draw a line", "Through the readings, so later you can go from number to distance."], ["Add liars", "Some readings bounce off something else and come back metres wrong."], ["Compare the lines", "One method listens to everyone. The others don’t."]],
    turn: { thought: "Fit a line through everything and the errors cancel.", found: "With 1 reading in 20 lying, the ordinary fit is 22.7 cm out. The suspicious ones stay under 1 cm.", href: "/notes/trust-issues/", link: "Trust issues" },
  },
  pareidolia: {
    kind: ["vision", "again"], win: ["/media/notes/pareidolia-rerun.webp"], win2: ["/media/notes/pareidolia-coins.webp"],
    how: [["Slide a window", "Every place, every size."], ["Nine quick questions", "Is this strip darker than that one? Eyes are usually darker than cheeks."], ["Say no early", "Most of the picture is thrown out right there."], ["Ask harder ones", "Up to 2,913 comparisons, for whatever’s left."]],
    turn: { thought: "It recognises faces.", found: "It recognises a pattern of light and dark. Seven of its nine finds were portraits on old coins. The other two were a clock and some gravel. In my room it picked two backpacks.", href: "/notes/pareidolia/", link: "Pareidolia" },
  },
  "four-leds": {
    kind: ["vision", "again"], win: ["/media/notes/four-leds-one_try.webp"], win2: ["/media/notes/four-leds-deadband_sweep.webp"], plot: true,
    how: [["Find the target", "A camera sees how far off centre it is."], ["Light an LED", "Left, right, up or down. On or off."], ["A person moves the camera", "About a quarter of a second later, because people do."], ["Overshoot", "And back. And again."]],
    turn: { thought: "Four lights are enough. The person will work it out.", found: "With on-off lights a modelled person fails 95.5% of the time. Dim the light as they get closer and it’s 2%.", href: "/notes/four-leds/", link: "Four LEDs" },
  },
  dhrubotara: {
    kind: ["vision", "again"], win: ["/media/archive/reference-guidance.webp"], win2: ["/media/archive/reference-pair.webp"], play: [["shift", "Did it get closer, or did it just move over?", "One of these two can’t tell."]],
    shots: [["/media/archive/reference-pair.webp", "The remembered picture and the current one, matched point by point."], ["/media/archive/reference-pool.webp", "The picture it’s trying to get back to."]],
    how: [["Remember a picture", "Take one where you want to be. That’s the reference."], ["Match points", "Find the same corners now. XFeat does the matching; that part is Verlab’s work, not mine."], ["Solve the move", "Eight good matches or more give one transform between the two pictures."], ["Say which way", "Left, right, closer, back. A person or an autopilot does the rest."]],
    turn: { thought: "Optical flow is a good enough backup for the size.", found: "Slide the picture 20 px sideways and flow says it’s 1.36 times bigger. It hadn’t moved any closer.", href: "/notes/dhrubotara/", link: "Finding the way back to a picture" },
  },
  dhara: {
    kind: ["vision", "again"], play: [["time-units", "When did this happen?", "Give the second picture a slow day and see what that does to the speed."]],
    how: [["Two pictures", "Taken a known time apart."], ["How far between them?", "Visual odometry gives a distance."], ["Divide by time", "Which time? The moment it was taken, or the moment the computer finished with it?"]],
    turn: { thought: "The field says metres per second, so it’s a speed.", found: "Nothing was ever divided. At a steady half a metre per second it says 0.05 when the pictures come slowly and 0.008 when they come fast.", href: "/notes/dhara/", link: "Metres that called themselves speed" },
  },
  matra: {
    kind: ["vision"], play: [["depth-scale", "How big is the world?", "One camera can’t say. Give it one real length."]],
    how: [["Two views, one camera", "The shape comes out right. The size doesn’t come out at all."], ["Twice the world, twice the distance", "The pictures are identical, to the pixel."], ["Add one ruler", "A known 0.4 m between the two views, and everything has a size."]],
    turn: { thought: "Normalising a depth picture is just for looking at.", found: "Change one bright pixel somewhere else and a pixel you never touched goes from 11.156 to 0.682.", href: "/notes/matra/", link: "Where a metre comes from" },
  },
  "comma-calib": {
    kind: ["vision"], name: "comma.ai challenge", win: ["/media/calib/challenge.webp"], play: [["horizon", "Where is this car going?", "Drag the dot to where the road disappears."], ["still", "Now let it vote", "Five videos. Start with my first try."]],
    how: [["Watch the road", "Ten one-minute dashcam videos. Five come with answers."], ["Find the still point", "When you drive straight, everything flows out from one place in the picture."], ["Turn it into two angles", "How far that point is from the middle, divided by the lens. That’s how crooked the camera is."]],
    turn: { thought: "One focal length and some geometry. How hard can it be?", found: "174 % wrong on the first try. Up was down. One minus sign later it was 7.32 %.", href: "https://github.com/fh1m/comma-calib-challenge", link: "The forty lines" },
    shots: [["/media/calib/five.webp", "The five that come with answers. Two motorways, a truck, a city at night and some traffic lights. Pictures: comma.ai."]],
  },
  ekchokh: {
    kind: ["vision", "again"], win: ["/media/notes/inside-out.webp", "100% 40%"], play: [["walk", "Go for a walk", "Forwards. Then see where it thinks you went."]],
    how: [["How far is everything?", "A network that’s seen millions of photos guesses the distances."], ["What’s there, and is it the same one?", "A detector, and a filter that predicts where each thing will be next."], ["What slid past?", "Match a few hundred points between two pictures."], ["So which way did I go?", "The opposite way to the world. This is the bit I got wrong."]],
    turn: { thought: "The dots track beautifully, so it knows where it’s going.", found: "Seven metres forwards, in a pretend world with a known answer. It was sure it had gone eight and a half metres back.", href: "/notes/it-ran/", link: "It ran" },
    shots: [["/media/notes/backwards.webp", "White’s where it went. Red’s where it used to think so. Blue’s now."]],
  },
  northless: {
    kind: ["boards", "software"], win: ["/media/northless/station.webp", "70% 30%"], play: [["lost", "Lose the satellites", "Let it walk. Then choose what it should say."]],
    how: [["A pod you can carry", "Which way am I facing, how high am I, and where am I, if anybody will say."], ["One line, ten times a second", "Thirteen numbers down a USB cable."], ["One slot", "The newest reading overwrites the last. Nothing queues up, so nothing’s ever old without saying so."], ["A map that admits it", "When the satellites go, the arrow fades, and it counts the seconds since it was sure."]],
    turn: { thought: "If the compass falls off, you lose the compass.", found: "You lose the map as well. The compass said “not a number”, and a web page can’t read that, so it threw the whole message away.", href: "https://github.com/fh1m/northless#the-bug-that-proves-you-need-a-pretend-one", link: "The bug, and its test" },
    shots: [["/media/northless/station.webp", "Nine seconds since it was sure. This walk round Dhaka’s Parliament is a pretend one."]],
  },
  "radio-lab": {
    kind: ["software"], win: ["/media/radio-lab/station.webp"], play: [["station", "A radio station, taken apart", "Turn your sound down first. Play the tone and slide it up until you can’t hear it."]],
    how: [["Ask a TV dongle for numbers", "It’ll hand over the raw radio waves, a million pairs a second."], ["Keep one station", "Everything within a hundred kilohertz of it, and nothing else."], ["Measure the turn", "FM hides the sound in how fast the wave turns, so you measure that between each pair of samples."], ["Look past 15 thousand", "Where the speaker stops and the interesting part starts."]],
    turn: { thought: "I’d need an expensive clock to check a cheap one.", found: "Somebody down the road’s been broadcasting one, all day, for free. The dongle’s out by about 1.4 parts in a million.", href: "https://github.com/fh1m/radio-lab#and-it-can-check-a-clock", link: "How" },
  },
  "drowsy-driver": {
    kind: ["vision", "again"], win: ["/media/drowsy/four.webp"], play: [["awake", "Wake him up", "Two repairs. Try one, then the other, then both."]],
    how: [["Look at the driver", "A camera, thirty pictures a second."], ["Ask one question", "Drowsy or awake? A small network answers for each picture."], ["Count to three", "Three seconds of “drowsy” in a row, so that a blink doesn’t set it off."], ["Make a noise", "Three lights and a buzzer, wired to a small computer."]],
    turn: { thought: "It needs a better model.", found: "It needed its colours the right way round, and it needed to forgive a blink. Either one alone changes nothing. Both, and it goes off at 3.2 seconds.", href: "https://github.com/fh1m/drowsy-driver", link: "The two lines" },
  },
  zondo: {
    kind: ["boards", "vision"], win: ["/media/zondo/dashboard.webp"], play: [["pipe", "Who goes first?", "Two programs, one pipe. Start them in whichever order you like."]],
    how: [["Look", "The camera’s own chip finds the people. No computer’s involved."], ["Write one line", "Where each person is, and how sure it is. About 80 bytes."], ["Send that", "Not the picture. You can have the picture as well, if you ask."], ["Hand it to a robot", "A small bridge turns each line into a ROS 2 message. No ROS? It prints them."]],
    shots: [["/media/zondo/dashboard.webp", "Those two don’t exist. They’re from the pretend camera. I’d rather not put my living room on the internet."]],
    turn: { thought: "No picture, no error. The camera’s broken.", found: "It was waiting for somebody to listen. The two programs had started in the wrong order.", href: "https://github.com/fh1m/zondo", link: "The quietest bug" },
  },
  "punctual-pi": {
    kind: ["boards", "software"], win: ["/media/punctual/cores.webp"], play: [["tills", "A shop with four tills", "The robot turns up on every beat, with one thing. Make the shop busier."]],
    how: [["Reserve two tills", "Two of the Pi’s four cores are for the robot. Everything else queues at the others."], ["Send interruptions elsewhere", "The camera and the network ring at the busy tills."], ["Let the important one push in", "A real-time kernel can stop almost anything halfway."], ["Nobody naps", "The processor stays at full speed, so it never has to wake up."]],
    shots: [["/media/punctual/cores.webp", "Two cores for everything, and two with nothing to do until they’re needed. That’s the idea."]],
    turn: { thought: "It freezes. It must be too slow.", found: "My best suspect’s a USB chip that broke, said so, and wasn’t told to stop saying it.", href: "https://github.com/fh1m/punctual-pi", link: "The one-line patch" },
  },
  "small-boards": {
    kind: ["boards"], win: ["/media/boards/carrier-04.webp"], win2: ["/media/boards/navpuck-04.webp"], play: [["boards", "Turn them over", "Drag one round. Then ask the checker."]],
    how: [["Draw what connects to what", "The schematic. It’s got its own check, and both of mine pass."], ["Put it on a real shape", "Now it has to fit. A wire can’t go through another wire."], ["Ask the checker", "It measures every gap. It isn’t interested in how late you stayed up."], ["Order it", "Neither of them’s got here."]],
    turn: { thought: "The document says it passes with 0 errors.", found: "That was the drawing. The board has 182, and 73 wires that don’t go anywhere yet.", href: "https://github.com/fh1m/small-boards", link: "Run the check yourself" },
  },
  hengla: {
    kind: ["boards", "robots"], win: ["/media/boards/srot-close.webp"], win2: ["/media/arati/pid-lab.webp"], play: [["dive", "Dive to 20 cm and stop", "The first one is how our robot really behaved, simplified."], ["dwell", "Has it arrived yet?", "Slow the camera down and see which rule still notices."]],
    how: [["Read the sensors", "Tilt, turn and pressure, on a core that does nothing else."], ["Work out the push", "500 times a second: how far off, and what to do about it."], ["Share it between seven thrusters", "Without asking any of them for more than the battery has."], ["Listen, but not too much", "The Pi says where to go. If it stops talking, the board brings the robot up."]],
    turn: { thought: "The robot is heavy, so push harder.", found: "It floats. It needs a shove to get under and hardly anything after that. The same shove became a plunge, up to 17 cm too deep in the pool.", href: PR("srot-control-board", 210), link: "The fix, with the pool log" },
    fixes: [["It forgot what it was holding", "Every new move reset the depth loop, and the target walked from 0.20 to 0.39 m over five moves. Now the held depth survives the handover: 3 cm of sag in the test, down from 9.", PR("srot-control-board", 192)], ["It could be there and never know", "With a slow camera, each late picture restarted the arrival clock. Now a late picture pauses it. Simulated, not swum.", PR("srot-control-board", 224)], ["The camera’s speed waited behind the paperwork", "Velocity samples reached the control loop from inside the telemetry reporter, which stops during a parameter download. Now they go straight there. All 31 delivered in the test.", PR("srot-control-board", 230)]],
    shots: [["/media/arati/pid-lab.webp", "A page I built for looking at one control loop until it makes sense."], ["/media/arati-docs/loop-rate.svg", "How long a mistake can stand before anything corrects it. Up to 50 ms on the old robot’s outer loop. Up to 2 on this board."]],
  },
  bondor: {
    kind: ["boards", "software"], win: ["/media/tools/bondor-dive.webp"], win2: ["/media/tools/bondor-payload.webp"], play: [["window", "Close the laptop. Does the robot know?", "Try it before the fix, then after."]],
    how: [["Listen", "The board talks MAVLink, over USB or a long-range radio."], ["Show", "Attitude, depth, batteries, each thruster’s speed, and whatever the board wants to say."], ["Say “I’m here”", "Once a second. If that stops, the robot stops trusting that anyone’s watching."]],
    turn: { thought: "If the app is closed, the heartbeat is closed.", found: "The heartbeat came from a different part of the app than the window. Close or crash the window and it kept telling the robot someone was there.", href: PR("srot-ground-station", 20), link: "The fix and its four tests" },
    tabs: { title: "Three of its screens", items: [{ name: "Dive", src: "/media/tools/bondor-dive.webp", alt: "Bondor’s dive screen", says: "What you look at while it’s down there. Taken on the bench, with nothing armed." }, { name: "Payload", src: "/media/tools/bondor-payload.webp", alt: "Bondor’s payload screen", says: "Whatever’s bolted on, one channel each." }, { name: "Inspector", src: "/media/tools/bondor-inspector.webp", alt: "Bondor’s message inspector", says: "Every message, raw, for when the nice screens are lying." }] },
  },
  "srot-boards": {
    kind: ["boards"], play: [["magnet", "Pull the magnet", "Then take away the radio, and try to arm it."]],
    how: [["Power", "A magnet on the hull holds the thruster power on. Pull it and the power’s gone, no computer involved."], ["Tell", "The power board radios the control board: battery, switch, the air inside the hull."], ["Spin", "Each thruster has its own speed controller, running firmware that can go backwards."], ["Flash", "A spare ESP32 pretends to be a flight controller, so a web page can reprogram all four at once."]],
    turn: { thought: "If the pressure inside the hull changes, there’s a leak.", found: "Warm air pushes harder too, about 0.3 kPa per degree. The power board now sends the temperature next to the pressure, so you can tell a leak from a warm day.", href: PR("srot_power_subsystem", 4), link: "Four bytes, and why" },
    fixes: [["Leaving the flasher could strand a motor", "If the web page skipped its goodbye, the speed controllers sat in their bootloader and never came back. Now leaving always restarts them. Tested on both pin layouts, not yet on hardware.", PR("srot-esc-flasher", 17)], ["The configurator", "Opens in Chrome or Edge and talks to the flasher.", "https://compasless.github.io/srot-esc-configurator/"], ["The speed controller firmware", "GPL, built from source. Never qualified underwater, and it says so.", "https://github.com/Compasless/srot-esc-firmware"]],
  },
  "arati-sim": {
    kind: ["software", "robots"], play: [["t-referee", "What’s it called again?", "Rename it. Start it. Then ask the referee."]], win: ["/media/arati/sim-gate-course.webp"], win2: ["/media/arati/sim-slalom.webp"],
    wipe: { title: "Same gate, dirtier water", a: ["/media/arati-docs/water-clear.webp", "The simulated gate in clear water", "Clear"], b: ["/media/arati-docs/water-murky.webp", "The same gate in murky water", "The pool at four in the afternoon"], w: 640, h: 480 },
    how: [["Build the pool", "Thirteen competition courses."], ["Run the real thing", "The board’s own control code, compiled for a laptop, flying a simulated hull."], ["Let the autonomy loose", "It doesn’t know it isn’t wet."], ["Referee", "A contract test checks both sides still mean the same thing by the same message."]],
    turn: { thought: "If it works in the simulator, it’s nearly done.", found: "It means the code runs. The mission that steers by camera hasn’t passed here yet, let alone in water.", href: "/notes/arati-sim/", link: "The pool we built" },
    shots: [["/media/arati/sim-pool-overview.webp", "A whole course from above."], ["/media/lab/sim-targets.webp", "Target boards."], ["/media/lab/sim-gate-a.webp", "An earlier course, with what each camera sees on the right."]],
  },
  passless: {
    kind: ["software"], win: ["/media/notes/passless-ceremony.webp", "0% 50%"], win2: ["/media/notes/passless-signed-in-detail.webp"], play: [["passkey", "Sign in without a password", "The keys are real and they’re made in this tab. Nothing is sent anywhere."]],
    how: [["Make a pair", "Your device makes two keys. It gives away one."], ["Get asked", "The server sends a random question it’s never used before."], ["Sign it", "Your device signs the question, plus the address it thinks it’s on."], ["Check", "Right question, right address, right key. In that order, or any order, but all of them."]],
    turn: { thought: "The clever part is the cryptography, so that’s where the bugs are.", found: "The signatures were fine. The hole is that it’ll add a new passkey to an account without checking you own the account.", href: "/notes/passless/", link: "Passless, and what it forgot to ask" },
    shots: [["/media/notes/passless-register-detail.webp", "Registering."], ["/media/notes/passless-signed-in-detail.webp", "In. The server has a public key and no password."]],
  },
  "secure-p2p-chat": {
    kind: ["software"], name: "Two terminals", win: ["/media/securechat/terminal-preview.webp"], win2: ["/media/securechat/wireshark-clear.webp"], play: [["cipher", "Read someone else’s chat", "Type. Then look at what the wire carries."]],
    how: [["Talk in the clear", "On purpose, so you can catch it in Wireshark first."], ["Swap keys", "Four messages. One side makes a fresh AES key and locks it with the other’s RSA key."], ["Lock every message", "Change one bit on the way and the whole message is refused."], ["Notice a step backwards", "If plain text turns up after you’ve locked the door, it warns you."]],
    turn: { thought: "Encrypted means I know who I’m talking to.", found: "It means nobody else can read it. If you don’t compare fingerprints out loud, you might be having a very private chat with a stranger.", href: "/notes/secure-p2p-chat/", link: "What Wireshark sees" },
    shots: [["/media/securechat/wireshark-clear.webp", "Before: the sentence is right there."], ["/media/securechat/wireshark-sec.webp", "After: you can see that we’re talking, and how much."], ["/media/securechat/chatview.webp", "The chat itself."]],
  },
  "start-page": {
    kind: ["software"], win: ["/media/notes/start-page-2023.webp"], win2: ["/media/notes/start-page-search.webp"], play: [["query", "Go somewhere", "Try g, or g:kalman filter, or a plain question."]],
    how: [["Is it an address?", "Then open it."], ["Is it exactly a key?", "g is GitHub. Not “starts with g”. Exactly g."], ["Has it got a colon?", "Search that site for the rest."], ["Otherwise", "Ask a search engine, like everyone else."]],
    turn: { thought: "My search box uses DuckDuckGo. It says so.", found: "It said so for three years. It pointed at Google the whole time.", href: "/notes/workshop/", link: "The workshop" },
    shots: [["/media/notes/start-page-search.webp", "Searching GitHub without going to GitHub. There are 21 keys, and the average one is 1.38 letters long."]],
  },
  nvim: {
    kind: ["software"], win: ["/media/notes/nvim-2022-10-12.webp"], win2: ["/media/notes/nvim-2022-07-05.webp"], play: [["halve", "It worked yesterday", "Nine changes, and one of them broke it. Find it."]],
    wipe: { title: "July, then October 2022", a: ["/media/notes/nvim-2022-07-05.webp", "The editor in July 2022", "July."], b: ["/media/notes/nvim-2022-10-12.webp", "The editor in October 2022", "October. Same editor, supposedly."], w: 1100, h: 619 },
    how: [["Open the config", "An editor is a text file that edits text files. Mine was mostly for editing itself."], ["Change one thing", "A colour, a status line, where a new file opens."], ["Take a screenshot", "There are seven, July to October. I must have thought each one was finished. The first two are a day apart."]],
  },
  den: {
    kind: ["software"], play: [["t-mouse", "Lose the mouse", "Walk it on to Homie. Then get it back."]], win: ["/media/den/arete-main.webp"], win2: ["/media/own/den-duo.webp"],
    how: [["One keyboard, two machines", "Push the pointer off the edge of one screen and it lands on the other computer."], ["Lost the pointer?", "Tap Ctrl twice and it shows itself. Three times and it comes home."], ["Copy here, paste there", "Text and pictures only. Files take the proper road."], ["All of it in git", "If the laptop goes in the river, the setup doesn’t."]],
    tabs: { title: "Round the room", items: [{ name: "Main", src: "/media/den/arete-main.webp", alt: "The laptop’s main screen", says: "Arete, the laptop." }, { name: "The map", src: "/media/den/den-layout.webp", alt: "A drawing of two machines and five panels", says: "Two machines, five panels, and which edge leads where." }, { name: "Radio", src: "/media/den/radio-lab.webp", alt: "A radio waterfall display", says: "A cheap TV stick, listening to whatever’s in the air." }, { name: "Zondo", src: "/media/own/zondo-play.webp", alt: "Zondo, a small desktop pet", says: "Zondo lives on the desktop. It isn’t for anything." }] },
    turn: { thought: "I’ll spend an hour on the desktop and then get to work.", found: "Reader, it’s in its own repository.", href: "/notes/workshop/", link: "The workshop" },
    fixes: [["The scripts", "Small Bash and Python things for Arch. Old, and mostly swallowed by the dotfiles since.", "https://github.com/fh1m/arch-scripts"]],
  },
  "happy-little-trees": {
    kind: ["software", "again"], win: ["/media/notes/happy-little-trees-four_canvases.webp"], win2: ["/media/notes/happy-little-trees-iris-2023.webp"], plot: true, play: [["tree", "Let it ask more questions", "It gets better, and then it gets worse."]],
    how: [["Ask one question", "Is this number bigger than that one?"], ["Split the pile", "Into two that are each a bit purer."], ["Do it again", "On each half, until you say stop."], ["Say stop", "That’s the skill."]],
    turn: { thought: "100% on Iris. The tree works.", found: "Forty-five easy flowers. On a harder set an unlimited tree gets 100% on what it’s seen and 78.3% on what it hasn’t. Cut back to four leaves, it gets 78.7%.", href: "/notes/happy-little-trees/", link: "Happy little trees" },
  },
  "robot-class": {
    kind: ["software"], win: ["/media/robot-class/page.webp", "0% 0%"], play: [["school", "Here’s a whole robot", "Move the hand. Then break it, and find out which part’s lying."]],
    how: [["Power", "Electricity goes round in a loop. Break the loop and it stops."], ["In and out", "Something’s felt, something’s decided, something moves. That’s every robot."], ["Feeling", "A sensor gives you a number. You choose the number that matters."], ["Moving", "The signal says what to do. The power does it. You need both."], ["When it doesn’t work", "Look. Narrow it down. Change one thing. Look again."]],
  },
  evals: {
    kind: ["software"], play: [["limits", "Pass the average, fail the run", "Drag the third one off course."]],
    how: [["Read the path", "Where the robot was, and where it thought it was."], ["Refuse bad input", "Wrong frame, time going backwards, a gap too long. That’s a no before any scoring."], ["Check both limits", "The average and the worst. They fail separately."], ["Point at the line", "The other tool finds the exact line a claim came from, so nobody has to believe it."]],
    turn: { thought: "Average error under 30 cm. Ship it.", found: "Two perfect points and one 50 cm out average just under 29. The robot still hit the wall.", href: "https://github.com/fh1m/Agentic-Harness-Evals", link: "Run it yourself, offline" },
  },
};
/** Public repositories that support something above rather than standing alone. Shown as a plain list at the end of /work. */
export const also: [string, string, string][] = [
  ["Thirteen Ways", "The same steering program, thirteen times. They all steer the same.", "https://github.com/fh1m/thirteen-ways"],
  ["The pipe that remembers", "It didn’t. Here’s the line that says why.", "https://github.com/fh1m/the-pipe-that-remembers"],
  ["One page ground", "A ground station in one HTML file. It used to say Connected after I’d pulled the cable out.", "https://github.com/fh1m/one-page-ground"],
  ["Compasless", "The website of the two of us.", "https://compasless.github.io/"],
  ["duburi-rnd", "The research code behind Duburi 4.2.", "https://github.com/fh1m/duburi-rnd"],
  ["arch-scripts", "Small scripts from the year I used Arch, by the way.", "https://github.com/fh1m/arch-scripts"],
  ["Meghdhut coder", "A brief for a coding assistant that has to think about drones.", "https://gist.github.com/be66d7e53d94d0d4dac7e0b69cc4368b"],
  ["This site", "Including every version of it I threw away.", "https://github.com/fh1m/fh1m.github.io"],
];
