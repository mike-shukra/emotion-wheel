const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const shareBtn = document.getElementById("shareBtn");
const languageBtn = document.getElementById("languageBtn");

let emotions = [];
let ui = {};

let rotation = 0;
let scale = 1;

let dragging = false;
let lastAngle = 0;

let centerX = 0;
let centerY = 0;

let currentSecondaryLanguage = "vi";

const browserLanguage =
    navigator.language
    .toLowerCase();

const language =
    browserLanguage.startsWith("vi")
        ? "vi"
        : browserLanguage.startsWith("ru")
            ? "ru"
            : "en";

async function loadData() {

    const response = await fetch("data.json");

    const data = await response.json();

    emotions = data.emotions;
    ui = data.ui;

    shareBtn.textContent =
    ui.share[language];

    languageBtn.textContent =
    currentSecondaryLanguage
        .toUpperCase();

    render();
}

languageBtn.addEventListener(
    "click",
    () => {

    currentSecondaryLanguage =
        currentSecondaryLanguage === "vi"
            ? "ru"
            : "vi";

    languageBtn.textContent =
        currentSecondaryLanguage
            .toUpperCase();
});

function updateCenter() {

    const mobile =
        window.innerWidth < 900
        &&
        window.innerHeight > window.innerWidth;

    if (mobile) {

        // vertical diameter becomes
        // left edge of screen

        centerX = 0;

    } else {

        centerX = window.innerWidth / 2;
    }

    centerY = window.innerHeight / 2;
}

function resize() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    updateCenter();
}

function getMouse(e) {

    return {
        x: e.clientX,
        y: e.clientY
    };
}

canvas.addEventListener("pointerdown", e => {

    dragging = true;

    const pos = getMouse(e);

    lastAngle = Math.atan2(
        pos.y - centerY,
        pos.x - centerX
    );
});

window.addEventListener("pointerup", () => {
    dragging = false;
});

window.addEventListener("pointermove", e => {

    if (!dragging) return;

    const pos = getMouse(e);

    const angle = Math.atan2(
        pos.y - centerY,
        pos.x - centerX
    );

    rotation += angle - lastAngle;

    lastAngle = angle;
});

canvas.addEventListener("wheel", e => {

    e.preventDefault();

    scale += -e.deltaY * 0.001;

    scale = Math.max(0.45, Math.min(3, scale));

    updateCenter();

}, { passive: false });

shareBtn.addEventListener("click", async () => {

    const emotion =
        getSelectedEmotion();

    if (!emotion) return;

    const title =
        "Emotion Wheel";

    const siteUrl =
        "https://mike-shukra.github.io/emotion-wheel/";

    const imageUrl =
        "https://mike-shukra.github.io/emotion-wheel/Images/image.png";

    const text =
`${emotion.en}
${emotion.vi}
${emotion.ru}

${siteUrl}

${imageUrl}`;

    try {

        if (navigator.share) {

            await navigator.share({
                title,
                text,
                url: siteUrl
            });

        } else {

            await navigator.clipboard.writeText(text);

            alert(
                language === "vi"
                    ? "Đã sao chép"
                    : language === "ru"
                        ? "Скопировано"
                        : "Copied to clipboard"
            );
        }

    } catch (err) {

        console.log(err);
    }
});
function render() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.save();

    ctx.translate(centerX, centerY);

    ctx.scale(scale, scale);

    ctx.rotate(rotation);

    const sectorAngle =
        (Math.PI * 2) / emotions.length;

    emotions.forEach((emotion, i) => {

        drawEmotionSector(
            emotion,
            i,
            sectorAngle
        );
    });

    ctx.restore();

    drawFixedFrame();

    requestAnimationFrame(render);
}

function drawEmotionSector(
    emotion,
    index,
    sectorAngle
) {

    const start =
        index * sectorAngle;

    const end =
        start + sectorAngle;

    drawInnerSector(
        emotion,
        start,
        end
    );

    drawChildren(
        emotion,
        start,
        sectorAngle
    );

    drawCenterLabel(
        emotion,
        start,
        end
    );
}

function drawInnerSector(
    emotion,
    start,
    end
) {

    ctx.beginPath();

    ctx.arc(0, 0, 180, start, end);

    ctx.arc(
        0,
        0,
        70,
        end,
        start,
        true
    );

    ctx.closePath();

    ctx.fillStyle = emotion.color;

    ctx.fill();
}

function drawChildren(
    emotion,
    start,
    sectorAngle
) {

    const childAngle =
        sectorAngle / emotion.children.length;

    emotion.children.forEach(
        (child, j) => {

        const cs =
            start + j * childAngle;

        const ce =
            cs + childAngle;

        drawChildSector(
            emotion,
            cs,
            ce
        );

        drawChildText(
            child,
            cs,
            ce
        );
    });
}

function drawChildSector(
    emotion,
    start,
    end
) {

    ctx.beginPath();

    ctx.arc(
        0,
        0,
        300,
        start,
        end
    );

    ctx.arc(
        0,
        0,
        180,
        end,
        start,
        true
    );

    ctx.closePath();

    ctx.fillStyle = emotion.color;

    ctx.globalAlpha = 0.72;

    ctx.fill();

    ctx.globalAlpha = 1;
}

function getSelectedEmotion() {

    let closest = null;

    let closestDistance = Infinity;

    const sectorAngle =
        (Math.PI * 2) / emotions.length;

    emotions.forEach((emotion, i) => {

        const start =
            i * sectorAngle;

        const childAngle =
            sectorAngle
            / emotion.children.length;

        emotion.children.forEach(
            (child, j) => {

            const cs =
                start + j * childAngle;

            const ce =
                cs + childAngle;

            const mid =
                (cs + ce) / 2;

            const normalized =
                ((-rotation % (Math.PI * 2))
                + Math.PI * 2)
                % (Math.PI * 2);

            let adjusted =
                mid - normalized;

            while (adjusted < 0)
                adjusted += Math.PI * 2;

            while (adjusted > Math.PI * 2)
                adjusted -= Math.PI * 2;

            // distance to right horizontal axis

            const dist = Math.min(
                Math.abs(adjusted),
                Math.abs(adjusted - Math.PI * 2)
            );

            if (dist < closestDistance) {

                closestDistance = dist;

                closest = child;
            }
        });
    });

    return closest;
}

function drawChildText(
    child,
    start,
    end
) {

    const mid =
        (start + end) / 2;

    const tx =
        Math.cos(mid) * 240;

    const ty =
        Math.sin(mid) * 240;

    ctx.save();

    ctx.translate(tx, ty);

    ctx.rotate(mid);

    let fontSize = 13;

    const maxLen = Math.max(
        child.en.length,
        child[currentSecondaryLanguage].length
    );

    if (maxLen > 12)
        fontSize = 11;

    if (maxLen > 18)
        fontSize = 9;

    ctx.fillStyle = "#111";

    ctx.textAlign = "center";

    ctx.font =
        `bold ${fontSize}px Arial`;

    ctx.fillText(
        child.en,
        0,
        -8
    );

    ctx.font =
        `${fontSize - 1}px Arial`;

    ctx.fillText(
        child[currentSecondaryLanguage],
        0,
        8
    );

    ctx.restore();
}

function drawCenterLabel(
    emotion,
    start,
    end
) {

    const mid =
        (start + end) / 2;

    const tx =
        Math.cos(mid) * 120;

    const ty =
        Math.sin(mid) * 120;

    ctx.save();

    ctx.translate(tx, ty);

    let rotationFix =
        mid + Math.PI / 2;

    if (
        mid > Math.PI / 2
        &&
        mid < Math.PI * 1.5
    ) {
        rotationFix += Math.PI;
    }

    ctx.rotate(rotationFix);

    ctx.fillStyle = "#111";

    ctx.textAlign = "center";

    ctx.font =
        "bold 22px Arial";

    ctx.fillText(
        emotion.labels.en,
        0,
        -10
    );

    ctx.font =
        "16px Arial";

    ctx.fillText(
        emotion.labels[currentSecondaryLanguage],
        0,
        16
    );

    ctx.restore();
}

function drawFixedFrame() {

    const totalOuterSections =
        emotions.length
        * emotions[0].children.length;

    const outerSectorAngle =
        (Math.PI * 2)
        / totalOuterSections;

    const frameInnerRadius =
        42 * scale;

    const frameOuterRadius =
        308 * scale;

    const frameWidthMultiplier =
        1.35;

    const widenedAngle =
        outerSectorAngle
        * frameWidthMultiplier;

    const frameStart =
        -widenedAngle / 2;

    const frameEnd =
        widenedAngle / 2;

    ctx.save();

    ctx.translate(centerX, centerY);

    ctx.beginPath();

    ctx.arc(
        0,
        0,
        frameOuterRadius,
        frameStart,
        frameEnd
    );

    ctx.lineTo(
        Math.cos(frameEnd)
        * frameInnerRadius,

        Math.sin(frameEnd)
        * frameInnerRadius
    );

    ctx.arc(
        0,
        0,
        frameInnerRadius,
        frameEnd,
        frameStart,
        true
    );

    ctx.lineTo(
        Math.cos(frameStart)
        * frameOuterRadius,

        Math.sin(frameStart)
        * frameOuterRadius
    );

    ctx.closePath();

    ctx.fillStyle =
        "rgba(255,255,255,0.06)";

    ctx.fill();

    ctx.strokeStyle =
        "#2f241a";

    ctx.lineWidth = 18;

    ctx.lineJoin = "round";

    ctx.stroke();

    drawCenterHub();

    ctx.restore();
}

function drawCenterHub() {

    ctx.beginPath();

    ctx.arc(
        0,
        0,
        34,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "#2f2f2f";

    ctx.fill();

    ctx.lineWidth = 5;

    ctx.strokeStyle = "#666";

    ctx.stroke();
}

resize();

window.addEventListener(
    "resize",
    resize
);

loadData();