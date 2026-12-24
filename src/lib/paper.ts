/** Screenshots and charts that were made on white. They're shown dark, everywhere, so they belong to the page. Certificates and drawings of real things stay as they are. */
const PAPER = /(four-leds-|trust-issues-|e-bhapa-three|error_vs|replay_2024|three_seconds|happy-little-trees-learning|iou_vs|ap_vs|training_2023|breakdown|calibrate|pareidolia-rotation|securechat\/(wireshark|stream)|duburi\/pcb|lab\/(config-table|report-run|ue-operator-form)|archive\/sonar-view)/;
export const onPaper = (src: string) => PAPER.test(src);
