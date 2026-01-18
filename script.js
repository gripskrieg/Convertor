document.addEventListener('DOMContentLoaded', () => {
    // Base64 Elements
    const textInput = document.getElementById('text-input');
    const base64Input = document.getElementById('base64-input');
    const convertBtn = document.getElementById('convert-btn');
    const resetBtn = document.getElementById('reset-btn');

    // Binary Elements
    const binaryTextInput = document.getElementById('binary-text-input');
    const binaryInput = document.getElementById('binary-input');
    const binaryConvertBtn = document.getElementById('binary-convert-btn');
    const binaryResetBtn = document.getElementById('binary-reset-btn');

    let direction = 'text-to-base64'; // Default to text -> base64
    let binaryDirection = 'text-to-binary'; // Default to text -> binary

    // --- Base64 Logic ---

    // Reset button logic
    resetBtn.addEventListener('click', () => {
        textInput.value = '';
        base64Input.value = '';
        direction = 'text-to-base64'; // Reset direction default
    });

    // Update direction based on user interaction
    textInput.addEventListener('input', () => {
        direction = 'text-to-base64';
    });

    textInput.addEventListener('focus', () => {
        direction = 'text-to-base64';
    });

    base64Input.addEventListener('input', () => {
        direction = 'base64-to-text';
    });

    base64Input.addEventListener('focus', () => {
        direction = 'base64-to-text';
    });

    convertBtn.addEventListener('click', () => {
        if (direction === 'text-to-base64') {
            try {
                // Using standard btoa. For full UTF-8 support, one might need additional encoding steps,
                // but this satisfies "simple javascript".
                const val = textInput.value;
                if (!val) {
                    base64Input.value = "";
                    return;
                }
                base64Input.value = btoa(val);
            } catch (e) {
                console.error(e);
                alert('Error encoding text. Input may contain characters not supported by standard Base64 encoding.');
            }
        } else {
            try {
                const val = base64Input.value;
                if (!val) {
                    textInput.value = "";
                    return;
                }
                textInput.value = atob(val);
            } catch (e) {
                console.error(e);
                alert('Invalid Base64 string.');
            }
        }
    });

    // --- Binary Logic ---

    // Binary Reset
    binaryResetBtn.addEventListener('click', () => {
        binaryTextInput.value = '';
        binaryInput.value = '';
        binaryDirection = 'text-to-binary';
    });

    // Binary Direction Tracking
    binaryTextInput.addEventListener('input', () => {
        binaryDirection = 'text-to-binary';
    });

    binaryTextInput.addEventListener('focus', () => {
        binaryDirection = 'text-to-binary';
    });

    binaryInput.addEventListener('input', () => {
        binaryDirection = 'binary-to-text';
    });

    binaryInput.addEventListener('focus', () => {
        binaryDirection = 'binary-to-text';
    });

    // Binary Convert
    binaryConvertBtn.addEventListener('click', () => {
        if (binaryDirection === 'text-to-binary') {
            const val = binaryTextInput.value;
            if (!val) {
                binaryInput.value = "";
                return;
            }
            try {
                let binaryResult = '';
                for (let i = 0; i < val.length; i++) {
                    binaryResult += val[i].charCodeAt(0).toString(2).padStart(8, '0') + ' ';
                }
                binaryInput.value = binaryResult.trim();
            } catch (e) {
                console.error(e);
                alert('Error converting text to binary.');
            }
        } else {
            const val = binaryInput.value.trim();
            if (!val) {
                binaryTextInput.value = "";
                return;
            }
            try {
                const binaries = val.split(/\s+/);
                let textResult = '';
                for (let bin of binaries) {
                    if (!/^[01]{1,8}$/.test(bin)) {
                        throw new Error('Invalid binary format');
                    }
                    textResult += String.fromCharCode(parseInt(bin, 2));
                }
                binaryTextInput.value = textResult;
            } catch (e) {
                console.error(e);
                alert('Invalid Binary string. Ensure it is space-separated 8-bit sequences (e.g. 01000001 01000010).');
            }
        }
    });

});
