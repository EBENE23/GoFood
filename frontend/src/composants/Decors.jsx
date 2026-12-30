// Les décors dessinés du restaurant, sur une toile de 1600 x 900

const degrade = (id, haut, bas) => (
    <linearGradient id={id} x2="0" y2="1"><stop stopColor={haut} /><stop offset="1" stopColor={bas} /></linearGradient>
);

export function Definitions() {
    return (
        <svg className="reserve" aria-hidden="true">
            <defs>
                {degrade('mur', '#7d2a18', '#b5492a')}
                {degrade('sol', '#5e2f16', '#8a4a22')}
                {degrade('vitre', '#e88a2a', '#ffd27a')}
                <linearGradient id="faisceau" x2="0" y2="1"><stop stopColor="#ffdf94" stopOpacity=".5" /><stop offset="1" stopColor="#ffdf94" stopOpacity="0" /></linearGradient>
                <radialGradient id="halo"><stop stopColor="#ffcf73" stopOpacity=".75" /><stop offset="1" stopColor="#ffcf73" stopOpacity="0" /></radialGradient>
                <clipPath id="clipsol"><path d="M0 650H1600V900H0Z" /></clipPath>
                <symbol id="fourchette" viewBox="0 0 24 150"><path d="M4 2v38q0 12 6 14l-2 88q4 8 8 0l-2-88q6-2 6-14V2h-3v32h-3V2h-4v32H7V2z" fill="#e9e4da" /></symbol>
                <symbol id="couteau" viewBox="0 0 24 150"><path d="M8 2q12 8 10 72h-4l2 68q-4 8-8 0z" fill="#e9e4da" /></symbol>
            </defs>
        </svg>
    );
}

const Lampe = ({ x, longueur: l, delai }) => (
    <g className="lampe" style={{ animationDelay: `${delai}s`, transformOrigin: `${x}px 0` }}>
        <path d={`M${x} 0V${l}`} stroke="#1d0f09" strokeWidth="4" />
        <path d={`M${x - 150} ${l + 330}L${x - 40} ${l + 44}H${x + 40}L${x + 150} ${l + 330}Z`} fill="url(#faisceau)" />
        <path d={`M${x - 46} ${l + 46}Q${x - 40} ${l} ${x} ${l - 4}Q${x + 40} ${l} ${x + 46} ${l + 46}Z`} fill="#1d1a17" />
        <path d={`M${x - 46} ${l + 46}Q${x - 40} ${l} ${x} ${l - 4}Q${x - 22} ${l + 8} ${x - 24} ${l + 46}Z`} fill="#ffa812" />
        <ellipse cx={x} cy={l + 47} rx="42" ry="8" fill="#ffe9b0" />
    </g>
);

const Assiette = ({ x, plat }) => (
    <><ellipse cx={x} cy="70" rx="52" ry="11" fill="#e2d2b6" /><ellipse cx={x} cy="67" rx="52" ry="11" fill="#fff" /><ellipse cx={x} cy="66" rx="32" ry="6" fill={plat} /></>
);

const Table = ({ x, y, taille = 1 }) => (
    <g transform={`translate(${x} ${y}) scale(${taille})`}>
        <ellipse cx="0" cy="250" rx="250" ry="26" fill="#2a130a" opacity=".55" />
        <path d="M-285 250V40q0-26 26-26h42q26 0 26 26v210h-16V150h-62v100zM285 250V40q0-26-26-26h-42q-26 0-26 26v210h16V150h62v100z" fill="#2c160c" />
        <path d="M-180 70Q-196 170-206 226q28 16 52 2 28 18 54 2 26 18 52 2 26 18 52 0 26 18 52 0 26 16 50 0 26 14 50-2-10-60-26-160z" fill="#f6ead6" />
        <path d="M40 70h140q16 100 26 160-24 16-50 2-24 16-50 0-26 18-52 0z" fill="#dcc7a4" />
        <ellipse cx="0" cy="70" rx="180" ry="32" fill="#fffaf0" />
        <Assiette x={-88} plat="#4d6b2c" /><Assiette x={88} plat="#c5531f" />
        <rect x="-9" y="22" width="18" height="50" rx="3" fill="#d93022" />
        <path className="flamme" d="M0-12q13 18 0 32-13-14 0-32z" fill="#ffc629" />
    </g>
);

const Plante = ({ x, y, taille }) => (
    <g transform={`translate(${x} ${y}) scale(${taille})`}>
        <path d="M0 0Q-20-140-150-190-120-60 0 0Z" fill="#2f6b3d" /><path d="M0 0Q20-150 150-200 130-60 0 0Z" fill="#25562f" />
        <path d="M0 0Q-60-170-20-290 60-170 0 0Z" fill="#3d8049" /><path d="M0 0Q-40-60-150-80-90 0 0 0Z" fill="#1f4a28" />
        <path d="M0 0Q50-70 150-80 90 0 0 0Z" fill="#2f6b3d" /><path d="M-52 0H52L38 96H-38Z" fill="#c5531f" /><path d="M10 0H52L38 96H8Z" fill="#963a13" />
    </g>
);

const Tableau = ({ x, image }) => (
    <g className="tableau"><rect x={x} y="210" width="230" height="230" fill="#1d1a17" /><image href={image} x={x + 14} y="224" width="202" height="202" preserveAspectRatio="xMidYMid slice" /></g>
);

export const DecorSalle = () => (
    <svg className="decor" viewBox="0 0 1600 900" aria-hidden="true">
        <rect width="1600" height="660" fill="url(#mur)" />
        <rect y="500" width="1600" height="160" fill="#4a2413" /><path d="M0 500H1600V514H0Z" fill="#7a4020" />
        <path d="M0 530H1600M100 530V650M300 530V650M500 530V650M700 530V650M900 530V650M1100 530V650M1300 530V650M1500 530V650" stroke="#331608" strokeWidth="5" />
        <path d="M0 650H1600V900H0Z" fill="url(#sol)" />
        <path d="M800 400L-900 900M800 400L-300 900M800 400L200 900M800 400L560 900M800 400L1040 900M800 400L1400 900M800 400L1900 900M800 400L2500 900" stroke="#3a1a0b" strokeWidth="3" clipPath="url(#clipsol)" />
        <Tableau x={150} image="/images/ndole.webp" /><Tableau x={1220} image="/images/koki.jpg" />
        <Plante x={60} y={650} taille={1.15} /><Plante x={1540} y={650} taille={1.15} />
        {[[110, 120, -1], [265, 60, -2.2], [640, 80, -0.6], [960, 80, -1.7], [1335, 60, -3], [1490, 120, -0.2]].map(([x, l, d]) => <Lampe key={x} x={x} longueur={l} delai={d} />)}
        <Table x={310} y={610} /><Table x={1290} y={610} /><Table x={800} y={730} taille={0.72} />
    </svg>
);

const Fenetre = ({ x }) => (
    <g transform={`translate(${x} 380)`}>
        <rect width="330" height="310" fill="#1a0f09" /><rect x="14" y="14" width="302" height="282" fill="url(#vitre)" />
        <path d="M95 14V84M235 14V104" stroke="#3a1c0e" strokeWidth="4" /><path d="M65 112q4-30 30-30t30 30zM205 132q4-30 30-30t30 30z" fill="#7d2e1c" />
        <path d="M14 296V236h60l8-46q2-12 14-12h22q12 0 14 12l8 46h52l8-46q2-12 14-12h22q12 0 14 12l8 46h58v60z" fill="#5a2a12" />
        <path d="M165 14V296M14 112H316" stroke="#1a0f09" strokeWidth="9" /><rect x="-12" y="306" width="354" height="18" fill="#3a2012" />
    </g>
);

const Store = ({ x }) => (
    <g>
        {Array.from({ length: 10 }, (_, i) => x + i * 37).map((g, i) => (
            <path key={g} d={`M${g} 330H${g + 37}V398Q${g + 18.5} 424 ${g} 398Z`} fill={i % 2 ? '#fff1d6' : '#d93022'} />
        ))}
        <rect x={x} y="330" width="370" height="14" fill="#15100d" opacity=".35" />
    </g>
);

export const DecorFacade = () => (
    <svg viewBox="0 0 1600 900" aria-hidden="true">
        <path fillRule="evenodd" d="M0 0H1600V900H0ZM630 345V775H970V345Z" fill="#26201c" />
        <path d="M0 40H1600M0 80H1600M0 120H1600M0 160H1600M0 200H1600" stroke="#302823" strokeWidth="3" />
        <path d="M150 0H290V130H150ZM1310 0H1450V130H1310Z" fill="#ffcf73" />
        <path d="M150 0V130H290V0M220 0V130M1310 0V130H1450V0M1380 0V130" stroke="#15100d" strokeWidth="9" fill="none" />
        <path d="M0 345H630V775H0ZM970 345H1600V775H970Z" fill="#6d2616" /><path d="M0 700H630V775H0ZM970 700H1600V775H970Z" fill="#481709" />
        <Fenetre x={215} /><Fenetre x={1055} />
        <path d="M606 330H994V775H970V345H630V775H606Z" fill="#3a2012" />
        <rect x="585" y="212" width="430" height="118" rx="8" fill="#0f0d0b" /><rect x="593" y="220" width="414" height="102" rx="4" fill="none" stroke="#ffa812" strokeWidth="2.5" />
        <Store x={195} /><Store x={1035} />
        <circle cx="585" cy="440" r="80" fill="url(#halo)" /><circle cx="1015" cy="440" r="80" fill="url(#halo)" />
        <path d="M572 410H598L604 460H566ZM1002 410H1028L1034 460H996Z" fill="#ffd98a" stroke="#15100d" strokeWidth="5" />
        <path d="M0 775H1600V900H0Z" fill="#3b3430" /><path d="M590 775H1010L1040 806H560Z" fill="#8b7a69" /><path d="M560 806H1040V824H560Z" fill="#5d5046" /><path d="M520 824H1080L1110 900H490Z" fill="#514740" />
        <path d="M630 775H970L1080 900H520Z" fill="#ffcf73" opacity=".22" />
        <Plante x={120} y={690} taille={0.95} /><Plante x={1480} y={690} taille={0.95} />
        <g transform="translate(415 600)">
            <path d="M0 200L14 0H150L164 200H146L140 170H24L18 200Z" fill="#5a3218" /><path d="M26 14H138L148 158H16Z" fill="#1b211d" />
            <g fill="#fff1d6" fontFamily="Shrikhand,Georgia,serif" textAnchor="middle" fontSize="20">
                <text x="82" y="48" fontSize="23" fill="#ffc629">À la carte</text><text x="82" y="82">Ndolé</text><text x="82" y="110">Eru</text><text x="82" y="138">Koki</text>
            </g>
        </g>
    </svg>
);

export const Vantail = ({ poignee }) => (
    <svg viewBox="0 0 170 430" preserveAspectRatio="none">
        <rect width="170" height="430" fill="#8a3b1b" stroke="#5e2510" strokeWidth="10" />
        <path d="M26 250V82Q26 28 85 28T144 82V250Z" fill="#ffcf73" stroke="#5e2510" strokeWidth="8" /><path d="M85 28V250M26 140H144" stroke="#5e2510" strokeWidth="6" />
        <rect x="26" y="280" width="118" height="116" fill="#a34a24" /><path d="M26 396V280H144L132 292H38V384Z" fill="#5e2510" />
        <rect x={poignee} y="236" width="8" height="66" rx="4" fill="#ffc629" />
    </svg>
);
