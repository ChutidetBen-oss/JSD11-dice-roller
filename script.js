const diceDisplay = document.getElementById("diceDisplay");
const rollBotton = document.getElementById("rollBotton");
const historyList = document.getElementById("historyList");
const noHistoryMessage = document.getElementById("noHistoryMessage");

const dotPosition = {
    1:[{cx:50, cy:50}],
    2:[{cx:25, cy:25},{cx:75, cy:75}],
    3:[
        {cx:25, cy:25},
        {cx:75, cy:75},
        {cx:25, cy:25}],
    4:[
        {cx:25, cy:25},
        {cx:75, cy:75},
        {cx:25, cy:25},
        {cx:25, cy:25}
    ],
    5:[
        {cx:25, cy:25},
        {cx:75, cy:75},
        {cx:25, cy:25},
        {cx:75, cy:75},
        {cx:25, cy:25}
    ],
    6:[
    { cx: 25, cy: 25 },
    { cx: 75, cy: 25 },
    { cx: 25, cy: 50 },
    { cx: 75, cy: 50 },
    { cx: 25, cy: 75 },
    { cx: 75, cy: 75 },
]
}

function createDiseSVG(value) {
    const dots = dotPosition[value] || dotPosition[1];
    const circles = dots.map(
        (d) =>`<circle cx="${d.cx}" cy="${d.cy}" r="10" fill="#f7ee45" ></circle>`
    )
    .join("");
    return `
    <svg viewbox="0 0 100 100" class="w-full h-full">
    <rect width="100" hieght="100" rx="15" ry="15" fill="#333"></rect>
    ${circles}
    </svg>
    `;
}
