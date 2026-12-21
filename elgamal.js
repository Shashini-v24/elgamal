
const p = 467n;
const g = 2n;

const privateKey = 127n;
const publicKey = power(g, privateKey, p);

function elgamalEncryption(message) {

    const encryptedMessage = [];

    for (let i = 0; i < message.length; i++) {

        const M = BigInt(message.charCodeAt(i));

        // Random k for each character (demonstration only)
        const k = BigInt(i + 3);

        const C1 = power(g, k, p);

        const sharedKey = power(publicKey, k, p);

        const C2 = (M * sharedKey) % p;

        encryptedMessage.push({ C1, C2 });
    }

    return encryptedMessage;
}

function elgamalDecryption(encryptedMessage) {

    let decryptedMessage = "";

    for (const cipher of encryptedMessage) {

        const { C1, C2 } = cipher;

        const sharedKey = power(C1, privateKey, p);

        const inverse = power(sharedKey, p - 2n, p);

        const M = (C2 * inverse) % p;

        decryptedMessage += String.fromCharCode(Number(M));
    }

    return decryptedMessage;
}
