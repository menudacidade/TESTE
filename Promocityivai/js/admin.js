/* --- JS DO ADMIN (CRUD COMPLETO) --- */

let editingLojaId = null;
let editingPromoId = null;
let editingStoryId = null;

// 1. Login Simples
function checkLogin() {
  const pass = document.getElementById('adminPass').value;
  if (pass === "admin123") {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminContent').style.display = 'block';
    loadAdminData(); // Carrega as listas ao entrar
  } else {
    alert("Senha incorreta!");
  }
}

function showTab(tabName) {
  document.querySelectorAll('[id^="tab-"]').forEach(el => el.classList.add('d-none'));
  document.querySelectorAll('[id^="btn-tab-"]').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('[id^="mob-tab-"]').forEach(el => el.classList.remove('active'));
  
  document.getElementById(`tab-${tabName}`).classList.remove('d-none');
  
  const btnDesk = document.getElementById(`btn-tab-${tabName}`);
  const btnMob = document.getElementById(`mob-tab-${tabName}`);
  if(btnDesk) btnDesk.classList.add('active');
  if(btnMob) btnMob.classList.add('active');
}

function toggleForm(formId) {
  const form = document.getElementById(formId);
  if (form.style.display === 'none') {
    form.style.display = 'block';
  } else {
    form.style.display = 'none';
  }
}

// 2. Carregar Listas (Realtime Listener)
function loadAdminData() {
  if(!db) return;

  // Listen Lojas
  db.ref('comercios').on('value', (snapshot) => {
    const div = document.getElementById('listaLojas');
    div.innerHTML = '';
    
    if(!snapshot.exists()) {
      div.innerHTML = '<p>Nenhuma loja cadastrada.</p>';
      return;
    }

    snapshot.forEach((child) => {
      const key = child.key;
      const data = child.val();
      
      const item = document.createElement('div');
      item.className = 'admin-item';
      item.innerHTML = `
        <img src="${data.logo}" class="admin-item-img">
        <div class="admin-item-content">
          <div class="admin-item-title">${data.nome}</div>
          <div class="admin-item-sub">${data.categoria} | ID: ${data.id}</div>
        </div>
        <div class="admin-actions">
          <button class="btn-sm btn-edit" onclick="editLoja('${key}')"><i class='bx bx-pencil'></i></button>
          <button class="btn-sm btn-delete" onclick="deleteItem('comercios', '${key}')"><i class='bx bx-trash'></i></button>
        </div>
      `;
      div.appendChild(item);
    });
  });

  // Listen Promos
  db.ref('promocoes').on('value', (snapshot) => {
    const div = document.getElementById('listaPromos');
    div.innerHTML = '';
    
    if(!snapshot.exists()) {
      div.innerHTML = '<p>Nenhuma promoção cadastrada.</p>';
      return;
    }

    snapshot.forEach((child) => {
      const key = child.key;
      const data = child.val();
      
      const item = document.createElement('div');
      item.className = 'admin-item';
      item.innerHTML = `
        <img src="${data.imagem}" class="admin-item-img">
        <div class="admin-item-content">
          <div class="admin-item-title">${data.titulo}</div>
          <div class="admin-item-sub">Loja ID: ${data.commerceId} | R$ ${data.preco}</div>
        </div>
        <div class="admin-actions">
          <button class="btn-sm btn-edit" onclick="editPromo('${key}')"><i class='bx bx-pencil'></i></button>
          <button class="btn-sm btn-delete" onclick="deleteItem('promocoes', '${key}')"><i class='bx bx-trash'></i></button>
        </div>
      `;
      div.appendChild(item);
    });
  });

  // Listen Stories
  db.ref('stories').on('value', (snapshot) => {
    const div = document.getElementById('listaStories');
    div.innerHTML = '';
    
    if(!snapshot.exists()) {
      div.innerHTML = '<p>Nenhum story cadastrado.</p>';
      return;
    }

    snapshot.forEach((child) => {
      const key = child.key;
      const data = child.val();
      
      const item = document.createElement('div');
      item.className = 'admin-item';
      item.innerHTML = `
        <img src="${data.imagem}" class="admin-item-img" style="height: 80px; width: 50px;">
        <div class="admin-item-content">
          <div class="admin-item-title">${data.titulo}</div>
          <div class="admin-item-sub">Loja ID: ${data.commerceId}</div>
        </div>
        <div class="admin-actions">
          <button class="btn-sm btn-edit" onclick="editStory('${key}')"><i class='bx bx-pencil'></i></button>
          <button class="btn-sm btn-delete" onclick="deleteItem('stories', '${key}')"><i class='bx bx-trash'></i></button>
        </div>
      `;
      div.appendChild(item);
    });
  });
}

// 3. Funções de Ação
window.deleteItem = (type, key) => {
  if(confirm("Tem certeza que deseja excluir este item?")) {
    db.ref(type + '/' + key).remove();
  }
}

window.editLoja = (key) => {
  db.ref('comercios/' + key).once('value').then(snap => {
    const data = snap.val();
    const form = document.getElementById('formLoja');
    
    form.nome.value = data.nome;
    form.categoria.value = data.categoria;
    form.plano.value = data.plano;
    form.telefone.value = data.telefone;
    form.logoUrl.value = data.logo;
    form.capaUrl.value = data.capa;
    
    editingLojaId = key;
    document.getElementById('formLojaContainer').style.display = 'block';
    window.scrollTo(0,0);
  });
}

window.editPromo = (key) => {
  db.ref('promocoes/' + key).once('value').then(snap => {
    const data = snap.val();
    const form = document.getElementById('formPromo');
    
    form.commerceId.value = data.commerceId;
    form.titulo.value = data.titulo;
    form.preco.value = data.preco;
    form.precoOriginal.value = data.precoOriginal;
    form.imagemUrl.value = data.imagem;
    
    editingPromoId = key;
    document.getElementById('formPromoContainer').style.display = 'block';
    window.scrollTo(0,0);
  });
}

window.editStory = (key) => {
  db.ref('stories/' + key).once('value').then(snap => {
    const data = snap.val();
    const form = document.getElementById('formStory');
    
    form.commerceId.value = data.commerceId;
    form.titulo.value = data.titulo;
    form.imagemUrl.value = data.imagem;
    
    editingStoryId = key;
    document.getElementById('formStoryContainer').style.display = 'block';
    window.scrollTo(0,0);
  });
}

window.cancelEdit = (type) => {
  if(type === 'loja') {
    editingLojaId = null;
    document.getElementById('formLoja').reset();
    document.getElementById('formLojaContainer').style.display = 'none';
  } else if (type === 'promo') {
    editingPromoId = null;
    document.getElementById('formPromo').reset();
    document.getElementById('formPromoContainer').style.display = 'none';
  } else {
    editingStoryId = null;
    document.getElementById('formStory').reset();
    document.getElementById('formStoryContainer').style.display = 'none';
  }
}

// 4. Salvar/Editar LOJA
document.getElementById('formLoja').addEventListener('submit', (e) => {
  e.preventDefault();
  if(!db) { alert("Firebase não configurado!"); return; }

  const formData = new FormData(e.target);
  const logoFile = formData.get('logoFile');
  const capaFile = formData.get('capaFile');

  // Se for edição, precisamos manter a imagem antiga se não enviou nova
  db.ref('comercios/' + (editingLojaId || 'temp')).once('value').then(snap => {
    const oldData = snap.val() || {};
    
    // Lógica Imagem Logo: Se tem arquivo -> usa nome. Se não -> usa hidden input (edição) ou placeholder
    let logoPath = formData.get('logoUrl') || "https://placehold.co/200";
    if(logoFile && logoFile.name) logoPath = "assets/img/" + logoFile.name;

    let capaPath = formData.get('capaUrl') || "https://placehold.co/800";
    if(capaFile && capaFile.name) capaPath = "assets/img/" + capaFile.name;

    const payload = {
      id: oldData.id || Date.now(),
      nome: formData.get('nome'),
      slug: formData.get('nome').toLowerCase().replace(/ /g, '-'),
      categoria: formData.get('categoria'),
      descricao: "Descrição padrão.",
      logo: logoPath,
      capa: capaPath,
      endereco: "Endereço a definir",
      telefone: formData.get('telefone'),
      mapa: "#",
      horario: "09h às 18h",
      plano: formData.get('plano'),
      views: oldData.views || 0,
      likes: oldData.likes || 0
    };

    if (editingLojaId) {
      db.ref('comercios/' + editingLojaId).update(payload).then(() => {
        alert("Loja atualizada!");
        cancelEdit('loja');
      });
    } else {
      db.ref('comercios').push(payload).then(() => {
        alert("Loja criada!");
        e.target.reset();
      });
    }
  });
});

// 5. Salvar/Editar PROMO
document.getElementById('formPromo').addEventListener('submit', (e) => {
  e.preventDefault();
  if(!db) return;

  const formData = new FormData(e.target);
  const imgFile = formData.get('imagemFile');

  db.ref('promocoes/' + (editingPromoId || 'temp')).once('value').then(snap => {
    const oldData = snap.val() || {};
    
    let imgPath = formData.get('imagemUrl') || "https://placehold.co/600";
    if(imgFile && imgFile.name) imgPath = "assets/img/" + imgFile.name;

    const payload = {
      id: oldData.id || `promo_${Date.now()}`,
      commerceId: parseInt(formData.get('commerceId')),
      titulo: formData.get('titulo'),
      descricao: "",
      preco: formData.get('preco'),
      precoOriginal: formData.get('precoOriginal'),
      imagem: imgPath,
      inicio: new Date().toISOString().split('T')[0],
      fim: "2025-12-31",
      ativa: true,
      destaque: true
    };

    if (editingPromoId) {
      db.ref('promocoes/' + editingPromoId).update(payload).then(() => {
        alert("Promoção atualizada!");
        cancelEdit('promo');
      });
    } else {
      db.ref('promocoes').push(payload).then(() => {
        alert("Promoção criada!");
        e.target.reset();
      });
    }
  });
});

// 6. Salvar/Editar STORY (NOVO!)
document.getElementById('formStory').addEventListener('submit', (e) => {
  e.preventDefault();
  if(!db) return;

  const formData = new FormData(e.target);
  const imgFile = formData.get('imagemFile');

  db.ref('stories/' + (editingStoryId || 'temp')).once('value').then(snap => {
    const oldData = snap.val() || {};
    
    let imgPath = formData.get('imagemUrl') || "https://placehold.co/1080x1920";
    if(imgFile && imgFile.name) imgPath = "assets/img/" + imgFile.name;

    const payload = {
      id: oldData.id || `story_${Date.now()}`,
      commerceId: parseInt(formData.get('commerceId')),
      titulo: formData.get('titulo'),
      imagem: imgPath,
      viewed: false
    };

    if (editingStoryId) {
      db.ref('stories/' + editingStoryId).update(payload).then(() => {
        alert("Story atualizado!");
        cancelEdit('story');
      });
    } else {
      db.ref('stories').push(payload).then(() => {
        alert("Story criado!");
        e.target.reset();
      });
    }
  });
});
