
    const CONDITIONS = [
      {
        id: 'burn_1',
        type: 'human',
        name: 'Burn — Superficial (1st degree)',
        img: '/asset/DR (1).jpg',
        summary: 'Superficial burn affecting the outer skin layer.',
        symptoms: ['Redness', 'Pain', 'Mild swelling'],
        steps: [
          'Cool the area under running cool (not icy) water for 10–20 minutes.',
          'Remove tight items (rings, watches) from the area if possible.',
          'Cover with a sterile non-stick dressing or clean cloth.',
          'Avoid applying ointments if the burn is large without medical advice.'
        ],
        otc: 'Paracetamol (acetaminophen) for pain relief; hydrate the patient.',
        note: 'If the burn is large, deep, affects face/hands/genitals, or blisters appear — contact the medical team immediately.'
      },

      {
  id: 'arthritis_pain',
  type: 'human',
  name: 'Arthritis Pain',
  img: '/assets/arthritis_pain.jpg',
  summary: 'Joint inflammation causing pain, stiffness, and reduced mobility.',
  symptoms: [
    'Joint pain and swelling',
    'Stiffness, especially in the morning',
    'Warm or tender joints',
    'Reduced range of motion'
  ],
  steps: [
    'Rest the affected joint and avoid strain.',
    'Apply warm compress to reduce stiffness.',
    'Keep the joint elevated if swelling is present.',
    'Do gentle stretching if pain is mild.'
  ],
  otc: 'Paracetamol for pain relief. Avoid strong medications without doctor advice.',
  note: 'Chronic or worsening arthritis requires medical evaluation.'
}
,
{
  id: 'neck_pain',
  type: 'human',
  name: 'Neck Pain',
  img: '/asset/Arithics Pain.jpg',
  summary: 'Discomfort in the neck area often caused by muscle strain or poor posture.',
  symptoms: [
    'Stiffness or difficulty moving neck',
    'Muscle tightness',
    'Headache starting from the neck area'
  ],
  steps: [
    'Rest and avoid sudden neck movements.',
    'Apply warm towel for 15–20 minutes.',
    'Gently massage the sore area.',
    'Maintain proper posture when sitting or using a phone.'
  ],
  otc: 'Paracetamol for mild pain relief.',
  note: 'If neck pain follows injury or causes numbness/weakness, contact a doctor.'
}
,
{
  id: 'lower_back_pain',
  type: 'human',
  name: 'Lower Back Pain',
  img: '/asset/Lower Back Pain.jpg',
  summary: 'Pain in the lower spine area usually caused by strain or poor posture.',
  symptoms: [
    'Sharp or dull pain in lower back',
    'Difficulty bending or standing straight',
    'Muscle tightness'
  ],
  steps: [
    'Rest and avoid heavy lifting.',
    'Use warm compress on the lower back.',
    'Do light stretching if pain is not severe.',
    'Maintain good sitting posture.'
  ],
  otc: 'Paracetamol for temporary pain relief.',
  note: 'Severe or persistent pain needs medical attention.'
}
,
{
  id: 'nerve_electric_pain',
  type: 'human',
  name: 'Electric Sensation Pain',
  img: '/assets/electric_sensation.jpg',
  summary: 'A nerve-related sharp or electric-like pain often caused by nerve irritation.',
  symptoms: [
    'Sharp electric shock feeling',
    'Tingling or numbness',
    'Pain triggered by movement'
  ],
  steps: [
    'Rest the affected area.',
    'Avoid activities that trigger the pain.',
    'Use warm compress to relax the nerve area.'
  ],
  otc: 'Paracetamol only for mild discomfort.',
  note: 'Electric shock sensations often involve nerves — seek medical evaluation.'
}
,
{
  id: 'general_infections',
  type: 'human',
  name: 'General Infections',
  img: '/asset/Infection.jpg',
  summary: 'Infections occur when harmful microorganisms grow inside the body.',
  symptoms: [
    'Fever or body heat',
    'Weakness and tiredness',
    'Pain depending on infection area',
    'Unusual discharge, odor, or swelling'
  ],
  steps: [
    'Maintain hygiene and drink clean water.',
    'Rest and avoid stress on the body.',
    'Avoid self-medicating with strong antibiotics.'
  ],
  otc: 'Oral rehydration salts and paracetamol for fever only.',
  note: 'Infections must be discussed privately with a medical professional.'
}
,
{
  id: 'breast_cancer',
  type: 'human',
  name: 'Breast Cancer',
  img: '/asset/Breast Cancer.jpg',
  summary: 'A disease where abnormal breast cells grow uncontrollably.',
  symptoms: [
    'Lump or thickened area around the breast',
    'Changes in breast shape or size',
    'Nipple discharge or inversion',
    'Skin dimpling or redness'
  ],
  steps: [
    'Perform gentle self-check to note any changes.',
    'Avoid pressing or massaging lumps.',
    'Seek medical screening as soon as possible.'
  ],
  otc: 'No over-the-counter medication for cancer.',
  note: 'Early detection saves lives. Medical consultation is necessary.'
}
,
{
  id: 'lung_cancer',
  type: 'human',
  name: 'Lung Cancer',
  img: '/assets/lung_cancer.jpg',
  summary: 'A condition where abnormal cells grow in lung tissues.',
  symptoms: [
    'Persistent cough',
    'Chest pain',
    'Shortness of breath',
    'Unexplained weight loss'
  ],
  steps: [
    'Avoid smoking or smoke exposure.',
    'Rest in fresh air environment.',
    'Monitor any breathing difficulties.'
  ],
  otc: 'No OTC medication for lung cancer.',
  note: 'Immediate medical examination is required.'
}
,
      // VETERINARY 
{
  id: 'fmd_cattle',
  type: 'veterinary',
  name: 'Foot and Mouth Disease (FMD)',
  img: '/asset/fmd.JPG',
  summary: 'A highly contagious viral disease affecting cloven-hoofed animals.',
  symptoms: [
    'Blisters on mouth, feet, and teats',
    'Fever and drooling',
    'Lameness',
    'Loss of appetite'
  ],
  steps: [
    'Isolate affected animals immediately.',
    'Disinfect all equipment and footwear.',
    'Provide soft food and plenty of water.',
    'Avoid moving animals to prevent spread.'
  ],
  otc: 'Supportive hydration only — no OTC cure.',
  note: 'Report to veterinary authorities. Requires strict control and vaccination.'
}
,{
  id: 'pasteurellosis',
  type: 'veterinary',
  name: 'Bovine Pasteurellosis (Shipping Fever)',
  img: '/asset/shipping fever.jpeg',
  summary: 'A bacterial infection affecting cattle, often triggered by stress.',
  symptoms: [
    'Coughing and difficulty breathing',
    'Nasal discharge',
    'Fever and depression',
    'Loss of appetite'
  ],
  steps: [
    'Reduce stress by providing calm environment.',
    'Ensure adequate ventilation.',
    'Offer clean water and light feed.',
    'Isolate severely sick animals.'
  ],
  otc: 'Electrolyte solutions to prevent dehydration.',
  note: 'Veterinary diagnosis required; may become severe quickly.'
}
,{
  id: 'pot_belly',
  type: 'veterinary',
  name: 'Pot Belly (Fluid Build-Up)',
  img: '/asset/po.JPG',
  summary: 'Abdominal swelling caused by fluid accumulation.',
  symptoms: [
    'Distended swollen abdomen',
    'Difficulty breathing',
    'Loss of appetite',
    'Vomiting or diarrhea'
  ],
  steps: [
    'Keep the animal calm and rested.',
    'Provide clean drinking water.',
    'Monitor breathing rate.',
    'Avoid giving heavy meals.'
  ],
  otc: 'No OTC treatment — requires diagnosis.',
  note: 'Contact a veterinarian promptly as it may be heart, liver, or kidney related.'
}
,
{
  id: 'neurogenic_dry_eye',
  type: 'human',
  name: 'Neurogenic Dry Eye',
  img: '/asset/Neurogenic.jpeg',
  summary: 'A condition caused by nerve damage leading to reduced tear production.',
  symptoms: [
    'Dry or gritty eyes',
    'Vision blurriness',
    'Light sensitivity',
    'Burning sensation'
  ],
  steps: [
    'Avoid screen use for long hours.',
    'Use clean warm compress on eyes.',
    'Blink frequently and stay hydrated.'
  ],
  otc: 'Artificial tears or lubricating eye drops.',
  note: 'See an eye specialist for examination and proper treatment.'
}
,{
  id: 'ringworm',
  type: 'human',
  name: 'Dermatophytosis (Ringworm)',
  img: '/asset/Dermatophytosis.jpeg',
  summary: 'A fungal infection affecting skin, hair, and nails.',
  symptoms: [
    'Circular itchy red lesions',
    'Hair loss in affected areas',
    'Scaling or crusting',
    'Inflamed skin'
  ],
  steps: [
    'Wash affected area with mild soap and water.',
    'Keep the skin dry and clean.',
    'Avoid sharing towels, clothing, or grooming tools.',
    'Disinfect surroundings and bedding.'
  ],
  otc: 'Topical antifungal creams (e.g., clotrimazole) can help.',
  note: 'Seek medical attention if lesions spread or do not improve in 1 week.'
}
,{
  id: 'uterine_prolapse',
  type: 'veterinary',
  name: 'Uterine Prolapse (Livestock)',
  img: '/asset/Uterine prolapse.jpeg',
  summary: 'The uterus protrudes after giving birth; a medical emergency.',
  symptoms: [
    'Visible uterus outside the body',
    'Bleeding or discharge',
    'Straining',
    'Weakness or loss of appetite'
  ],
  steps: [
    'Do NOT attempt to push it back without training.',
    'Keep the prolapsed uterus clean and moist using a clean cloth with warm water.',
    'Prevent the animal from lying down if possible.',
    'Call a veterinarian immediately.'
  ],
  otc: 'No OTC — emergency vet attention required.',
  note: 'Common after difficult births. Always seek emergency veterinary care.'
}
,
{
  id: 'mange_animals',
  type: 'veterinary',
  name: 'Mange (Skin Mite Infestation)',
  img: '/asset/mange.jpeg',
  summary: 'A skin disease caused by mites such as Sarcoptes, Demodex, or Psoroptes.',
  symptoms: [
    'Intense itching and scratching',
    'Hair loss and skin lesions',
    'Crusting or thickened skin',
    'Redness and inflammation'
  ],
  steps: [
    'Isolate affected animal to prevent spread.',
    'Clean and disinfect bedding, mats, and tools.',
    'Bathe the animal with mild antiseptic shampoo.',
    'Avoid scratching to prevent wounds.'
  ],
  otc: 'Mild antiseptic wash; supportive vitamins.',
  note: 'Needs veterinarian examination for proper mite identification and treatment.'
}
, {
  id: 'mycoplasma_turkey',
  type: 'veterinary',
  name: 'Mycoplasma Infection (Turkeys)',
  img: '/asset/Mycoplasma gallisepicum.jpeg',
  summary: 'Respiratory disease caused by Mycoplasma gallisepticum or Mycoplasma meleagridis.',
  symptoms: [
    'Coughing, sneezing, nasal discharge',
    'Swollen eyes and sinuses',
    'Labored breathing',
    'Reduced growth and egg production'
  ],
  steps: [
    'Isolate affected birds.',
    'Improve ventilation and reduce dust.',
    'Provide warm housing and electrolyte water.',
    'Disinfect equipment, boots, and surroundings.'
  ],
  otc: 'Electrolytes and multivitamins for support.',
  note: 'Mycoplasma requires veterinary diagnosis. Good hygiene and vaccination reduce spread.'
}
, {
  id: 'infectious_coryza',
  type: 'veterinary',
  name: 'Infectious Coryza (Chickens)',
  img: '/asset/Infectious Coryza.jpeg',
  summary: 'A bacterial respiratory infection caused by Avibacterium paragallinarum.',
  symptoms: [
    'Swollen face, eyes, and wattles',
    'Nasal discharge and sneezing',
    'Coughing and labored breathing',
    'Loss of appetite and weight loss'
  ],
  steps: [
    'Isolate affected birds immediately.',
    'Maintain clean, dry, and warm housing.',
    'Provide clean drinking water with electrolytes.',
    'Disinfect feeders, drinkers, and housing equipment.'
  ],
  otc: 'Electrolytes and vitamins for poultry to support hydration and recovery.',
  note: 'Requires veterinary confirmation and treatment. Prevent with vaccination and strict biosecurity.'
}
   ];

    /* ===========================
       Render results
       =========================== */
    const resultsEl = document.getElementById('results');
    const qEl = document.getElementById('q');
    const filterEl = document.getElementById('typeFilter');
    const modalWrap = document.getElementById('modalWrap');
    const modalImg = document.getElementById('modalImg');
    const modalTitle = document.getElementById('modalTitle');
    const modalType = document.getElementById('modalType');
    const modalSymptoms = document.getElementById('modalSymptoms');
    const modalSteps = document.getElementById('modalSteps');
    const modalOTC = document.getElementById('modalOTC');
    const modalNote = document.getElementById('modalNote');

    function renderCards(list = CONDITIONS){
      resultsEl.innerHTML = '';
      if(!list.length){
        resultsEl.innerHTML = '<div style="padding:18px; background:#fff; border-radius:12px; box-shadow:0 6px 18px rgba(11,110,253,0.04)">No results. Try another search.</div>';
        return;
      }
      list.forEach(item => {
        const card = document.createElement('article');
        card.className = 'card';
        card.setAttribute('tabindex','0');
        card.innerHTML = `
          <img class="thumb" src="${item.img}" alt="${item.name}" loading="lazy" />
          <div class="body">
            <div class="title">${escapeHtml(item.name)}</div>
            <div class="meta">${escapeHtml(item.summary)} <span style="display:block; margin-top:6px;"><strong>Type:</strong> ${item.type}</span></div>
          </div>
        `;
        card.addEventListener('click', ()=> openModal(item));
        card.addEventListener('keypress', (e)=> { if(e.key==='Enter') openModal(item); });
        resultsEl.appendChild(card);
      });
    }

    function applyFilter(){
      const q = qEl.value.trim().toLowerCase();
      const t = filterEl.value;
      let res = CONDITIONS.filter(c => t === 'all' || c.type === t);
      if(q) res = res.filter(c => (c.name + ' ' + c.summary + ' ' + c.steps.join(' ') + ' ' + c.symptoms.join(' ')).toLowerCase().includes(q));
      renderCards(res);
    }

    document.getElementById('searchBtn').addEventListener('click', applyFilter);
    qEl.addEventListener('input', ()=> { if(qEl.value.length === 0) applyFilter(); });
    filterEl.addEventListener('change', applyFilter);

    /* ===========================
       Modal / Contact handlers
       =========================== */
function openModal(item){
      modalImg.src = item.img;
      modalImg.alt = item.name;
      modalTitle.textContent = item.name;
      modalType.textContent = 'Type: ' + item.type;
      modalSymptoms.innerHTML = item.symptoms.map(s => `<li>${escapeHtml(s)}</li>`).join('');
      modalSteps.innerHTML = item.steps.map(s => `<li>${escapeHtml(s)}</li>`).join('');
      modalOTC.innerHTML = item.otc ? `<div style="margin-top:8px"><strong>Safe OTC examples:</strong> <span class="muted">${escapeHtml(item.otc)}</span></div>` : '';
      modalNote.textContent = item.note || '';
      modalWrap.style.display = 'flex';
      modalWrap.setAttribute('aria-hidden','false');
      // set up actions
      document.getElementById('contactTeam').onclick = ()=> contactTeam(item);
      document.getElementById('reportIssue').onclick = ()=> reportIssue(item);
      document.getElementById('closeModal').onclick = closeModal;
    }

    function closeModal(){
      modalWrap.style.display = 'none';
      modalWrap.setAttribute('aria-hidden','true');
    }

    // placeholder: open chat/contact form (hook to backend or show contact panel)
    function contactTeam(item){
      // Replace with your chatbox or contact form route
      // Example: open chat modal, or POST to /api/contact with item.id & user details
      alert('Contacting medical/veterinary team about: ' + item.name + '\\nIn production, send request to your contact API or open chat.');
    }

    // placeholder: report that first aid didn't work
    function reportIssue(item){
      // Replace with a POST to /api/alerts { conditionId:item.id, message }
      alert('Report submitted: "' + item.name + '" — team will review. In production send to /api/alerts.');
    }

    /* floating contact quick action */
    document.getElementById('floatingContact').addEventListener('click', ()=> {
      // open contact / chat
      alert('Open contact/chat with medical or veterinary team. Hook this to your chat system.');
    });

    // accessible escape to close modal
    window.addEventListener('keydown', (e)=> { if(e.key === 'Escape') closeModal(); });

    // small helper to avoid XSS in inserted HTML
    function escapeHtml(str){
      if(!str) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    // initial render
    renderCards(CONDITIONS);

    /* ------------
       Integration notes (how to wire to backend)
       - Replace CONDITIONS array with an API call to GET /api/conditions
       - Hook contactTeam() to POST /api/contact (body: { conditionId, userContact, message })
       - Hook reportIssue() to POST /api/alerts (body: { conditionId, message, timestamp })
       - Add authentication for doctors/admins to manage condition entries
       ------------- */
