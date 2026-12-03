enum CutebotProPIN {
  P0 = 3,
  P1 = 2,
  P2 = 1,
  P8 = 18,
  //P9 = 10,
  P12 = 20,
  P13 = 23,
  P14 = 22,
  P15 = 21,
}

enum CutebotProWheel {
  //%block-deprecated="left wheel"
  LeftWheel = 1,
  //%block-deprecated="right wheel"
  RightWheel = 2,
  //%block-deprecated="all wheel"
  AllWheel = 3,
}

enum CutebotProMotors {
  //% block-deprecated="left wheel"
  M1 = 1,
  //% block-deprecated="right wheel"
  M2 = 2,
  //% block-deprecated="all wheel"
  ALL = 3,
}

enum CutebotProMotors1 {
  //% block-deprecated="left wheel"
  M1 = 1,
  //% block-deprecated="right wheel"
  M2 = 2,
}

enum CutebotProDir {
  //% block-deprecated="rotate forward"
  CW = 1,
  //% block-deprecated="backward"
  CCW = 2,
}

enum CutebotProServoIndex {
  //% block-deprecated="S1"
  S1 = 1,
  //% block-deprecated="S2"
  S2 = 2,
  //% block-deprecated="S3"
  S3 = 3,
  //% block-deprecated="S4"
  S4 = 4,
}

enum CutebotProRGBLight {
  //%block-deprecated="left RGB"
  RGBL = 2,
  //%block-deprecated="right RGB"
  RGBR = 1,
  //%block-deprecated="all RGB lights"
  RGBA = 3,
}

enum CutebotProPatrol {
  //% block-deprecated="L1"
  L1 = 1,
  //%block-deprecated="L2"
  L2 = 2,
  //%block-deprecated="L3"
  L3 = 5,
  //%block-deprecated="R1"
  R1 = 3,
  //%block-deprecated="R2"
  R2 = 4,
  //%block-deprecated="R3"
  R3 = 6,
}

enum CutebotProPID {
  OFF = 0,
  ON = 1,
}

enum CutebotProDistanceUnits {
  //%block-deprecated="cm"
  Cm = 0,
  //%block-deprecated="inch"
  Ft = 1,
}

enum CutebotProAngleUnits {
  //%block-deprecated="angle"
  Angle = 0,
  //%block-deprecated="circle"
  Circle = 1,
}

enum CutebotProOrientation {
  //%block-deprecated="forward"
  Advance = 1,
  //%block-deprecated="reverse"
  Retreat = 0,
}

enum CutebotProSpeedUnits {
  //%block-deprecated="cm/s"
  Cms = 0,
  //%block-deprecated="inch/s"
  Ins = 1,
}

enum CutebotProTurn {
  //%block-deprecated="turn left"
  Left = 0,
  //%block-deprecated="turn right"
  Right = 1,
  //%block-deprecated="turn left at place"
  LeftInPlace = 2,
  //%block-deprecated="turn right at place"
  RightInPlace = 3,
}

enum CutebotProAngle {
  //%block-deprecated="45°"
  Angle45 = 45,
  //%block-deprecated="90°"
  Angle90 = 90,
  //%block-deprecated="135°"
  Angle135 = 135,
  //%block-deprecated="180°"
  Angle180 = 180,
}

enum TrackbitStateType {
  //% block-deprecated="◌ ◌ ◌ ◌"
  Tracking_State_0 = 0,
  //% block-deprecated="◌ ● ● ◌"
  Tracking_State_1 = 6,
  //% block-deprecated="◌ ◌ ● ◌"
  Tracking_State_2 = 4,
  //% block-deprecated="◌ ● ◌ ◌"
  Tracking_State_3 = 2,

  //% block-deprecated="● ◌ ◌ ●"
  Tracking_State_4 = 9,
  //% block-deprecated="● ● ● ●"
  Tracking_State_5 = 15,
  //% block-deprecated="● ◌ ● ●"
  Tracking_State_6 = 13,
  //% block-deprecated="● ● ◌ ●"
  Tracking_State_7 = 11,

  //% block-deprecated="● ◌ ◌ ◌"
  Tracking_State_8 = 1,
  //% block-deprecated="● ● ● ◌"
  Tracking_State_9 = 7,
  //% block-deprecated="● ◌ ● ◌"
  Tracking_State_10 = 5,
  //% block-deprecated="● ● ◌ ◌"
  Tracking_State_11 = 3,

  //% block-deprecated="◌ ◌ ◌ ●"
  Tracking_State_12 = 8,
  //% block-deprecated="◌ ● ● ●"
  Tracking_State_13 = 14,
  //% block-deprecated="◌ ◌ ● ●"
  Tracking_State_14 = 12,
  //% block-deprecated="◌ ● ◌ ●"
  Tracking_State_15 = 10,
}

enum TrackbitType {
  //% block-deprecated="◌"
  State_0 = 0,
  //% block-deprecated="●"
  State_1 = 1,
}
enum TrackbitChannel {
  //% block-deprecated="1"
  One = 1,
  //% block-deprecated="2"
  Two = 2,
  //% block-deprecated="3"
  Three = 3,
  //% block-deprecated="4"
  Four = 4,
}

enum ServoType {
  //% block-deprecated="180°"
  Servo180 = 1,
  //% block-deprecated="270°"
  Servo270 = 2,
  //% block-deprecated="360°"
  Servo360 = 3,
}

enum SonarUnit {
  //% block-deprecated="cm"
  Centimeters,
  //% block-deprecated="inches"
  Inches,
}

enum CutbotProIRButtons {
  //% block-deprecated="off"
  Off = 1,
  //% block-deprecated="menu"
  Menu = 2,
  //% block-deprecated="up"
  Up = 5,
  //% block-deprecated="left"
  Left = 8,
  //% block-deprecated="right"
  Right = 10,
  //% block-deprecated="down"
  Down = 13,
  //% block-deprecated="ok"
  OK = 9,
  //% block-deprecated="plus"
  Plus = 4,
  //% block-deprecated="minus"
  Minus = 12,
  //% block-deprecated="back"
  Back = 6,
  //% block-deprecated="0"
  Zero = 14,
  //% block-deprecated="1"
  One = 16,
  //% block-deprecated="2"
  Two = 17,
  //% block-deprecated="3"
  Three = 18,
  //% block-deprecated="4"
  Four = 20,
  //% block-deprecated="5"
  Five = 21,
  //% block-deprecated="6"
  Six = 22,
  //% block-deprecated="7"
  Seven = 24,
  //% block-deprecated="8"
  Eight = 25,
  //% block-deprecated="9"
  Nine = 26,
}

let IR_Val = 0;
let _initEvents = true;
let PidUseFlag = 0;
let blocklength = 0;
let distanceUnitsFlag = 0;
let fourWayStateValue = 0;
let pulseCntL = 0;
let pulseCntR = 0;

namespace CutebotPro {
  /**
   * PWM control the car to travel at a specific speed
   */
  export function pwmCruiseControl(speedL: number, speedR: number): void {
    if (readHardVersion() == 2) {
      cutebotProV2.motorControl(2, speedL, speedR);
    } else {
      cutebotProV1.pwmCruiseControl(speedL, speedR);
    }
  }

  /**
   * full speed forward
   */
  export function fullSpeedAhead(): void {
    if (readHardVersion() == 2) {
      cutebotProV2.motorControl(2, 100, 100);
    } else {
      cutebotProV1.fullSpeedAhead();
    }
  }

  /**
   * full speed reverse
   */
  export function fullAstern(): void {
    if (readHardVersion() == 2) {
      cutebotProV2.motorControl(2, -100, -100);
    } else {
      cutebotProV1.fullAstern();
    }
  }

  /**
   * stop immediately
   */
  export function stopImmediately(wheel: CutebotProMotors): void {
    if (readHardVersion() == 2) {
      cutebotProV2.motorControl(wheel - 1, 0, 0);
    } else {
      cutebotProV1.stopImmediately(wheel);
    }
  }

  /**
   * read motor speed
   */
  export function readSpeed(
    motor: CutebotProMotors1,
    speedUnits: CutebotProSpeedUnits,
  ): number {
    if (readHardVersion() == 2) {
      return cutebotProV2.readSpeed(motor - 1, speedUnits);
    } else {
      return cutebotProV1.readSpeed(motor, speedUnits);
    }
  }

  /**
   * 获取编码电机的脉冲数
   */
  export function pulseNumber(): void {
    cutebotProV1.pulseNumber();
  }

  /**
   * obtain the number of pulses produced by the coded motor on both sides of the wheel
   */
  export function readPulsenumberTest(motor: CutebotProMotors1): number {
    return cutebotProV1.readPulsenumberTest(motor);
  }

  /**
   * get the rotation degrees of wheel
   */
  export function readDistance(motor: CutebotProMotors1): number {
    if (readHardVersion() == 2) {
      return cutebotProV2.readDistance(motor - 1);
    } else {
      return cutebotProV1.readDistance(motor);
    }
  }

  /**
   * clear the rotation degrees of wheel
   */
  export function clearWheelTurn(motor: CutebotProMotors1): void {
    if (readHardVersion() == 2) {
      cutebotProV2.clearWheelTurn(motor - 1);
    } else {
      cutebotProV1.clearWheelTurn(motor);
    }
  }

  /**
   * select a headlights and set the RGB color.
   * @param R R color value of RGB color
   * @param G G color value of RGB color
   * @param B B color value of RGB color
   */
  export function singleHeadlights(
    light: CutebotProRGBLight,
    r: number,
    g: number,
    b: number,
  ): void {
    if (readHardVersion() == 2) {
      let arr = [1, 0, 2];
      cutebotProV2.singleHeadlights(arr[light - 1], r, g, b);
    } else {
      cutebotProV1.singleHeadlights(light, r, g, b);
    }
  }

  /**
   * set LED headlights.
   */
  export function colorLight(light: CutebotProRGBLight, color: number) {
    if (readHardVersion() == 2) {
      let arr = [1, 0, 2];
      cutebotProV2.colorLight(arr[light - 1], color);
    } else {
      cutebotProV1.colorLight(light, color);
    }
  }

  /**
   * turn off all the LED lights
   */
  export function turnOffAllHeadlights(): void {
    if (readHardVersion() == 2) {
      cutebotProV2.turnOffAllHeadlights();
    } else {
      cutebotProV1.turnOffAllHeadlights();
    }
  }

  /**
   * get a status value of the 4-way line following sensor
   */
  export function trackbitStateValue() {
    if (readHardVersion() == 2) {
      cutebotProV2.trackbitStateValue();
    } else {
      cutebotProV1.trackbitStateValue();
    }
  }

  /**
   * 4-way line following sensor offset
   */
  export function getOffset(): number {
    if (readHardVersion() == 2) {
      return cutebotProV2.getOffset();
    } else {
      return cutebotProV1.getOffset();
    }
  }

  /**
   * get Grayscale Sensor State
   */
  export function getGrayscaleSensorState(state: TrackbitStateType): boolean {
    if (readHardVersion() == 2) {
      return cutebotProV2.getGrayscaleSensorState(state);
    } else {
      return cutebotProV1.getGrayscaleSensorState(state);
    }
  }

  /**
   * check whether the channel is online
   */
  export function trackbitChannelState(
    channel: TrackbitChannel,
    state: TrackbitType,
  ): boolean {
    if (readHardVersion() == 2) {
      return cutebotProV2.trackbitChannelState(channel - 1, state);
    } else {
      return cutebotProV1.trackbitChannelState(channel, state);
    }
  }

  /**
   * get gray value.The range is from 0 to 255.
   */
  export function trackbitgetGray(channel: TrackbitChannel): number {
    if (readHardVersion() == 2) {
      return cutebotProV2.trackbitgetGray(channel - 1);
    } else {
      return cutebotProV1.trackbitgetGray(channel);
    }
  }

  /**
   * cars can extend the ultrasonic function to prevent collisions and other functions..
   * @param Sonarunit two states of ultrasonic module
   */
  export function ultrasonic(unit: SonarUnit, maxCmDistance = 500): number {
    return cutebotProV1.ultrasonic(unit, maxCmDistance);
  }

  /**
   * control the car to travel at a specific speed (speed.min=20cm/s speed.max=50cm/s)
   */
  export function cruiseControl(
    speedL: number,
    speedR: number,
    speedUnits: CutebotProSpeedUnits,
  ): void {
    if (readHardVersion() == 2) {
      cutebotProV2.pidSpeedControl(speedL, speedR, speedUnits);
    } else {
      cutebotProV1.cruiseControl(speedL, speedR, speedUnits);
    }
  }

  /**
   * set the car to travel a specific distance(distance.max=255cm, distance.min=0cm)
   */
  export function distanceRunning(
    orientation: CutebotProOrientation,
    distance: number,
    distanceUnits: CutebotProDistanceUnits,
  ): void {
    if (readHardVersion() == 2) {
      cutebotProV2.pidRunDistance(orientation ? 0 : 1, distance, distanceUnits);
    } else {
      cutebotProV1.distanceRunning(orientation, distance, distanceUnits);
    }
  }

  /**
   * set the car to travel a specific distance(distance.max=255cm, distance.min=0cm)
   */
  export function distanceSpeedRunning(
    speed: number,
    unitspeed: CutebotProSpeedUnits,
    orientation: CutebotProOrientation,
    distance: number,
    distanceUnits: CutebotProDistanceUnits,
  ): void {
    if (readHardVersion() == 2) {
      cutebotProV2.pidSpeedRunDistance(
        speed,
        unitspeed,
        orientation ? 0 : 1,
        distance,
        distanceUnits,
      );
    }
  }

  /**
   *
   */
  export function angleRunning(
    orientation: CutebotProWheel,
    angle: number,
    angleUnits: CutebotProAngleUnits,
  ): void {
    if (readHardVersion() == 2) {
      cutebotProV2.pidRunAngle(orientation - 1, angle, angleUnits);
    } else {
      cutebotProV1.angleRunning(orientation, angle, angleUnits);
    }
  }

  /**
   *
   */
  export function angleSpeedRunning(
    orientation: CutebotProWheel,
    speed: number,
    angle: number,
    angleUnits: CutebotProAngleUnits,
  ): void {
    if (readHardVersion() == 2) {
      cutebotProV2.pidSpeedRunAngle(speed, orientation - 1, angle, angleUnits);
    }
  }

  /**
   * set block length
   */
  export function setBlockCnt(
    length: number,
    distanceUnits: CutebotProDistanceUnits,
  ): void {
    if (readHardVersion() == 2) {
      cutebotProV2.pidBlockSet(length, distanceUnits);
    } else {
      cutebotProV1.setBlockCnt(length, distanceUnits);
    }
  }

  /**
   * run a specific number of block
   */
  export function runBlockCnt(cnt: number): void {
    if (readHardVersion() == 2) {
      cutebotProV2.pidRunBlock(cnt);
    } else {
      cutebotProV1.runBlockCnt(cnt);
    }
  }

  /**
   * set the trolley to rotate at a specific Angle
   * @param angle set the angle unit
   */
  export function trolleySteering(turn: CutebotProTurn, angle: number): void {
    if (readHardVersion() == 2) {
      cutebotProV2.pidRunSteering(turn, angle);
    } else {
      cutebotProV1.trolleySteering(turn, angle);
    }
  }

  /**
   * set the trolley to rotate at a specific Angle
   * @param angle set the angle unit
   */
  export function trolleySpeedSteering(
    speed: number,
    turn: CutebotProTurn,
    angle: number,
  ): void {
    if (readHardVersion() == 2) {
      cutebotProV2.pidSpeedRunSteering(speed, turn, angle);
    }
  }

  //% shim=IRV2::irCode
  function irCode(): number {
    return 0;
  }

  export function irCallback(handler: (code: number) => void) {
    cutebotProV1.irCallback(handler);
  }

  /**
   * get IR value
   */
  export function irButton(Button: CutbotProIRButtons): boolean {
    return cutebotProV1.irButton(Button);
  }

  /**
   * servo control module
   */
  export function extendServoControl(
    servotype: ServoType,
    index: CutebotProServoIndex,
    angle: number,
  ): void {
    if (readHardVersion() == 2) {
      cutebotProV2.extendServoControl(servotype, index, angle);
    } else {
      cutebotProV1.extendServoControl(servotype, index, angle);
    }
  }

  /**
   * continuous servo control
   */
  export function continuousServoControl(
    index: CutebotProServoIndex,
    speed: number,
  ): void {
    if (readHardVersion() == 2) {
      cutebotProV2.continuousServoControl(index, speed);
    } else {
      cutebotProV1.continuousServoControl(index, speed);
    }
  }

  /**
   * motor control module
   */
  export function extendMotorControl(speed: number): void {
    if (readHardVersion() == 2) {
      cutebotProV2.extendMotorControl(speed);
    } else {
      cutebotProV1.extendMotorControl(speed);
    }
  }

  /**
   * extend motor stop
   */
  export function extendMotorStop(): void {
    if (readHardVersion() == 2) {
      cutebotProV2.extendMotorStop();
    } else {
      cutebotProV1.extendMotorStop();
    }
  }

  /**
   * read version number
   */
  export function readVersions(): string {
    if (readHardVersion() == 2) {
      return cutebotProV2.readVersions();
    } else {
      return cutebotProV1.readVersions();
    }
  }

  let version = -1;
  export function readHardVersion(): number {
    if (version == -1) {
      let i2cBuffer = pins.createBuffer(7);
      i2cBuffer[0] = 0x99;
      i2cBuffer[1] = 0x15;
      i2cBuffer[2] = 0x01;
      i2cBuffer[3] = 0x00;
      i2cBuffer[4] = 0x00;
      i2cBuffer[5] = 0x00;
      i2cBuffer[6] = 0x88;
      pins.i2cWriteBuffer(0x10, i2cBuffer);
      //cutebotProV2.i2cCommandSend(0xA0, [0x00])
      version = pins.i2cReadNumber(0x10, NumberFormat.UInt8LE, false);
      if (version != 1) {
        version = 2;
      }
    }
    return version;
    // return 2;
  }

  /******************************************************************************************************
   * 可修改延时函数，默认为500毫秒
   * 增大可增加pid控制延时，可优化行动后停顿过长等
   * 减少（负数）可减少pid控制延时，可优化行动后停顿过短等
   * 单位为毫秒MS
   ******************************************************************************************************/
  export function setbause() {
    cutebotProV2.setbause(500);
  }
}
