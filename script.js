let jogadores = JSON.parse(localStorage.getItem("ranking")) || [];

function salvar(){
  localStorage.setItem("ranking", JSON.stringify(jogadores));
}

function mostrar(id){
  document.querySelectorAll(".box").forEach(b=>b.style.display="none");
  document.getElementById(id).style.display="block";
  if(id=="ranking") atualizarRanking();
}

function atualizarRanking(){
  let box = document.getElementById("ranking");
  if(!box) return;

  jogadores.sort((a,b)=>b.kills - a.kills);

  box.innerHTML="<h2>Ranking Geral</h2>";
  jogadores.forEach((j,i)=>{
    box.innerHTML+=`
      <div class="jogador">
      #${i+1} - ${j.nome} | Kills: ${j.kills}
      </div>`;
  });
}

function login(){
  if(user.value=="adm123" && pass.value=="adm456"){
    loginBox.style.display="none";
    painel.style.display="block";
    atualizarADM();
  } else alert("Login inválido");
}

function addJogador(){
  let nome = document.getElementById("nome").value;
  let kills = parseInt(document.getElementById("kills").value);

  let j = jogadores.find(x=>x.nome==nome);
  if(j){
    j.kills = kills;
  } else {
    jogadores.push({nome, kills});
  }
  salvar();
  atualizarADM();
}

function atualizarADM(){
  let box = document.getElementById("listaADM");
  if(!box) return;
  box.innerHTML="";
  jogadores.forEach(j=>{
    box.innerHTML+=`
      <div class="jogador">
      ${j.nome} - ${j.kills} kills
      </div>`;
  });
}

setInterval(()=>{
  jogadores = JSON.parse(localStorage.getItem("ranking")) || [];
  atualizarRanking();
},5000);
