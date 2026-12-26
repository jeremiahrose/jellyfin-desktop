(() => {
    const EIGHTBITDO_ULTIMATE_IN_X_MODE = /Vendor: 2dc8 Product: 3106/;
    const BUTTON_PRESSED_THRESHOLD = 30 / 255;

    const buttonWithValue = (value) => {
        const pressed = value > BUTTON_PRESSED_THRESHOLD;
        return { pressed, touched: value > 0, value };
    };

    const buttonFromTriggerAxis = (axisValue) => buttonWithValue((axisValue + 1) / 2);
    const buttonFromDpadAxis = (axisValueTowardsButton) => buttonWithValue(Math.max(axisValueTowardsButton, 0));

    function gamepadInStandardLayout(gamepad) {
        const [a, b, x, y, leftShoulder, rightShoulder, select, start, home, leftStickClick, rightStickClick] = gamepad.buttons;
        const [leftStickX, leftStickY, leftTrigger, rightStickX, rightStickY, rightTrigger, dpadX, dpadY] = gamepad.axes;

        return {
            id: gamepad.id,
            index: gamepad.index,
            connected: gamepad.connected,
            timestamp: gamepad.timestamp,
            vibrationActuator: gamepad.vibrationActuator,
            mapping: 'standard',
            axes: [leftStickX, leftStickY, rightStickX, rightStickY],
            buttons: [
                a, b, x, y,
                leftShoulder, rightShoulder,
                buttonFromTriggerAxis(leftTrigger), buttonFromTriggerAxis(rightTrigger),
                select, start,
                leftStickClick, rightStickClick,
                buttonFromDpadAxis(-dpadY), buttonFromDpadAxis(dpadY),
                buttonFromDpadAxis(-dpadX), buttonFromDpadAxis(dpadX),
                home
            ]
        };
    }

    const isUnrecognisedByWebEngine = (gamepad) =>
        gamepad !== null && gamepad.mapping === '' && EIGHTBITDO_ULTIMATE_IN_X_MODE.test(gamepad.id);

    const getGamepadsFromWebEngine = navigator.getGamepads.bind(navigator);
    navigator.getGamepads = () => Array.from(getGamepadsFromWebEngine(), (gamepad) =>
        isUnrecognisedByWebEngine(gamepad) ? gamepadInStandardLayout(gamepad) : gamepad);
})();
