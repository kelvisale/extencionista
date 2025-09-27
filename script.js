const botao = document.querySelector('.botao-menu')
const menuLateral = document.querySelector('.menu-lateral')
const conteudo = document.querySelector('.conteudo')
const background = document.querySelector('.background')

botao.addEventListener('click', () => {
    menuLateral.classList.toggle('ativo')
    botao.classList.toggle('ativo')
    conteudo.classList.toggle('ativo')
    background.classList.toggle('ativo')
    document.body.style.backgroundColor = menuLateral.classList.contains('ativo') ?'#34495e' : '#ecf0f1'
})

background.addEventListener('click', () =>{
    menuLateral.classList.remove('ativo')
    botao.classList.remove('ativo')
    conteudo.classList.remove('ativo')
    background.classList.remove('ativo')
    document.body.style.backgroundColor ="#ecf0f1"
})




const searchInput = document.getElementById('search');

searchInput.addEventListener('input', (event)=> {
    const value = formatString(event.target.value);

    const items = document.querySelectorAll('.itens .item');
    const noResults = document.getElementById('no_results');

    let hasResults = false;

    items.forEach(item => {
        if(formatString(item.textContent).indexOf(value) !== -1){
            item.style.display = 'flex';
            hasResults = true;

        } else {
            item.style.display = 'none' ;
        }
    })

    if(hasResults) {
        noResults.style.display = 'none';
    } else {
        noResults.style.display = 'block';
    }
});

function formatString(value) {
    return value
    .toLowerCase()
    .trim();
    normalize('NFD')
    .replace(/[\U0300-\U036f]/g,'');
}

        function getNearbyPlaces() {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(position => {
                    const lat = position.coords.latitude;
                    const lon = position.coords.longitude;

                    // Consulta à API Overpass (OpenStreetMap)
                    const query = `
                        [out:json];
                        (
                          node["amenity"~"hospital|clinic|doctors|pharmacy"](around:3000, ${lat}, ${lon});
                          way["amenity"~"hospital|clinic|doctors|pharmacy"](around:3000, ${lat}, ${lon});
                          relation["amenity"~"hospital|clinic|doctors|pharmacy"](around:3000, ${lat}, ${lon});
                        );
                        out center;
                    `;

                    fetch("https://overpass-api.de/api/interpreter", {
                        method: "POST",
                        body: query
                    })
                    .then(res => res.json())
                    .then(data => {
                        const resultsList = document.getElementById("results");
                        resultsList.innerHTML = "";

                        if (data.elements.length === 0) {
                            resultsList.innerHTML = "<li>Nenhum local encontrado.</li>";
                            return;
                        }

                        data.elements.forEach(place => {
                            const name = place.tags.name || "Local sem nome";
                            const type = place.tags.amenity || "Desconhecido";
                            const item = document.createElement("li");
                            item.textContent = `${name} (${type})`;
                            resultsList.appendChild(item);
                        });
                    })
                    .catch(err => {
                        console.error("Erro ao buscar locais:", err);
                    });

                }, error => {
                    alert("Erro ao obter localização: " + error.message);
                });
            } else {
                alert("Geolocalização não suportada pelo navegador.");
            }
        }

const doencas = [
      {
        nome: "Gripe",
        sintomas: ["febre", "dor de cabeça", "coriza","Tosse seca","Dor de garganta","Nariz entupido ou escorrendo","Calafrios","Dor de cabeça"]
      },

      {
        nome: "Dengue",
        sintomas: ["Dor de cabeça intensa.", "dor atrás dos olhos", "Dores no corpo e nas articulações", "Manchas vermelhas na pele","Náuseas, vômitos e cansaço intenso"]

      },
      {
        nome: "câncer",
        sintomas: ["Urinar com frequência", "Fadiga constante", "Visão embaçada","Perda de peso sem causa aparente"]
      },



      {
        nome: "Covid",
        sintomas: ["Tosse seca", "Cansaço intenso", "Dor de cabeça e no corpo", "Perda de olfato e paladar","Dor de garganta","congestão nasal"]
      },
      {
        nome: "hipertensão",
        sintomas: ["Dor de cabeça frequente", "Tontura", "Visão turva","Falta de ar","Coração acelerado"]
      },

        {
        nome: "infarto",
        sintomas: ["pressão no peito", "Falta de ar", "Suor frio", "Tontura ou desmaio",">Náuseas ou vômitos","Ansiedade ou sensação de medo intenso"]
      },
      {
        nome: "alzheimer",
        sintomas: ["Esquecer acontecimentos recentes", "Repetir as mesmas perguntas ou histórias", "Ter dificuldade para se localizar em lugares conhecidos","Trocar palavras", "esquecer nomes", "Coração acelerado", "Perder objetos em lugares improváveis", "Aos poucos, dificuldade em tarefas do dia a dia, como cozinhar ou se vestir"]

      },



    ]

    function buscarDoencas(termo) {
      const termoLower = termo.toLowerCase();

      return doencas.filter(doenca =>
        doenca.nome.toLowerCase().includes(termoLower) ||
        doenca.sintomas.some(sintoma => sintoma.toLowerCase().includes(termoLower))
      );
    }
         

    const input = document.getElementById("pesquisa");
    const resultado = document.getElementById("resultado");

    input.addEventListener("input", () => {
      const termo = input.value.trim();
      const resultados = buscarDoencas(termo);

      resultado.innerHTML = ""; // Limpa os resultados anteriores

      if (termo === "") return;

      if (resultados.length === 0) {
        const li = document.createElement("li");
        li.textContent = "Nenhuma doença encontrada.";
        resultado.appendChild(li);
      } else {
        resultados.forEach(doenca => {
          const li = document.createElement("li");
          li.innerHTML = `<strong>${doenca.nome}</strong><br><small>Sintomas: ${doenca.sintomas.join(", ")}</small>`;
          resultado.appendChild(li);
        });
      }
    });