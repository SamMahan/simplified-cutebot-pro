//% icon="\uf48b"
namespace MicroBot {
  export enum TurnDirection {
    left = CutebotProTurn.Left,
    right = CutebotProTurn.Right,
  }

  export enum HeadlightSelection {
    left = 0,
    right = 1,
    both = 3,
  }

  export enum ForwardBackward {
    forward = CutebotProOrientation.Advance,
    backward = CutebotProOrientation.Retreat,
  }

  export enum TurnType {
    pivot = 0,
    zero = 1,
  }

  export enum Wheels {
    left = 1,
    right = 2,
    all = 3,
  }
  /*
   * sets the sonarDistance variable to the distance from any object
   * the sonar can see
   * detects out to 500 cm
   */
  //% block="get sonar distance %unit"
  //% blockSetVariable=sonarDistance
  export function setSonarDistance(
    unit: SonarUnit,
    maxCmDistance = 500,
  ): number {
    return CutebotPro.ultrasonic(unit, maxCmDistance);
  }
  /*
   ***********************************************************
   * MOVEMENT GROUP
   ***********************************************************
   */
  /**
   * moves the cutebot forward or backward when given a positive or negative distance.
   */
  //% group="Movement"
  //% block="go %distance %distanceUnit %direction at %speed %speedUnit"
  //% speed.min=1 speed.max=100
  //% inlineInputMode=inline
  export function move(
    distance: number,
    distanceUnit: CutebotProDistanceUnits,
    direction: ForwardBackward,
    speed: number,
    speedUnit: CutebotProSpeedUnits,
  ): void {
    const orientation =
      speed >= 0
        ? CutebotProOrientation.Advance
        : CutebotProOrientation.Retreat;
    const translatedDirection =
      direction === ForwardBackward.backward
        ? CutebotProOrientation.Retreat
        : CutebotProOrientation.Advance;

    // since distanceSpeedRunning can only accept a distance of 255 or lower
    // we break commands into segments
    const leftoverDistance = distance % 255;
    const maxDistanceSegments = Math.floor(distance / 255);
    // keep running the bot at speed;
    for (let index = 0; index < maxDistanceSegments; index++) {
      CutebotPro.distanceSpeedRunning(
        speed,
        speedUnit,
        translatedDirection,
        255,
        distanceUnit,
      );
    }
    if (leftoverDistance == 0) return;
    // cover the rest of the distance.
    CutebotPro.distanceSpeedRunning(
      speed,
      speedUnit,
      translatedDirection,
      leftoverDistance,
      distanceUnit,
    );
  }
  /**
   * turns the bot left or right.
   * @param turnType Pivot stops the wheel on the turning side completely, zero turn has the wheels rotate in opposite directions to reach the required angle.
   * @param degrees
   * @param direction
   */
  //% group="Movement"
  //% block="%turnType turn %degrees degrees %direction"
  //% degrees.min=1 degrees.max=360
  export function turn(
    turnType: TurnType,
    degrees: number,
    direction: TurnDirection,
  ): void {
    if (turnType === TurnType.pivot) {
      pivotTurn(direction, degrees);
    } else {
      zeroTurn(direction, degrees);
    }
  }

  /*
   * immediately stops both wheels
   */
  //% group="Movement"
  //% block="stop"
  export function stop() {
    CutebotPro.stopImmediately(CutebotProMotors.ALL);
  }
  /*
   ***********************************************************
   * ACCESSORIES GROUP
   ***********************************************************
   */

  /**
   * sets color for one or both headlights
   */
  //% group="Accessories"
  //% block="set %headlightSelection headlight(s) to red:%red green:%green blue:%blue"
  //% red.min=0 red.max=255
  //% green.min=0 green.max=255
  //% blue.min=0 blue.max=255
  export function setHeadlights(
    headlightSelection: HeadlightSelection,
    red: number,
    green: number,
    blue: number,
  ) {
    let translatedHeadlight =
      translateCustomHeadlightToCutebot(headlightSelection);
    CutebotPro.singleHeadlights(translatedHeadlight, red, green, blue);
  }

  //% group="Accessories"
  //% block="turn off %headlightSelection headlight(s)"
  export function turnOffHeadlights(headlightSelection: HeadlightSelection) {
    let translatedHeadlight2 =
      translateCustomHeadlightToCutebot(headlightSelection);
    CutebotPro.singleHeadlights(translatedHeadlight2, 0, 0, 0);
  }
  /*
   ***********************************************************
   * UTILITIES
   ***********************************************************
   */
  /**
   * utility function that pauses the program
   * @param ms milliseconds to pause the program. 1 second = 1000 ms
   */
  //% group="Utilities"
  //% block="pause %ms ms"
  //% ms.min=1
  export function pause(ms: number) {
    basic.pause(ms);
  }

  /*
   ***********************************************************
   * CODE UTILITIES
   ***********************************************************
   */
  function translateCustomHeadlightToCutebot(
    headlightSelection: HeadlightSelection,
  ) {
    let translatedHeadlight3: CutebotProRGBLight;
    switch (headlightSelection) {
      case HeadlightSelection.left:
        translatedHeadlight3 = CutebotProRGBLight.RGBL;
      case HeadlightSelection.right:
        translatedHeadlight3 = CutebotProRGBLight.RGBR;
      default:
        translatedHeadlight3 = CutebotProRGBLight.RGBA;
    }
    return translatedHeadlight3;
  }

  function zeroTurn(direction: TurnDirection, degrees: number) {
    const cutebotTurn: CutebotProTurn =
      direction === TurnDirection.left
        ? CutebotProTurn.LeftInPlace
        : CutebotProTurn.RightInPlace;
    CutebotPro.trolleySteering(cutebotTurn, degrees);
  }

  function pivotTurn(direction: TurnDirection, degrees: number) {
    const cutebotTurn2: CutebotProTurn =
      direction === TurnDirection.left
        ? CutebotProTurn.Left
        : CutebotProTurn.Right;
    CutebotPro.trolleySteering(cutebotTurn2, degrees);
  }
}
