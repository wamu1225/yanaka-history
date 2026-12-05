// 記事本文に付随する自作SVG模式図のSSOT。
// React版（ArticlePage.tsx）と prerender.ts が同じHTML文字列を共用する（figures-data方式）。

export type Figure = { html: string };

// ⚠️ viewBoxは390px幅のモバイル表示でも実効フォントが11px以上になるよう、
// 表示上限幅に近い値に抑えている（O-2-25の再発防止。svg-legibility.cjsと同じ
// 測定方法で実測済み）。
function buildTerraceFigure(): string {
  // 棒の長さは焼失世帯の割合に比例（100% = 280px）。台東区史通史編Ⅲの世帯数から計算
  const rows = [
    { name: '浅草区', pct: 92.8, detail: '59,192 / 63,760世帯', color: '#b5533c' },
    { name: '下谷区', pct: 73.8, detail: '33,497 / 45,400世帯', color: '#c98a4b' },
    { name: '東京市全体', pct: 62.4, detail: '301,163 / 483,000世帯', color: '#8a8072' },
  ];
  const parts = rows
    .map((r, i) => {
      const y = 62 + i * 78;
      const w = (r.pct * 2.8).toFixed(1);
      return `<text x="20" y="${y}" font-size="13" font-weight="700" fill="#2a2622">${r.name}</text>` +
        `<rect x="20" y="${y + 8}" width="280" height="26" fill="#e6dfd0"/>` +
        `<rect x="20" y="${y + 8}" width="${w}" height="26" fill="${r.color}"/>` +
        `<text x="${Math.min(20 + Number(w) - 8, 292)}" y="${y + 27}" font-size="14" font-weight="700" fill="#fff" text-anchor="end">${r.pct}%</text>` +
        `<text x="20" y="${y + 52}" font-size="11.5" fill="#6b6259">${r.detail}が全焼か半焼</text>`;
    })
    .join('\n    ');
  return `<figure class="fig">
  <svg viewBox="0 0 320 300" role="img" aria-labelledby="terrace-title terrace-desc">
    <title id="terrace-title">関東大震災で焼けた世帯の割合（1923年）</title>
    <desc id="terrace-desc">浅草区92.8%、下谷区73.8%、東京市全体62.4%を、棒の長さが割合に比例する横棒で比べた図。</desc>
    <rect width="320" height="300" fill="#f3efe6"/>
    <text x="20" y="30" font-size="12.5" font-weight="700" fill="#2a2622">焼けた世帯の割合（全焼・半焼）</text>
    ${parts}
    <text x="20" y="290" font-size="11.5" fill="#6b6259">棒の右端が100%。台東区史通史編Ⅲの数字から計算</text>
  </svg>
  <figcaption>下谷区は、上野台より東側が焼けた区です。区の外で数えた東京市全体の割合より高く、浅草区はほぼ全域が焼けました。谷中の寺町は、上野台地の上にあります。</figcaption>
</figure>`;
}

// 実座標地図：zones.ts の緯度経度を単純な正距円筒図法（経度をcos(緯度)で補正）で
// 平面に投影する処理。zones.ts の注記のとおり、各地点の座標は日暮里駅・谷中霊園という
// 実座標2点を基準にした概算であり、測量精度ではない相対位置の目安。
// 地点名はSVG内テキストにせず、figure直下のHTML凡例に置くことで、
// viewBoxの拡大縮小の影響を受けない可読性を保証する構成。
// 3月10日の東京大空襲と3月4日の空襲、谷中への影響の対比
function buildMarch10Vs4Svg(): string {
  // 棒は実数に比例（B29は1機=0.38px、死者は1人=0.0014px）。3月4日の死者は幅0.9pxで、線のようにしか見えない
  const bar = (y: number, w: number, c: string) => `<rect x="14" y="${y}" width="${Math.max(w, 1.5)}" height="9" fill="${c}"/>`;
  return `<figure class="fig">
  <svg viewBox="0 0 320 270" role="img" aria-labelledby="mar-title mar-desc">
    <title id="mar-title">3月4日と3月10日の空襲の比較</title>
    <desc id="mar-desc">時刻、B29の機数、東京全体の死者数、谷中への影響を、3月4日と3月10日で並べた比較図。機数と死者は棒の長さが実数に比例している。</desc>
    <rect width="320" height="270" fill="#f3efe6"/>
    <rect x="0" y="0" width="320" height="22" fill="#d9b47c" opacity="0.7"/>
    <text x="14" y="16" font-size="13" font-weight="700" fill="#2a2622">3月4日（朝）</text>
    <rect x="0" y="136" width="320" height="22" fill="#b5533c" opacity="0.35"/>
    <text x="14" y="152" font-size="13" font-weight="700" fill="#2a2622">3月10日（真夜中）</text>
    <text x="14" y="40" font-size="11.5" fill="#6b6259">時刻</text>
    <text x="60" y="40" font-size="12" fill="#2a2622">8時40分ごろ・小雪（谷中）</text>
    <text x="14" y="62" font-size="11.5" fill="#6b6259">B29</text>
    ${bar(54, 159 * 0.38, '#9c6b2e')}
    <text x="${14 + 159 * 0.38 + 6}" y="63" font-size="12" fill="#2a2622">159機</text>
    <text x="14" y="86" font-size="11.5" fill="#6b6259">東京全体の死者</text>
    ${bar(92, 650 * 0.0014, '#b5533c')}
    <text x="24" y="101" font-size="12" fill="#2a2622">650人あまり</text>
    <text x="14" y="124" font-size="11.5" fill="#6b6259">谷中</text>
    <text x="48" y="124" font-size="12" font-weight="700" fill="#2a2622">死傷約500人・全半壊約200戸</text>
    <text x="14" y="176" font-size="11.5" fill="#6b6259">時刻</text>
    <text x="60" y="176" font-size="12" fill="#2a2622">午前0時8分</text>
    <text x="14" y="198" font-size="11.5" fill="#6b6259">B29</text>
    ${bar(190, 344 * 0.38, '#9c6b2e')}
    <text x="${14 + 344 * 0.38 + 6 > 250 ? 14 : 14 + 344 * 0.38 + 6}" y="${14 + 344 * 0.38 + 6 > 250 ? 214 : 199}" font-size="12" fill="#2a2622">344機</text>
    <text x="14" y="228" font-size="11.5" fill="#6b6259">東京全体の死者</text>
    ${bar(234, 95000 * 0.0014, '#b5533c')}
    <text x="14" y="261" font-size="12" fill="#2a2622">9万5千人超</text>
    <text x="100" y="261" font-size="12" font-weight="700" fill="#2a2622">谷中は台地の上で、焼けた地域の外</text>
  </svg>
  <figcaption>棒の長さは実数に比例します。東京全体の死者は3月10日が約150倍ですが、谷中の町を傷つけたのは3月4日でした。</figcaption>
</figure>`;
}

// 天王寺境内地→谷中墓地→谷中霊園の年表と、五重塔の運命
function buildCemeteryTimelineSvg(): string {
  const node = (x: number, year: string, label: string, color: string) =>
    `<circle cx="${x}" cy="54" r="9" fill="${color}"/>` +
    `<text x="${x}" y="34" font-size="12.5" font-weight="700" fill="#2a2622" text-anchor="middle">${year}</text>` +
    `<text x="${x}" y="80" font-size="12" fill="#2a2622" text-anchor="middle">${label.split('|')[0]}</text>` +
    (label.includes('|') ? `<text x="${x}" y="92" font-size="12" fill="#2a2622" text-anchor="middle">${label.split('|')[1]}</text>` : '');
  return `<figure class="fig">
  <svg viewBox="0 0 320 110" role="img" aria-labelledby="cem-title cem-desc">
    <title id="cem-title">天王寺境内地から谷中霊園への年表と五重塔の運命を示す図</title>
    <desc id="cem-desc">天王寺の境内地が谷中墓地、谷中霊園へと変わっていった経緯と、五重塔が災厄を越えて1957年に焼失した経緯を示す年表。</desc>
    <rect width="320" height="110" fill="#f3efe6"/>
    <line x1="30" y1="54" x2="290" y2="54" stroke="#a89f92" stroke-width="2.2"/>
    <path d="M290 54 l-8 -4 M290 54 l-8 4" stroke="#a89f92" stroke-width="2.2" fill="none"/>
    ${node(45, '1874', '天王寺境内地を|「谷中墓地」に', '#9c6b2e')}
    ${node(125, '1935', '「谷中霊園」|へ改称', '#5c7a52')}
    ${node(205, '1957', '五重塔が|放火事件で焼失', '#b5533c')}
    ${node(270, '今', '心礎と礎石|のみ現存', '#2a2622')}
  </svg>
  <figcaption>天王寺の境内地は明治7年（1874年）に「谷中墓地」となり、昭和10年（1935年）に「谷中霊園」へ改称されました。震災・空襲を耐えた五重塔は、昭和32年（1957年）の放火で失われています。</figcaption>
</figure>`;
}

// 谷根千の創刊から住民運動の広がりまでの年表
function buildPreservationTimelineSvg(): string {
  const node = (x: number, year: string, label: string, color: string) =>
    `<circle cx="${x}" cy="54" r="9" fill="${color}"/>` +
    `<text x="${x}" y="34" font-size="12.5" font-weight="700" fill="#2a2622" text-anchor="middle">${year}</text>` +
    `<text x="${x}" y="80" font-size="12" fill="#2a2622" text-anchor="middle">${label.split('|')[0]}</text>` +
    (label.includes('|') ? `<text x="${x}" y="92" font-size="12" fill="#2a2622" text-anchor="middle">${label.split('|')[1]}</text>` : '');
  return `<figure class="fig">
  <svg viewBox="0 0 320 110" role="img" aria-labelledby="pres-title pres-desc">
    <title id="pres-title">谷根千の創刊から住民運動の広がりまでの年表の図</title>
    <desc id="pres-desc">戦火を免れた町並みを守った住民運動の広がりを、地域雑誌『谷根千』創刊から現在までの年表で示す図。</desc>
    <rect width="320" height="110" fill="#f3efe6"/>
    <line x1="34" y1="54" x2="286" y2="54" stroke="#a89f92" stroke-width="2.2"/>
    <path d="M286 54 l-8 -4 M286 54 l-8 4" stroke="#a89f92" stroke-width="2.2" fill="none"/>
    ${node(50, '1984', '地域雑誌|『谷根千』創刊', '#9c6b2e')}
    ${node(150, '1989', 'まちづくり|「谷学校」設立', '#5c7a52')}
    ${node(250, '2000年代〜', '歴史都市研究会が|古建物を再生', '#2a2622')}
  </svg>
  <figcaption>焼け残った町並みは、昭和59年（1984年）の地域雑誌『谷根千』創刊、平成元年（1989年）の「谷学校」設立を経て、2000年代以降はNPO法人による古建物の再生・活用へとつながっています。</figcaption>
</figure>`;
}

// 日本美術院の谷中開院から記念公園までの年表
function buildOkakuraTimelineSvg(): string {
  const node = (x: number, year: string, label: string, color: string) =>
    `<circle cx="${x}" cy="54" r="9" fill="${color}"/>` +
    `<text x="${x}" y="34" font-size="12.5" font-weight="700" fill="#2a2622" text-anchor="middle">${year}</text>` +
    `<text x="${x}" y="80" font-size="12" fill="#2a2622" text-anchor="middle">${label.split('|')[0]}</text>` +
    (label.includes('|') ? `<text x="${x}" y="92" font-size="12" fill="#2a2622" text-anchor="middle">${label.split('|')[1]}</text>` : '');
  return `<figure class="fig">
  <svg viewBox="0 0 320 110" role="img" aria-labelledby="okakura-title okakura-desc">
    <title id="okakura-title">日本美術院の谷中開院から記念公園までの年表の図</title>
    <desc id="okakura-desc">岡倉天心が谷中初音町に日本美術院を開いてから、五浦への移転、跡地の記念公園整備までの年表。</desc>
    <rect width="320" height="110" fill="#f3efe6"/>
    <line x1="34" y1="54" x2="286" y2="54" stroke="#a89f92" stroke-width="2.2"/>
    <path d="M286 54 l-8 -4 M286 54 l-8 4" stroke="#a89f92" stroke-width="2.2" fill="none"/>
    ${node(50, '1898.7', '日本美術院を|創設', '#9c6b2e')}
    ${node(150, '1898.10', '谷中初音町で|落成開院', '#5c7a52')}
    ${node(250, '1906', '茨城県|五浦へ移転', '#2a2622')}
  </svg>
  <figcaption>岡倉天心は明治31年（1898年）7月に日本美術院を創設し、同年10月に谷中初音町の自邸内で落成開院しました。明治39年（1906年）に茨城県五浦へ移転し、跡地は昭和42年（1967年）に岡倉天心記念公園として整備されています。</figcaption>
</figure>`;
}

// 正岡子規の子規庵の年表
function buildShikiTimelineSvg(): string {
  const node = (x: number, year: string, label: string, color: string) =>
    `<circle cx="${x}" cy="54" r="9" fill="${color}"/>` +
    `<text x="${x}" y="34" font-size="12" font-weight="700" fill="#2a2622" text-anchor="middle">${year}</text>` +
    `<text x="${x}" y="80" font-size="11.5" fill="#2a2622" text-anchor="middle">${label.split('|')[0]}</text>` +
    (label.includes('|') ? `<text x="${x}" y="92" font-size="11.5" fill="#2a2622" text-anchor="middle">${label.split('|')[1]}</text>` : '');
  return `<figure class="fig">
  <svg viewBox="0 0 320 110" role="img" aria-labelledby="shiki-title shiki-desc">
    <title id="shiki-title">正岡子規の子規庵の年表の図</title>
    <desc id="shiki-desc">正岡子規が下根岸の借家に転居してから没するまでの8年半、空襲での焼失、間取りのままの再建までの年表。</desc>
    <rect width="320" height="110" fill="#f3efe6"/>
    <line x1="30" y1="54" x2="290" y2="54" stroke="#a89f92" stroke-width="2.2"/>
    <path d="M290 54 l-8 -4 M290 54 l-8 4" stroke="#a89f92" stroke-width="2.2" fill="none"/>
    ${node(45, '1894', '下根岸の|借家へ転居', '#9c6b2e')}
    ${node(135, '1902', '子規庵で|没する', '#2a2622')}
    ${node(225, '1945', '空襲で|焼失', '#b5533c')}
    ${node(275, '1950', '間取りのまま|再建', '#5c7a52')}
  </svg>
  <figcaption>正岡子規は明治27年（1894年）から明治35年（1902年）に没するまでの8年半、下根岸の借家「子規庵」で句会・歌会を主宰しました。建物は昭和20年（1945年）の空襲で焼失しましたが、5年後に当時の間取りのまま再建されています。</figcaption>
</figure>`;
}

// 旧吉田屋酒店の年表
function buildYoshidayaTimelineSvg(): string {
  const node = (x: number, year: string, label: string, color: string) =>
    `<circle cx="${x}" cy="54" r="9" fill="${color}"/>` +
    `<text x="${x}" y="34" font-size="12.5" font-weight="700" fill="#2a2622" text-anchor="middle">${year}</text>` +
    `<text x="${x}" y="80" font-size="12" fill="#2a2622" text-anchor="middle">${label.split('|')[0]}</text>` +
    (label.includes('|') ? `<text x="${x}" y="92" font-size="12" fill="#2a2622" text-anchor="middle">${label.split('|')[1]}</text>` : '');
  return `<figure class="fig">
  <svg viewBox="0 0 320 110" role="img" aria-labelledby="yoshidaya-title yoshidaya-desc">
    <title id="yoshidaya-title">旧吉田屋酒店の年表の図</title>
    <desc id="yoshidaya-desc">旧吉田屋酒店の現店舗の建築から、営業終了と上野桜木への移築までの年表。</desc>
    <rect width="320" height="110" fill="#f3efe6"/>
    <line x1="34" y1="54" x2="286" y2="54" stroke="#a89f92" stroke-width="2.2"/>
    <path d="M286 54 l-8 -4 M286 54 l-8 4" stroke="#a89f92" stroke-width="2.2" fill="none"/>
    ${node(80, '1910', '現店舗が|建築される', '#5c7a52')}
    ${node(230, '1986', '営業を終え|のち移築・公開', '#2a2622')}
  </svg>
  <figcaption>明治43年（1910年）に建てられた店舗は、昭和61年（1986年）に営業を終えたのち上野桜木へ移され、いまは展示場として公開されています。</figcaption>
</figure>`;
}

// 天王寺（感応寺から天台宗寺院へ）の年表
function buildTennojiTimelineSvg(): string {
  // 縦の軸は年に比例（1年1.45px）。太い帯は五重塔が立っていた期間
  const Y = (yr: number) => 30 + (yr - 1644) * 1.45;
  const bar = (from: number, to: number) =>
    `<rect x="32" y="${Y(from).toFixed(1)}" width="14" height="${(Y(to) - Y(from)).toFixed(1)}" fill="#9c6b2e"/>`;
  const ev = [
    { yr: 1644, year: '1644', lines: ['最初の五重塔が建つ'], c: '#9c6b2e' },
    { yr: 1772, year: '1772', lines: ['目黒行人坂の大火で焼ける'], c: '#b5533c' },
    { yr: 1791, year: '1791', lines: ['八田清兵衛ら48人が再建', '高さ34.18メートル'], c: '#9c6b2e' },
    { yr: 1891, year: '1891', lines: ['露伴が小説『五重塔』を発表'], c: '#5c7a52' },
    { yr: 1908, year: '1908', lines: ['東京市に寄贈される'], c: '#5c7a52' },
    { yr: 1957, year: '1957', lines: ['7月6日、放火で焼ける'], c: '#b5533c' },
  ];
  const parts = ev
    .map((e) => {
      const y = Y(e.yr);
      return `<circle cx="39" cy="${y.toFixed(1)}" r="7" fill="${e.c}"/>` +
        `<text x="62" y="${(y + 4).toFixed(1)}" font-size="13" font-weight="700" fill="#2a2622">${e.year}</text>` +
        e.lines.map((l, i) => `<text x="108" y="${(y + 4 + i * 14).toFixed(1)}" font-size="12" fill="#2a2622">${l}</text>`).join('');
    })
    .join('\n    ');
  return `<figure class="fig">
  <svg viewBox="0 0 320 ${Math.round(Y(1957) + 40)}" role="img" aria-labelledby="tennoji-title tennoji-desc">
    <title id="tennoji-title">天王寺の五重塔が立っていた年月（1644〜1957年）</title>
    <desc id="tennoji-desc">1644年の建立から1772年の焼失まで128年、空白の19年をはさんで、1791年の再建から1957年の焼失まで166年。縦の長さが年数に比例する年表。</desc>
    <rect width="320" height="${Math.round(Y(1957) + 40)}" fill="#f3efe6"/>
    <line x1="39" y1="${Y(1644).toFixed(1)}" x2="39" y2="${Y(1957).toFixed(1)}" stroke="#d3cabb" stroke-width="2"/>
    ${bar(1644, 1772)}${bar(1791, 1957)}
    ${parts}
    <text x="62" y="${Math.round(Y(1957) + 28)}" font-size="11.5" fill="#6b6259">太い帯＝塔が立っていた期間（1年1.45px）</text>
  </svg>
  <figcaption>塔が立っていたのは、1代目が128年、2代目が166年です。1772年から1791年までの19年は、塔のない境内でした。</figcaption>
</figure>`;
}

function buildOriginTimelineSvg(): string {
  // 縦の軸は年に比例（1年1.6px）。1874年は1868年と6年しか離れず文字が重なるので、点は実位置に置き、文字だけ下げて引き出し線でつなぐ
  const Y = (yr: number) => 30 + (yr - 1625) * 1.6;
  const ev = [
    { yr: 1625, label: 1625, ty: 0, lines: ['寛永寺が上野の山に建つ'], color: '#9c6b2e' },
    { yr: 1657, label: 1657, ty: 0, lines: ['明暦の大火。神田の寺が', '谷中へ移りはじめる', '（経王寺は2年前に創建）'], color: '#b5533c' },
    { yr: 1836, label: 1836, ty: 0, lines: ['経王寺の山門が建つ'], color: '#9c6b2e' },
    { yr: 1868, label: 1868, ty: 0, lines: ['上野戦争。山門に', '弾痕が残る'], color: '#b5533c' },
    { yr: 1874, label: 1874, ty: 60, lines: ['谷中墓地が開設される'], color: '#5c7a52' },
  ];
  const parts = ev
    .map((e) => {
      const y = Y(e.yr);
      const ty = y + e.ty;
      const lead = e.ty ? `<path d="M48 ${y.toFixed(1)} L55 ${y.toFixed(1)} L55 ${(ty - 4).toFixed(1)} L60 ${(ty - 4).toFixed(1)}" stroke="#6b6259" stroke-width="1" fill="none"/>` : '';
      return `<circle cx="40" cy="${y.toFixed(1)}" r="${e.yr >= 1868 ? 5 : 8}" fill="${e.color}"/>` + lead +
        `<text x="62" y="${(ty - 3).toFixed(1)}" font-size="13" font-weight="700" fill="#2a2622">${e.label}</text>` +
        e.lines.map((l, i) => `<text x="62" y="${(ty + 12 + i * 13).toFixed(1)}" font-size="11.5" fill="#2a2622">${l}</text>`).join('');
    })
    .join('\n    ');
  return `<figure class="fig">
  <svg viewBox="0 0 320 540" role="img" aria-labelledby="origin-title origin-desc">
    <title id="origin-title">谷中の寺町の年表（1625〜1874年）</title>
    <desc id="origin-desc">1625年の寛永寺の建立、1657年の明暦の大火と神田の寺の移転、1836年の経王寺の山門、1868年の上野戦争、1874年の谷中墓地の開設を、年に比例した縦の軸に並べた年表。</desc>
    <rect width="320" height="540" fill="#f3efe6"/>
    <line x1="40" y1="30" x2="40" y2="${Y(1874).toFixed(1)}" stroke="#a89f92" stroke-width="2.2"/>
    <text x="62" y="526" font-size="11.5" fill="#6b6259">縦の長さは年数に比例（1年1.6px）</text>
    ${parts}
  </svg>
  <figcaption>寺が集まった1657年から上野戦争まで211年。谷中墓地ができたのは、その6年後です。</figcaption>
</figure>`;
}

function buildLinearTimeline(id: string, title: string, desc: string, nodes: { x: number; year: string; lines: string[]; color: string }[], caption: string): string {
  const parts = nodes
    .map((n) =>
      `<circle cx="${n.x}" cy="54" r="9" fill="${n.color}"/>` +
      `<text x="${n.x}" y="34" font-size="12" font-weight="700" fill="#2a2622" text-anchor="middle">${n.year}</text>` +
      n.lines.map((l, i) => `<text x="${n.x}" y="${80 + i * 13}" font-size="11.5" fill="#2a2622" text-anchor="middle">${l}</text>`).join(''),
    )
    .join('\n    ');
  return `<figure class="fig">
  <svg viewBox="0 0 320 124" role="img" aria-labelledby="${id}-title ${id}-desc">
    <title id="${id}-title">${title}</title>
    <desc id="${id}-desc">${desc}</desc>
    <rect width="320" height="124" fill="#f3efe6"/>
    <line x1="24" y1="54" x2="296" y2="54" stroke="#a89f92" stroke-width="2.2"/>
    <path d="M296 54 l-8 -4 M296 54 l-8 4" stroke="#a89f92" stroke-width="2.2" fill="none"/>
    ${parts}
  </svg>
  <figcaption>${caption}</figcaption>
</figure>`;
}

function buildDamagedTimelineSvg(): string {
  return buildLinearTimeline('damaged', '被災エリアの年表の図', '1945年3月4日の空襲から、昭和23年の三四真地蔵尊の建立、現在までの年表。', [
    { x: 56, year: '1945年3月4日', lines: ['谷中小学校周辺', 'が空襲を受ける'], color: '#b5533c' },
    { x: 160, year: '1948年', lines: ['戦災死者70余名', 'を供養する', '地蔵尊を建立'], color: '#9c6b2e' },
    { x: 262, year: '現在', lines: ['初音児童遊園', 'に安置'], color: '#5c7a52' },
  ], '空襲の被害が集中した三崎町・真島町・初音町4丁目の有志が、3年後に三四真地蔵尊を建てました。いまも台東区立初音児童遊園に安置されています。');
}

function buildSurvivingTimelineSvg(): string {
  return buildLinearTimeline('surviving', '焼け残った一帯に重なる時間の図', '天保7年の経王寺山門の建立、慶応4年の上野戦争の弾痕、戦後の谷中銀座の闇市、平成2年の夕やけだんだんの命名までの年表。', [
    { x: 42, year: '1836', lines: ['経王寺', '山門建立'], color: '#9c6b2e' },
    { x: 121, year: '1868', lines: ['上野戦争', 'で弾痕'], color: '#b5533c' },
    { x: 200, year: '戦後', lines: ['谷中銀座', '闇市が起源'], color: '#5c7a52' },
    { x: 279, year: '1990', lines: ['夕やけ', 'だんだん', '命名'], color: '#2a2622' },
  ], '震災でも空襲でも壊滅を免れた一帯には、戦前より古い戦乱の痕跡と、戦後に育った商店街が、同じ歩ける範囲に重なっています。');
}

function buildWhySurvivedSvg(): string {
  // 1657〜1923は1年0.45px、1923〜1984は1年4px（拡大）。軸は2本に分け、間に「縮めた」印を置く
  const ev = [
    { y: 30, year: '1657', lines: ['明暦の大火。寺が', '谷中の縁へ移る'], color: '#9c6b2e' },
    { y: 125, year: '1868', lines: ['上野戦争。経王寺の', '山門に弾痕が残る'], color: '#9c6b2e' },
    { y: 190, year: '1923', lines: ['関東大震災。低地は', '焼け、台地の谷中は残る'], color: '#5c7a52' },
    { y: 278, year: '1945年3月4日', lines: ['空襲。死傷約500人・', '全半壊約200戸'], color: '#b5533c' },
    { y: 326, year: '1957', lines: ['五重塔が放火で全焼'], color: '#b5533c' },
    { y: 434, year: '1984', lines: ['『谷根千』創刊。', '住民が町を守る側に'], color: '#1b4b43' },
  ];
  const parts = ev
    .map((e) =>
      `<circle cx="40" cy="${e.y}" r="8" fill="${e.color}"/>` +
      `<text x="62" y="${e.y - 3}" font-size="13" font-weight="700" fill="#2a2622">${e.year}</text>` +
      e.lines.map((l, i) => `<text x="62" y="${e.y + 12 + i * 13}" font-size="11.5" fill="#2a2622">${l}</text>`).join(''),
    )
    .join('\n    ');
  return `<figure class="fig">
  <svg viewBox="0 0 320 492" role="img" aria-labelledby="why-title why-desc">
    <title id="why-title">1657年から1984年までの谷中の出来事の年表</title>
    <desc id="why-desc">明暦の大火で寺が集まった1657年、上野戦争の1868年、関東大震災の1923年、3月4日の空襲の1945年、五重塔が焼けた1957年、谷根千が創刊された1984年を、縦の軸に並べた年表。1923年より前は縮め、1923年以降は拡大して表示している。</desc>
    <rect width="320" height="492" fill="#f3efe6"/>
    <line x1="40" y1="30" x2="40" y2="150" stroke="#a89f92" stroke-width="2.2"/>
    <path d="M32 156 l16 -6 M32 164 l16 -6" stroke="#6b6259" stroke-width="2" fill="none"/>
    <text x="62" y="166" font-size="11.5" fill="#6b6259">↑ 266年を縮めて表示（1年0.45px）</text>
    <line x1="40" y1="170" x2="40" y2="462" stroke="#a89f92" stroke-width="2.2"/>
    <text x="62" y="484" font-size="11.5" fill="#6b6259">↑ 1923年以降は拡大（1年4px）</text>
    ${parts}
  </svg>
  <figcaption>1923年以降の61年に、震災・空襲・放火・保存運動が続きます。1945年と1957年は、残った谷中が失ったものの年です。</figcaption>
</figure>`;
}

function buildChimeiProfileSvg(): string {
  return `<figure class="fig">
  <svg viewBox="0 0 300 150" role="img" aria-labelledby="chimei-title chimei-desc">
    <title id="chimei-title">上野台地と本郷台地に挟まれた谷中の断面の模式図</title>
    <desc id="chimei-desc">二つの台地の間にある低地が谷中にあたり、その地形が地名の由来とされることを示す模式断面図。高さや距離は実際の値を表していません。</desc>
    <rect width="300" height="150" fill="#f3efe6"/>
    <path d="M0 52 H78 Q100 52 112 96 Q150 114 188 96 Q200 52 222 52 H300 V136 H0 Z" fill="#d8cfb9" stroke="#a89f92" stroke-width="2"/>
    <text x="38" y="38" font-size="12" font-weight="700" fill="#2a2622" text-anchor="middle">上野台地</text>
    <text x="262" y="38" font-size="12" font-weight="700" fill="#2a2622" text-anchor="middle">本郷台地</text>
    <text x="150" y="80" font-size="12.5" font-weight="700" fill="#b5533c" text-anchor="middle">谷中</text>
    <text x="150" y="130" font-size="11.5" fill="#2a2622" text-anchor="middle">台地に挟まれた低地</text>
    <path d="M150 86 v10 m-4 -5 l4 5 l4 -5" stroke="#b5533c" stroke-width="2" fill="none"/>
  </svg>
  <figcaption>地名の由来は、二つの台地に挟まれた谷間の地形にあるというのが通説です。模式断面図であり、高さや距離は実際の値ではありません。</figcaption>
</figure>`;
}

function buildZuirinjiTimelineSvg(): string {
  return buildLinearTimeline('zuirinji', '瑞輪寺の年表の図', '天正19年の日本橋馬喰町での開山、慶安2年の谷中の現在地での再建、天保6年の八角井戸の建立までの年表。', [
    { x: 56, year: '1591', lines: ['日本橋馬喰町', 'で開山'], color: '#9c6b2e' },
    { x: 160, year: '1649', lines: ['谷中の現在地', 'で再建'], color: '#b5533c' },
    { x: 262, year: '1835', lines: ['八角形の', '井戸を建立'], color: '#5c7a52' },
  ], '家康の学問師範が開いた寺は、58年後に谷中へ移りました。境内の八角井戸は天保6年（1835年）の建立です。');
}

function buildKannonjiTimelineSvg(): string {
  return buildLinearTimeline('kannonji', '観音寺の築地塀の年表の図', '延宝8年の谷中への移転、明和9年の火災による築地塀の焼失、文政年間の再興、平成12年の国登録有形文化財までの年表。', [
    { x: 42, year: '1680', lines: ['神田から', '谷中5丁目へ', '移転'], color: '#9c6b2e' },
    { x: 121, year: '1772', lines: ['火災で', '塀を焼失'], color: '#b5533c' },
    { x: 200, year: '1818頃〜', lines: ['文政年間に', '再興'], color: '#5c7a52' },
    { x: 279, year: '2000', lines: ['国登録', '有形文化財'], color: '#2a2622' },
  ], '現在の築地塀（練塀）は、焼失から数十年後の文政年間に再興されたものです。平成4年（1992年）には台東区まちかど賞も受けています。');
}

function buildEnchoTimelineSvg(): string {
  // 縦の軸は年に比例（1年4.5px）
  const Y = (yr: number) => 30 + (yr - 1839) * 4.5;
  const ev = [
    { yr: 1839, label: '1839', lines: ['圓朝が江戸の湯島で生まれる'], color: '#9c6b2e' },
    { yr: 1855, label: '1855', lines: ['16歳で真打ちになる'], color: '#9c6b2e' },
    { yr: 1875, label: '1875', lines: ['柳橋で怪談会を開く'], color: '#b5533c' },
    { yr: 1883, label: '1883', lines: ['山岡鉄舟が全生庵を建てる'], color: '#5c7a52' },
    { yr: 1900, label: '1900', lines: ['圓朝が62歳で没し、', '全生庵に墓ができる'], color: '#2a2622' },
    { yr: 1922, label: '1922', lines: ['幽霊画が全生庵に', '納められる'], color: '#b5533c' },
  ];
  const parts = ev
    .map((e) => {
      const y = Y(e.yr);
      return `<circle cx="40" cy="${y.toFixed(1)}" r="8" fill="${e.color}"/>` +
        `<text x="62" y="${(y - 3).toFixed(1)}" font-size="13" font-weight="700" fill="#2a2622">${e.label}</text>` +
        e.lines.map((l, i) => `<text x="62" y="${(y + 12 + i * 13).toFixed(1)}" font-size="11.5" fill="#2a2622">${l}</text>`).join('');
    })
    .join('\n    ');
  return `<figure class="fig">
  <svg viewBox="0 0 320 470" role="img" aria-labelledby="encho-title encho-desc">
    <title id="encho-title">三遊亭圓朝と幽霊画の年表（1839〜1922年）</title>
    <desc id="encho-desc">1839年の圓朝の誕生、1855年の真打ち、1875年の怪談会、1883年の全生庵の建立、1900年の圓朝の没、1922年の幽霊画の寄贈を、年に比例した縦の軸に並べた年表。</desc>
    <rect width="320" height="470" fill="#f3efe6"/>
    <line x1="40" y1="30" x2="40" y2="${Y(1922).toFixed(1)}" stroke="#a89f92" stroke-width="2.2"/>
    <text x="62" y="450" font-size="11.5" fill="#6b6259">縦の長さは年数に比例（1年4.5px）</text>
    ${parts}
  </svg>
  <figcaption>幽霊画が全生庵に納められたのは、圓朝の没後22年の1922年です。1923年の震災で、藤浦家にあった圓朝の日記や原稿の多くが焼けました。</figcaption>
</figure>`;
}

function buildSuwaTimelineSvg(): string {
  return buildLinearTimeline('suwa', '諏方神社の年表の図', '元久2年に信濃国の諏訪大社から勧請されたと伝わり、寛永12年に現在地へ遷座したとされることを示す年表。創祀の年代には諸説あります。', [
    { x: 90, year: '1205', lines: ['信濃から勧請', 'と伝わる', '（諸説あり）'], color: '#9c6b2e' },
    { x: 230, year: '1635', lines: ['現在地へ', '遷座したとされる'], color: '#5c7a52' },
  ], '創祀の年代は承久の乱後説や平安後期説もあり、一次史料では確定していません。図の1205年は伝承の年です。');
}

function buildAsakuraTimelineSvg(): string {
  return buildLinearTimeline('asakura', '朝倉彫塑館の年表の図', '明治40年のアトリエ創設、昭和10年までの現在の姿への完成、平成13年の国登録有形文化財、平成20年の国指定名勝までの年表。', [
    { x: 42, year: '1907', lines: ['アトリエを', '構える'], color: '#9c6b2e' },
    { x: 121, year: '1935', lines: ['現在の姿に'], color: '#b5533c' },
    { x: 200, year: '2001', lines: ['国登録', '有形文化財'], color: '#5c7a52' },
    { x: 279, year: '2008', lines: ['庭園が', '国指定名勝'], color: '#2a2622' },
  ], '朝倉文夫のアトリエは28年かけて現在の姿になり、建物と庭園がそれぞれ国の文化財になりました。');
}

function buildFoodCompareSvg(): string {
  // 位置関係だけを示す模式図（縮尺なし）。台東区谷中の北に荒川区西日暮里1・2丁目、JR線をはさんだ東に東日暮里5丁目
  return `<figure class="fig">
  <svg viewBox="0 0 320 230" role="img" aria-labelledby="food-title food-desc">
    <title id="food-title">谷中・西日暮里・東日暮里の位置関係（模式図）</title>
    <desc id="food-desc">台東区谷中の北側に荒川区の西日暮里1・2丁目があり、谷中生姜の畑はそこにあった。羽二重団子の本店は、JR線をはさんだ東側の東日暮里5丁目にある。縮尺のない模式図。</desc>
    <rect width="320" height="230" fill="#f3efe6"/>
    <path d="M0 0 H320 V112 L250 118 L170 108 L90 116 L0 110 Z" fill="#e3cfa6" opacity="0.7"/>
    <path d="M0 110 L90 116 L170 108 L250 118 L320 112 V230 H0 Z" fill="#d9c9b3" opacity="0.7"/>
    <path d="M0 110 L90 116 L170 108 L250 118 L320 112" stroke="#6b6259" stroke-width="1.5" stroke-dasharray="5 4" fill="none"/>
    <path d="M172 18 C168 60 176 90 180 118 C184 150 178 190 174 224" stroke="#2a2622" stroke-width="3" stroke-dasharray="9 3" fill="none"/>
    <text x="184" y="214" font-size="11.5" fill="#2a2622">JR線</text>
    <text x="10" y="18" font-size="13" font-weight="700" fill="#9c6b2e">荒川区</text>
    <text x="10" y="132" font-size="13" font-weight="700" fill="#2a2622">台東区</text>
    <text x="270" y="106" font-size="11.5" fill="#6b6259">区境</text>
    <circle cx="22" cy="64" r="8" fill="#6f8f4e"/>
    <text x="36" y="60" font-size="12" font-weight="700" fill="#2a2622">西日暮里1・2丁目</text>
    <text x="36" y="76" font-size="11.5" fill="#2a2622">谷中本村・生姜の畑</text>
    <circle cx="200" cy="64" r="8" fill="#b5533c"/>
    <text x="214" y="60" font-size="12" font-weight="700" fill="#2a2622">東日暮里5丁目</text>
    <text x="214" y="76" font-size="11.5" fill="#2a2622">羽二重団子の本店</text>
    <circle cx="22" cy="176" r="8" fill="#9c6b2e"/>
    <text x="36" y="172" font-size="12" font-weight="700" fill="#2a2622">谷中</text>
    <text x="36" y="188" font-size="11.5" fill="#2a2622">寺町・谷中銀座・霊園</text>
    <text x="10" y="224" font-size="11.5" fill="#6b6259">模式図（縮尺なし）</text>
  </svg>
  <figcaption>谷中生姜の畑も羽二重団子の本店も、区境を越えた荒川区にあります。</figcaption>
</figure>`;
}

// トップの絵：台地の斜面に広がる寺町（模式図）。手前の低い段に木造2階建ての町家、中の段に築地塀と山門、
// 上の段に霊園の木立と墓石。五重塔は昭和32年に焼失して今は無いので描かない（2026-11-08）
export function heroSceneSvg(): string {
  const house = (x: number, gy: number, w: number) => {
    let lattice = '';
    for (let lx = x + 4; lx < x + w - 2; lx += 4) lattice += `<line x1="${lx}" y1="${gy - 18}" x2="${lx}" y2="${gy - 2}" stroke="#7a5530" stroke-width="1"/>`;
    return `<rect x="${x}" y="${gy - 22}" width="${w}" height="22" fill="#c9a274" stroke="#5a4632" stroke-width="1"/>${lattice}` +
      `<rect x="${x - 3}" y="${gy - 26}" width="${w + 6}" height="4" fill="#4a4540"/>` +
      `<rect x="${x + 2}" y="${gy - 44}" width="${w - 4}" height="18" fill="#e3d2b2" stroke="#5a4632" stroke-width="1"/>` +
      `<rect x="${x + 6}" y="${gy - 40}" width="${w - 12}" height="8" fill="#9c6b2e" opacity="0.55"/>` +
      `<path d="M${x - 4} ${gy - 44} L${x + 4} ${gy - 54} L${x + w - 4} ${gy - 54} L${x + w + 4} ${gy - 44} Z" fill="#3d3a36"/>`;
  };
  const wall = (x: number, gy: number, w: number) =>
    `<rect x="${x}" y="${gy - 20}" width="${w}" height="20" fill="#cfae80"/>` +
    `<path d="M${x} ${gy - 14} h${w} M${x} ${gy - 8} h${w}" stroke="#8a6a4a" stroke-width="1.6"/>` +
    `<rect x="${x - 2}" y="${gy - 24}" width="${w + 4}" height="4" fill="#3d3a36"/>`;
  const tree = (x: number, gy: number, r: number, c: string) =>
    `<rect x="${x - 1.5}" y="${gy - 14}" width="3" height="14" fill="#5a4632"/><circle cx="${x}" cy="${gy - 14 - r * 0.7}" r="${r}" fill="${c}"/>`;
  const stone = (x: number, gy: number, h: number) =>
    `<rect x="${x}" y="${gy - h}" width="5" height="${h}" fill="#a89f92"/><rect x="${x - 1}" y="${gy - 2}" width="7" height="2" fill="#8a8072"/>`;
  let stairs = '';
  for (let i = 0; i < 6; i++) stairs += `<rect x="${112 + i * 4}" y="${176 - i * 5}" width="${24 - i * 4}" height="5" fill="#bcb2a2"/>`;
  return `<svg viewBox="0 0 360 210" width="100%" role="img" aria-label="台地の斜面に広がる谷中の寺町の模式的な絵。手前の低い段に木造2階建ての町家、中ほどに築地塀と寺の山門、いちばん高い段に霊園の木立と墓石">
  <rect width="360" height="210" fill="#ece6da"/>
  <circle cx="62" cy="48" r="20" fill="#e6c48a" opacity="0.8"/>
  <path d="M0 120 Q120 100 220 92 T360 84 V210 H0 Z" fill="#dcd3c2"/>
  <path d="M232 118 H360 V210 H232 Z" fill="#c9bc9f"/>
  <path d="M120 148 H360 V210 H120 Z" fill="#d6c7a6"/>
  <path d="M0 178 H360 V210 H0 Z" fill="#cdbd9b"/>
  ${tree(250, 118, 13, '#6f8c62')}${tree(278, 118, 16, '#5c7a52')}${tree(312, 118, 12, '#6f8c62')}${tree(342, 118, 15, '#5c7a52')}
  ${stone(262, 118, 12)}${stone(292, 118, 14)}${stone(300, 118, 10)}${stone(326, 118, 13)}
  ${wall(140, 148, 30)}${wall(222, 148, 54)}
  <g>
    <rect x="176" y="122" width="5" height="26" fill="#7a5530"/><rect x="211" y="122" width="5" height="26" fill="#7a5530"/>
    <rect x="181" y="126" width="30" height="22" fill="#4a4540" opacity="0.35"/>
    <rect x="172" y="120" width="48" height="4" fill="#5a4632"/>
    <path d="M160 120 Q172 116 178 106 L214 106 Q220 116 232 120 Z" fill="#3d3a36"/>
    <rect x="182" y="100" width="28" height="6" fill="#3d3a36"/>
  </g>
  ${stairs}
  ${house(10, 178, 40)}${house(58, 178, 46)}
  <path d="M0 196 H360" stroke="#b3a383" stroke-width="2"/>
</svg>`;
}

const figures: Record<string, Figure> = {
  'kanto-earthquake': { html: buildTerraceFigure() },
  'yanaka-origin': { html: buildOriginTimelineSvg() },
  'march10-vs-march4': { html: buildMarch10Vs4Svg() },
  'yanaka-cemetery': { html: buildCemeteryTimelineSvg() },
  'yanesen-preservation': { html: buildPreservationTimelineSvg() },
  'okakura-tenshin': { html: buildOkakuraTimelineSvg() },
  'masaoka-shiki': { html: buildShikiTimelineSvg() },
  tennoji: { html: buildTennojiTimelineSvg() },
  industry: { html: buildYoshidayaTimelineSvg() },
  chimei: { html: buildChimeiProfileSvg() },
  zuirinji: { html: buildZuirinjiTimelineSvg() },
  kannonji: { html: buildKannonjiTimelineSvg() },
  'damaged-area': { html: buildDamagedTimelineSvg() },
  'surviving-area': { html: buildSurvivingTimelineSvg() },
  'why-yanaka-survived': { html: buildWhySurvivedSvg() },
  food: { html: buildFoodCompareSvg() },
  encho: { html: buildEnchoTimelineSvg() },
  'suwa-jinja': { html: buildSuwaTimelineSvg() },
  meisho: { html: buildAsakuraTimelineSvg() },
};

export function figureHtml(articleId: string): string | null {
  return figures[articleId]?.html ?? null;
}
