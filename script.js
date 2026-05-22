const kitten = document.getElementById('kitten');

const terminal =
    document.getElementById('terminal');

const flash =
    document.getElementById('flash');

const lines = [

    'swarm awakening...',
    'locusts detected...',
    'kitten compromised...',
    'opening nightmare protocol...',
    'reality collapsing...',
    'you clicked the cat...',
    'ERROR ERROR ERROR',
    'SYSTEM OVERRIDDEN'
];

/* add terminal line */

function addLine(text){

    const div =
        document.createElement('div');

    div.className = 'line';

    div.innerText = '> ' + text;

    terminal.appendChild(div);

    terminal.scrollTop =
        terminal.scrollHeight;
}

/* create warnings */

function spawnWarnings(){

    for(let i=0;i<90;i++){

        const warning =
            document.createElement('div');

        warning.className = 'warning';

        const texts = [

            'LOCUST.EXE',
            'THE SWARM IS HERE',
            'KITTEN CORRUPTED',
            'RUN',
            'ERROR ERROR ERROR'
        ];

        warning.innerText =

            texts[
                Math.floor(
                    Math.random()*texts.length
                )
            ];

        warning.style.left =
            Math.random()*window.innerWidth
            + 'px';

        warning.style.top =
            Math.random()*window.innerHeight
            + 'px';

        warning.style.fontSize =
            (Math.random()*3+1)
            + 'rem';

        document.body.appendChild(warning);
    }
}

/* shake screen */

function shakeScreen(){

    setInterval(()=>{

        document.body.style.transform =

            `translate(
                ${Math.random()*10-5}px,
                ${Math.random()*10-5}px
            )`;

    },60);
}

/* main prank */

function startPrank(){

    document.body.classList.add('glitch');

    document.getElementById('audio').play();

    terminal.style.display = 'block';

    /* flashing */

    setInterval(()=>{

        flash.style.opacity =

            flash.style.opacity == '1'
            ? '0'
            : '1';

    },120);

    /* terminal spam */

    setInterval(()=>{

        const random =

            lines[
                Math.floor(
                    Math.random()*lines.length
                )
            ];

        addLine(random);

    },500);

    /* open video tabs */

    for(let i=0;i<6;i++){

        setTimeout(()=>{

            window.open(
                'https://youtu.be/pUG9tBh4g5w',
                '_blank'
            );

        },i*700);
    }

    spawnWarnings();

    shakeScreen();

    /* fake crash */

    setTimeout(()=>{

        document.body.innerHTML = `

        <div style="
            background:black;
            color:red;
            width:100vw;
            height:100vh;

            display:flex;
            justify-content:center;
            align-items:center;
            flex-direction:column;

            font-family:monospace;
        ">

            <h1>LOCUST.EXE</h1>

            <div>
                your kitten was never real.
            </div>

        </div>
        `;

    },15000);
}

/* click event */

kitten.addEventListener(
    'click',
    startPrank
);