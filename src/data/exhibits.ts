/**
 * The line itself, for each lesson. Copied from the commit it links to and only shortened: "…" marks a cut, and long lines are wrapped or lose a trailing comment.
 * Each row is [kind, text]: "-" was there, "+" replaced it, " " is context, "=" is something a machine printed.
 */
export interface Exhibit { file: string; href: string; lines: ["-" | "+" | " " | "=", string][]; look: string }
const A = (h: string) => `https://github.com/Compasless/arati_ws/commit/${h}`;
export const EXHIBITS: Record<string, Exhibit> = {
  "the-kill-switch-that-said-clear": { file: "The robot’s own status row, and the line behind it", href: A("2eb06f3"), lines: [
    ["=", "BAT main  1.39V | thruster -- | … | LEAK dry | KILL clear"], [" ", ""], ["-", "kill = f ? s_kill : false;   // link lost -> don't assert kill (display-only)"], ["+", "KILL UNKNOWN (no 2nd-board link)"]],
    look: "Two dashes where the thruster battery should be. That’s the other board, not answering. And at the end of the same row, on behalf of that board: “clear”." },
  "the-ack-that-lies": { file: "What I asked for, what arrived, and what it said", href: A("a9dc790"), lines: [
    ["=", "baseline      10.17 Hz   the compiled default"], ["=", "ask 50 Hz     50.17 Hz   ACCEPTED"], ["=", "ask 100 Hz    50.00 Hz   ACCEPTED"], ["=", "ask 0         10.25 Hz   ACCEPTED"]],
    look: "Read down the right-hand side. Then read down the middle. Only one of those columns is about the world." },
  "a-mailbox-not-a-queue": { file: "camera_node.py", href: A("50d69a8"), lines: [
    ["-", "self._pub_img = self.create_publisher(Image, f'{ns}/image_raw', 10)"], ["+", "self._img_qos = QoSProfile("], ["+", "    history=HistoryPolicy.KEEP_LAST, depth=1, …)"], ["+", "self._pub_img = self.create_publisher(Image, f'{ns}/image_raw', self._img_qos)"]],
    look: "The 10 on the end. It’s how many pictures may wait in line. It’s in every tutorial, nobody ever says why it’s ten, and it was one of the places the time was hiding." },
  "clahe-five-times-retracted": { file: "preprocess.py, on two different days", href: A("fd9757d"), lines: [
    ["-", "none                   10.7 %"], ["-", "CLAHE (YUV, clip 3)    56.2 %     <- shipped"], ["-", "Five times the presence."], [" ", ""], ["+", "stride 5  off 0     12.0 % -> 0.4 %"], ["+", "stride 7  off 40    30.4 % -> 1.2 %"], ["+", "stride 11 off 90    30.8 % -> 2.0 %"], ["+", "WHAT IT BUYS: NOTHING, AND OFTEN LESS THAN NOTHING."]],
    look: "Same film, same detector. The top half’s from the first day and the bottom half’s from the next. The word I’d like back is “shipped”." },
  "the-wrong-camera-both-ways": { file: "vision_pi.launch.py", href: A("3d40aaf"), lines: [
    ["-", "'fwd_calibration', default_value=_calib('pi_forward_1280x720.json')),"], ["-", "'dwn_calibration', default_value=''),"], ["+", "'dwn_calibration', default_value=_calib('pi_downward_1280x720.json')),"], ["+", "'fwd_calibration', default_value=''),"]],
    look: "Forward gets the file called forward. It’s perfectly tidy. The file was measured through the <i>other</i> lens, and the name was the only thing wrong with it." },
  "the-blur-was-a-shutter": { file: "fov_calibrate_web.py", href: A("b46b112"), lines: [
    ["=", "auto (exp 2000)            26.6 mean"], ["=", "exp 50, brightness 150    135.0 mean"], [" ", ""], ["+", "for k, v in (('auto_exposure', 1),"], ["+", "             ('exposure_time_absolute', exposure),"], ["+", "             ('brightness', brightness)):"]],
    look: "The order matters. The camera ignores the shutter time while it’s still on automatic, and it doesn’t say so. You’ve got to take its hands off the wheel first." },
  "a-detector-with-no-model": { file: "detector_node.py", href: A("82c4e70"), lines: [
    ["-", "self.get_logger().fatal(f\"[DET  ] detector init FAILED: {exc}\")"], ["-", "return"], ["+", "self.get_logger().fatal(f\"… EXITING: without a model this node would drop"], ["+", "    every frame silently while looking healthy. …\")"], ["+", "os._exit(2)"]],
    look: "It called the error <i>fatal</i>, and then it carried on living. If you’re going to use the word, you’ve got to mean it." },
  "every-axis-reversed": { file: "What the board said about its own motors", href: A("9470355"), lines: [
    ["=", "MIX_VSGN        = 4           expected 4: all four verticals correct"], ["=", "MOT_n_DIRECTION = +1 for all 8"], [" ", ""], ["+", "Set all eight MOT_n_DIRECTION = -1"]],
    look: "The board checks its own arithmetic, and the arithmetic was perfect. It’s got no way of knowing which way the propellers are screwed on." },
  "the-sign-not-the-size": { file: "The correction, measured on the robot", href: A("07824b4"), lines: [
    ["-", "roll    gyro_gain_x   -1.000"], ["+", "roll    gyro_gain_x   +1.058"], ["-", "pitch   gyro_gain_y   -1.000"], ["+", "pitch   gyro_gain_y   +0.830"]],
    look: "I’d spent the day asking how <i>big</i> the number should be. It was very nearly the right size." },
  "zero-is-not-unset": { file: "From the write-up: one message, two senders", href: A("c175499"), lines: [
    ["=", "from my test program     yaw_deg = 0.0"], ["=", "from the robot           yaw_deg ≈ 180"], ["=", "truth 30.00 cm   measured +0.64, +0.81, -1.73, -2.99 cm"], [" ", ""], ["+", "truth 30.00 cm   measured 31.94 cm"]],
    look: "Nobody lied. The program couldn’t measure a heading, so it filled in a nought. But nought’s a direction. It’s north." },
  "the-guard-that-could-not-fail": { file: "srot_fc.py", href: A("f27a747"), lines: [
    [" ", "out = self._named_value('DEPTH_OUT')"], [" ", "…"], ["-", "    return True, 'depth loop not reported'      # rev < 3: nothing to check."], [" ", "…"], ["-", "    return True, f'depth loop settled (DEPTH_OUT={out:+.2f})'"]],
    look: "“Not reported” gives you <code>True</code>. It was meant kindly, for old boards that couldn’t answer. Then we asked the new ones to stop answering too." },
  "age-since-arrival": { file: "vision_state.py", href: A("60f812a"), lines: [
    ["-", "self._latest_stamp = time.monotonic()"], ["+", "self._latest_stamp = stamp"]],
    look: "The first one says <i>now</i>. It’s a lovely fresh number, and it’s got nothing to do with the picture." },
  "a-filter-with-no-memory": { file: "The rocket controller, September 2024", href: "https://gist.github.com/fh1m/e3a64a4dc321eee82a6d761142e63ba2", lines: [
    [" ", "double readMPUAngle() {"], [" ", "  …"], ["-", "  float angleX = 0.96 * (angleX + gyroXrate * dt) + 0.04 * accAngleX;"], [" ", "  …"], [" ", "  return angleX; // Use angleY if needed"], [" ", "}"]],
    look: "The word <code>float</code>. It means “make me a new one”. So 96 % of the answer is meant to come from last time, and there’s no last time. Take that word out, keep the variable somewhere safe, and it’s a filter." },
  "uint8-and-the-polite-crawl": { file: "e_bhapa.ino, and what a motor makes of it", href: "https://github.com/fh1m/E-Bhapa", lines: [
    [" ", "void adjustMotorSpeed(int leftSpeed, int rightSpeed) {"], ["-", "  motor1.setSpeed(leftSpeed);"], [" ", ""], ["=", "ask for -255, get 1"], ["=", "ask for -200, get 56"], ["=", "ask for -150, get 106"]],
    look: "My side says <code>int</code>, which can be negative. The library’s side can’t. So the harder you ask it to reverse, the more slowly it goes forwards." },
  "one-device-one-turn": { file: "hailo.py", href: A("35bf33b"), lines: [
    ["-", "self._target = VDevice()"], ["+", "def _shared_device():"], ["+", "    global _DEVICE"], ["+", "    if _DEVICE is None:"], ["+", "        _DEVICE = VDevice()"], ["+", "    return _DEVICE"]],
    look: "Each camera used to open the chip for itself. That’s fine, for the first camera." },
};
