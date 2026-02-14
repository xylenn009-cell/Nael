const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const colors = {
    reset: "\x1b[0m",
    red: "\x1b[31m",
    green: "\x1b[32m",
    yellow: "\x1b[33m",
    blue: "\x1b[34m",
    magenta: "\x1b[35m",
    cyan: "\x1b[36m",
    white: "\x1b[37m",
    bold: "\x1b[1m",
    italic: "\x1b[3m"
};

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// --- SETTING DATA DI SINI ---
const correctPassword = "07012010"; 
const myName = "Nabil"; // GANTI NAMA LO DI SINI

async function typingEffect(text, color = colors.white, speed = 40) {
    for (const char of text) {
        process.stdout.write(color + char);
        await sleep(speed);
    }
    process.stdout.write(colors.reset + "\n");
}

// Fungsi Sensor Nama dengan Efek Glitch Permanen
async function glitchNameAnim(name) {
    if (name.length <= 2) return name;
    const first = name[0];
    const last = name[name.length - 1];
    const chars = "!@#$%^&*()_+-=[]{}|<>?";
    
    // Animasi bergetar
    for (let i = 0; i < 12; i++) {
        let middle = "";
        for (let j = 0; j < name.length - 2; j++) {
            middle += chars[Math.floor(Math.random() * chars.length)];
        }
        // Gunakan \r untuk menimpa baris yang sama selama animasi
        process.stdout.write(`\r${colors.italic}${colors.cyan}[Core]: Semua sistem normal, tapi detak jantung ${first}${colors.red}${middle}${colors.reset}${colors.cyan}${last} tidak beraturan...${colors.reset}`);
        await sleep(60);
    }
    // CETAK PERMANEN: Baris terakhir dicetak tanpa \r dan ditambah \n
    process.stdout.write("\n"); 
}

async function glitchEffect() {
    const chars = "X01X01X_ERR_VALENTINE_FOUND_X01X01X";
    for (let i = 0; i < 15; i++) {
        let randomTxt = "";
        for(let j=0; j<20; j++) randomTxt += chars[Math.floor(Math.random() * chars.length)];
        process.stdout.write("\r" + colors.red + colors.bold + "[ GLITCH ]: " + randomTxt + colors.reset);
        await sleep(50);
    }
    process.stdout.write("\n");
}

async function drawHDHeart() {
    const heart = [
        "      ♥♥♥♥♥          ♥♥♥♥♥      ",
        "   ♥♥♥♥♥♥♥♥♥♥♥    ♥♥♥♥♥♥♥♥♥♥♥   ",
        " ♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥ ♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥",
        "♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥",
        "♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥",
        "  ♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥  ",
        "    ♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥    ",
        "      ♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥      ",
        "        ♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥♥        ",
        "          ♥♥♥♥♥♥♥♥♥♥♥♥♥          ",
        "            ♥♥♥♥♥♥♥♥♥            ",
        "              ♥♥♥♥♥              ",
        "                ♥                "
    ];
    for (let line of heart) {
        console.log(colors.red + colors.bold + line + colors.reset);
        await sleep(70);
    }
}

async function systemLog(msg, type = "INFO") {
    const timestamp = new Date().toLocaleTimeString();
    console.log(`${colors.white}[${timestamp}] ${colors.blue}[${type}] ${colors.reset}${msg}`);
    await sleep(400);
}

async function main() {
    console.clear();
    await glitchEffect();
    console.log("");

    await systemLog("Initializing Valentine's Core Framework...", "BOOT");
    await systemLog("Scanning heart-rate sensors...", "SCAN");
    await systemLog("Establishing secure connection to soul.db...", "LINK");
    await sleep(1000);
    
    console.log("\n" + colors.cyan + "--- [ AUTHENTICATION REQUIRED ] ---" + colors.reset);
    
    rl.question(colors.bold + "Identify yourself (Input Name): " + colors.green, async (name) => {
        if (name.length < 2) {
            console.log(colors.red + "ERROR: Identity unverified.");
            process.exit();
        }

        rl.question(colors.bold + "Enter Private Key (Password): " + colors.yellow, async (pass) => {
            console.log(colors.reset + "\nValidating credentials for: " + colors.cyan + name + "...");
            await sleep(1500);

            if (pass !== correctPassword) {
                console.log("\n" + colors.red + colors.bold + "!!! ACCESS DENIED !!!");
                await typingEffect(`Password salah, coba tanya lagi sama bestfriend mu ya! :)`, colors.white, 50);
                process.exit();
            }

            console.clear();
            await drawHDHeart();
            console.log("");

            await typingEffect(`> Access Granted. Hello, ${name}.`, colors.cyan, 80);
            await sleep(800);
            
            await typingEffect("\nDi dalam sistem ini, ribuan logika berjalan setiap detiknya.", colors.white, 50);
            await typingEffect("Ada jutaan baris kode yang mencoba menjelaskan dunia.", colors.white, 50);
            await typingEffect("Tapi hari ini, aku menemukan satu 'Exception' yang tidak bisa di-handle.", colors.magenta, 60);
            await sleep(1000);

            await typingEffect("\nException itu adalah kamu.", colors.red + colors.bold, 80);
            await typingEffect("Kamu adalah core dari setiap instruksi yang aku jalankan.", colors.white, 50);
            await typingEffect("Input paling manis yang pernah diterima oleh memori ini.", colors.white, 50);
            await sleep(1000);

            console.log("\n" + colors.yellow + "--------------------------------------------------");
            await typingEffect("STATUS: Permanently Encrypted in My Heart.", colors.green + colors.bold, 40);
            await typingEffect("Happy Valentine's Day, Sayang. ❤️", colors.red + colors.bold, 100);
            console.log(colors.yellow + "--------------------------------------------------\n" + colors.reset);

            // BAGIAN SENSOR PERMANEN
            await glitchNameAnim(myName);
            await sleep(500);
            
            rl.question(colors.bold + "[System]: Stay with me forever? (y/n): " + colors.green, async (answer) => {
                const choice = answer.toLowerCase();

                if (choice === 'n') {
                    await typingEffect("\n[System]: Shutdown initiated. Closing connection...", colors.red, 50);
                    await sleep(1000);
                    process.exit();
                } else if (choice === 'y') {
                    console.clear();
                    await drawHDHeart();
                    console.log("");
                    await typingEffect(`[System]: Recording response from ${name}...`, colors.green, 60);
                    await sleep(1000);
                    
                    await typingEffect("\nSebenarnya...", colors.white, 100);
                    await typingEffect("Aku masih deg degan banget nulis script ini buat kamu.", colors.italic + colors.white, 60);
                    await typingEffect("Rasanya kyk lgi nunggu hasil compile project besar yang takut banyak bug nya.", colors.white, 60);
                    await sleep(800);
                    
                    await typingEffect("\nAku mungkin belum sesempurna algoritma yang aku buat,", colors.magenta, 50);
                    await typingEffect("Tapi aku janji bakal terus belajar buat jadi 'versi terbaik' buat kamu.", colors.magenta, 50);
                    await sleep(1000);
                    
                    await typingEffect("\nBisa tunggu aku sebentar lagi sampai aku benar-benar yakin ingin bersama kamu selamanya?", colors.cyan + colors.bold, 70);
                    await typingEffect("\n[Core]: Waiting for your patience... ❤️", colors.red + colors.bold, 80);
                } else {
                    await typingEffect("\n[System]: Unknown input. But I'll take that as a maybe. ❤️", colors.yellow, 60);
                }

                console.log("\n" + colors.white + "Press CTRL+C to close this terminal session.");
                rl.close();
            });
        });
    });
}

main();
