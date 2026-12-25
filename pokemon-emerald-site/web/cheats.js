(() => {
  'use strict';
  const shell = document.querySelector('.shell');
  if (!shell || document.querySelector('#pokemon-cheat-toggle')) return;

  const style = document.createElement('style');
  style.textContent = `
    #pokemon-cheat-toggle{position:absolute;z-index:12;top:12px;left:12px;border:1px solid #f8df83;border-radius:999px;background:#182c24eF;color:#fff4c2;padding:8px 13px;font-weight:800;font-size:13px}
    #pokemon-cheat-panel{position:absolute;z-index:20;inset:50% auto auto 50%;transform:translate(-50%,-50%);width:min(340px,calc(100% - 28px));max-height:min(78dvh,560px);overflow:auto;padding:16px;border:2px solid #e7c66a;border-radius:18px;background:#12251ff5;color:#fff8df;box-shadow:0 14px 50px #000b;font:14px system-ui,sans-serif}
    #pokemon-cheat-panel[hidden]{display:none}
    #pokemon-cheat-panel h2{margin:0 0 5px;font-size:20px}
    #pokemon-cheat-panel p{margin:0 0 12px;color:#d5dfd3;font-size:12px;line-height:1.45}
    #pokemon-cheat-panel .cheat-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px}
    #pokemon-cheat-panel button{min-height:42px;border:1px solid #f3d783;border-radius:10px;background:#315344;color:#fff;font-weight:700;padding:8px}
    #pokemon-cheat-panel button.primary{grid-column:1/-1;background:#9a6b24}
    #pokemon-cheat-panel button.close{background:#263a33;border-color:#8ca89b}
    #pokemon-cheat-result{display:block;min-height:20px;margin:10px 0;color:#b9f2c5;font-size:12px}
    .shell:fullscreen #pokemon-cheat-toggle{top:max(10px,env(safe-area-inset-top));left:max(10px,env(safe-area-inset-left))}
  `;
  document.head.append(style);

  const toggle = document.createElement('button');
  toggle.id = 'pokemon-cheat-toggle';
  toggle.type = 'button';
  toggle.textContent = '⚙ โกงเกม';
  toggle.setAttribute('aria-label', 'เปิดเมนูสูตรโกง');
  shell.append(toggle);

  const panel = document.createElement('section');
  panel.id = 'pokemon-cheat-panel';
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'true');
  panel.setAttribute('aria-label', 'เมนูสูตรโกง');
  panel.innerHTML = `
    <h2>เมนูสูตรโกง</h2>
    <p>สูตรจะปรับข้อมูลในเกม หลังเสกโปเกมอนหรือเพิ่มเงิน ให้บันทึกเกมจากเมนูในเกมเพื่อเก็บผลลงเซฟ</p>
    <div class="cheat-actions">
      <button data-cheat="money">เงินเต็ม 9,999</button>
      <button data-cheat="balls">โปเกบอล 99 ลูก</button>
      <button data-cheat="items">ไอเทมในกระเป๋าเต็ม</button>
      <button data-cheat="speed2">เร่งเกม 2 เท่า</button>
      <button data-cheat="speed4">เร่งเกม 4 เท่า</button>
      <button data-cheat="speed1">ความเร็วปกติ</button>
    </div>
    <div class="cheat-spawn">
      <strong>เสกโปเกมอน</strong>
      <label>ค้นหาโปเกมอนจากชื่อหรือหมายเลข
        <input id="cheat-pokemon-search" type="search" placeholder="พิมพ์ชื่อ เช่น Pikachu หรือ 25" autocomplete="off">
      </label>
      <label>เลือกโปเกมอน (Gen 1–3)
        <select id="cheat-species" size="6" aria-label="รายการโปเกมอน"></select>
      </label>
      <small id="cheat-pokemon-count">กำลังโหลดรายชื่อโปเกมอน…</small>
      <label>เลเวล (1–100)
        <input id="cheat-level" type="number" min="1" max="100" value="10" inputmode="numeric">
      </label>
      <label class="cheat-shiny"><input id="cheat-shiny" type="checkbox"> เสกสี Shiny</label>
      <button class="primary" data-cheat="spawn">เสกโปเกมอนเข้าทีม / กล่อง PC</button>
      <small>ตัวอย่าง: 1 Bulbasaur · 25 Pikachu · 252 Treecko · 255 Torchic · 258 Mudkip</small>
    </div>
    <button class="close" data-cheat="close">ปิดเมนู</button>
    <output id="pokemon-cheat-result" aria-live="polite"></output>
  `;
  shell.append(panel);
  const result = panel.querySelector('#pokemon-cheat-result');
  const speciesSelect = panel.querySelector('#cheat-species');
  const speciesSearch = panel.querySelector('#cheat-pokemon-search');
  const speciesCount = panel.querySelector('#cheat-pokemon-count');
  const fallbackPokemon = [
    [1,'Bulbasaur'],[2,'Ivysaur'],[3,'Venusaur'],[4,'Charmander'],[5,'Charmeleon'],[6,'Charizard'],
    [7,'Squirtle'],[8,'Wartortle'],[9,'Blastoise'],[25,'Pikachu'],[26,'Raichu'],
    [133,'Eevee'],[150,'Mewtwo'],[151,'Mew'],[152,'Chikorita'],[155,'Cyndaquil'],[158,'Totodile'],
    [252,'Treecko'],[253,'Grovyle'],[254,'Sceptile'],[255,'Torchic'],[256,'Combusken'],[257,'Blaziken'],
    [258,'Mudkip'],[259,'Marshtomp'],[260,'Swampert'],[280,'Ralts'],[300,'Skitty'],[359,'Absol'],
    [376,'Metagross'],[380,'Latias'],[381,'Latios'],[382,'Kyogre'],[383,'Groudon'],[384,'Rayquaza'],
    [385,'Jirachi'],[386,'Deoxys']
  ];
  let pokemonCatalog = fallbackPokemon;
  function renderPokemonOptions(query = '') {
    const q = query.trim().toLowerCase();
    const matches = pokemonCatalog.filter(([id, name]) => !q || String(id).includes(q) || name.toLowerCase().includes(q));
    speciesSelect.replaceChildren(...matches.map(([id, name]) => {
      const option = document.createElement('option');
      option.value = String(id);
      option.textContent = '#' + String(id).padStart(3, '0') + ' — ' + name;
      return option;
    }));
    if (matches.some(([id]) => id === 25)) speciesSelect.value = '25';
    else if (matches.length) speciesSelect.selectedIndex = 0;
    speciesCount.textContent = 'พบ ' + matches.length + ' ตัว จาก ' + pokemonCatalog.length + ' ตัว';
  }
  renderPokemonOptions();
  fetch('https://pokeapi.co/api/v2/pokemon-species?limit=386', { cache: 'force-cache' })
    .then(response => { if (!response.ok) throw new Error('catalog unavailable'); return response.json(); })
    .then(data => {
      pokemonCatalog = data.results.map((item, index) => [index + 1, item.name.replace(/-/g, ' ').replace(/\\b\\w/g, letter => letter.toUpperCase())]);
      renderPokemonOptions(speciesSearch.value);
    })
    .catch(() => { speciesCount.textContent = 'รายชื่อพื้นฐานพร้อมใช้งาน (' + pokemonCatalog.length + ' ตัว)'; });
  speciesSearch.addEventListener('input', () => renderPokemonOptions(speciesSearch.value));

  function views() {
    const game = window.pokeemerald;
    if (!game?.instance || !game?.memory) throw new Error('เกมยังโหลดไม่เสร็จ กรุณารอสักครู่');
    const instance = game.instance;
    const memory = game.memory;
    const save1Global = instance.exports.gSaveBlock1Ptr;
    const save2Global = instance.exports.gSaveBlock2Ptr;
    if (!save1Global || !save2Global) throw new Error('ไม่พบข้อมูลเซฟของเกมในรุ่นนี้');
    const dv = new DataView(memory.buffer);
    const save1 = dv.getUint32(save1Global.value, true);
    const save2 = dv.getUint32(save2Global.value, true);
    if (!save1 || !save2 || save1 + 0x3d8c > memory.buffer.byteLength || save2 + 0x0f2c > memory.buffer.byteLength) {
      throw new Error('ตำแหน่งข้อมูลเซฟไม่ถูกต้อง จึงยกเลิกสูตรเพื่อป้องกันเซฟเสีย');
    }
    const key = dv.getUint32(save2 + 0xac, true);
    return { dv, save1, key };
  }

  function setCoins() {
    const { dv, save1, key } = views();
    // Emerald stores money as an encrypted 32-bit value at SaveBlock1 + 0x490.
    const coinsAddress = save1 + 0x490;
    dv.setUint32(coinsAddress, (9999 ^ key) >>> 0, true);
    const actualCoins = (dv.getUint32(coinsAddress, true) ^ key) >>> 0;
    if (actualCoins !== 9999) throw new Error('เขียนค่าเงินไม่สำเร็จ กรุณาลองใหม่');
    return 'เพิ่มเงินเป็น 9,999 แล้ว';
  }

  function fillPocket(offset, count, maximum) {
    const { dv, save1, key } = views();
    for (let i = 0; i < count; i++) {
      const slot = save1 + offset + i * 4;
      const id = dv.getUint16(slot, true);
      if (id !== 0) dv.setUint16(slot + 2, maximum ^ (key & 0xffff), true);
    }
  }

  function setBalls() {
    const { dv, save1, key } = views();
    const offset = 0x5d8;
    const count = 30;
    let firstEmpty = -1;
    for (let i = 0; i < count; i++) {
      const slot = save1 + offset + i * 4;
      const id = dv.getUint16(slot, true);
      if (id === 4) {
        dv.setUint16(slot + 2, 99 ^ (key & 0xffff), true);
        return 'ตั้งโปเกบอลเป็น 99 ลูกแล้ว';
      }
      if (id === 0 && firstEmpty < 0) firstEmpty = slot;
    }
    if (firstEmpty < 0) throw new Error('ช่องกระเป๋าโปเกบอลเต็ม กรุณาเคลียร์ช่องก่อน');
    dv.setUint16(firstEmpty, 4, true);
    dv.setUint16(firstEmpty + 2, 99 ^ (key & 0xffff), true);
    return 'เพิ่มโปเกบอล 99 ลูกแล้ว';
  }

  function apply(action) {
    try {
      if (action === 'close') { panel.hidden = true; return; }
      if (action === 'money') result.textContent = setCoins();
      else if (action === 'balls') result.textContent = setBalls();
      else if (action === 'items') {
        fillPocket(0x560, 30, 99);
        fillPocket(0x5d8, 30, 99);
        fillPocket(0x690, 64, 99);
        fillPocket(0x790, 46, 999);
        result.textContent = 'เพิ่มจำนวนไอเทมที่มีอยู่ในกระเป๋าแล้ว';
      } else if (action === 'spawn') {
        const game = window.pokeemerald;
        const spawn = game?.instance?.exports?.MonsterQuestSpawnPokemon;
        if (typeof spawn !== 'function') throw new Error('ระบบเสกโปเกมอนยังไม่พร้อม กรุณารออัปเดตเกมใหม่');
        const species = Number(speciesSelect.value);
        const level = Number(panel.querySelector('#cheat-level').value);
        const shiny = panel.querySelector('#cheat-shiny').checked ? 1 : 0;
        if (!Number.isInteger(species) || species < 1 || species > 386) throw new Error('กรุณาเลือกโปเกมอนจากรายการ');
        if (!Number.isInteger(level) || level < 1 || level > 100) throw new Error('กรุณาใส่เลเวล 1–100');
        const code = spawn(species, level, shiny);
        if (code === 0) result.textContent = 'เสกสำเร็จ! เพิ่มเข้าทีมแล้ว อย่าลืมบันทึกเกม';
        else if (code === 1) result.textContent = 'ทีมเต็มแล้ว! ส่งโปเกมอนไปกล่อง PC สำเร็จ อย่าลืมบันทึกเกม';
        else if (code === 2) throw new Error('ทีมและกล่อง PC เต็ม ไม่สามารถเพิ่มโปเกมอนได้');
        else if (code === 3) throw new Error('หมายเลขโปเกมอนไม่ถูกต้อง');
        else if (code === 4) throw new Error('เลเวลไม่ถูกต้อง');
        else throw new Error('เสกโปเกมอนไม่สำเร็จ รหัส '+code);
      } else if (action === 'speed1' || action === 'speed2' || action === 'speed4') {
        const value = action === 'speed1' ? 1 : action === 'speed2' ? 2 : 4;
        const button = document.querySelector(`[data-speed="${value === 4 ? 2 : value}"]`);
        if (button) { button.click(); if (value === 4) button.click(); }
        result.textContent = `ปรับความเร็วเป็น ${value} เท่าแล้ว`;
      }
    } catch (error) {
      result.textContent = error.message || String(error);
    }
  }

  toggle.addEventListener('click', () => { panel.hidden = !panel.hidden; });
  panel.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-cheat]');
    if (button) apply(button.dataset.cheat);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') panel.hidden = true;
  });
})();
