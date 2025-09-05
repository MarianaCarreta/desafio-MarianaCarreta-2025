// topo do arquivo (fora da classe)
const animais = {
  Rex:   { tipo: 'cão',    brinquedos: ['RATO', 'BOLA'] },
  Mimi:  { tipo: 'gato',   brinquedos: ['BOLA', 'LASER'] },
  Fofo:  { tipo: 'gato',   brinquedos: ['BOLA', 'RATO', 'LASER'] },
  Zero:  { tipo: 'gato',   brinquedos: ['RATO', 'BOLA'] },
  Bola:  { tipo: 'cão',    brinquedos: ['CAIXA', 'NOVELO'] },
  Bebe:  { tipo: 'cão',    brinquedos: ['LASER', 'RATO', 'BOLA'] },
  Loco:  { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
};

// verifica se listaPessoa contém a listaAnimal de forma contígua
function contemSequenciaContigua(listaPessoa, listaAnimal) {
  for (let i = 0; i <= listaPessoa.length - listaAnimal.length; i++) {
    let fatia = listaPessoa.slice(i, i + listaAnimal.length);
    if (fatia.join(',') === listaAnimal.join(',')) {
      return true;
    }
  }
  return false;
}

// verifica se listaPessoa contém listaAnimal em ordem (não precisa ser contígua)
function contemOrdem(listaPessoa, listaAnimal) {
  let animalIndex = 0;
  for (const brinquedo of listaPessoa) {
    if (brinquedo === listaAnimal[animalIndex]) {
      animalIndex++;
    }
    if (animalIndex === listaAnimal.length) {
      return true;
    }
  }
  return false;
}

// verifica se listaPessoa contém todos os brinquedos (ordem não importa)
function contemTodos(listaPessoa, listaAnimal) {
  return listaAnimal.every(b => listaPessoa.includes(b));
}

class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const pessoa1 = brinquedosPessoa1.split(',');
    const pessoa2 = brinquedosPessoa2.split(',');
    const listaAnimais = ordemAnimais.split(',');

    // --- 1. BLOCO DE VALIDAÇÃO ---
    const animaisValidos = Object.keys(animais);
    const animaisUnicos = new Set(listaAnimais);

    if (animaisUnicos.size !== listaAnimais.length) {
      return { erro: 'Animal inválido', lista: null };
    }
    for (const animalNome of listaAnimais) {
      if (!animaisValidos.includes(animalNome)) {
        return { erro: 'Animal inválido', lista: null };
      }
    }

    const todosBrinquedosValidos = new Set();
    for (const animal of Object.values(animais)) {
      animal.brinquedos.forEach(b => todosBrinquedosValidos.add(b));
    }

    const brinquedosUnicosP1 = new Set(pessoa1);
    if (brinquedosUnicosP1.size !== pessoa1.length) {
      return { erro: 'Brinquedo inválido', lista: null };
    }
    for (const brinquedo of pessoa1) {
      if (!todosBrinquedosValidos.has(brinquedo)) {
        return { erro: 'Brinquedo inválido', lista: null };
      }
    }

    const brinquedosUnicosP2 = new Set(pessoa2);
    if (brinquedosUnicosP2.size !== pessoa2.length) {
      return { erro: 'Brinquedo inválido', lista: null };
    }
    for (const brinquedo of pessoa2) {
      if (!todosBrinquedosValidos.has(brinquedo)) {
        return { erro: 'Brinquedo inválido', lista: null };
      }
    }

    // --- 2. BLOCO DA LÓGICA PRINCIPAL ---
    const resultado = [];
    let adocaoPessoa1 = 0;
    let adocaoPessoa2 = 0;

    for (const nomeAnimal of listaAnimais) {
      const animal = animais[nomeAnimal];
      const brinquedosAnimal = animal.brinquedos;

      let podeAdotarP1 = false;
      let podeAdotarP2 = false;

      if (animal.tipo === 'jabuti') {
        podeAdotarP1 = contemTodos(pessoa1, brinquedosAnimal) && adocaoPessoa1 > 0;
        podeAdotarP2 = contemTodos(pessoa2, brinquedosAnimal) && adocaoPessoa2 > 0;
      } else if (animal.tipo === 'cão') {
        podeAdotarP1 = contemOrdem(pessoa1, brinquedosAnimal);
        podeAdotarP2 = contemOrdem(pessoa2, brinquedosAnimal);
      } else if (animal.tipo === 'gato') {
        podeAdotarP1 = contemOrdem(pessoa1, brinquedosAnimal);
        podeAdotarP2 = contemOrdem(pessoa2, brinquedosAnimal);
      }

      if (podeAdotarP1 && podeAdotarP2) {
        resultado.push(`${nomeAnimal} - abrigo`);
      } else if (podeAdotarP1 && adocaoPessoa1 < 3) {
        resultado.push(`${nomeAnimal} - pessoa 1`);
        adocaoPessoa1++;
      } else if (podeAdotarP2 && adocaoPessoa2 < 3) {
        resultado.push(`${nomeAnimal} - pessoa 2`);
        adocaoPessoa2++;
      } else {
        resultado.push(`${nomeAnimal} - abrigo`);
      }
    }

    // --- 3. BLOCO DE ORDENAÇÃO E RETORNO FINAL ---
    resultado.sort(); // ordena por nome do animal (ordem alfabética)
    return { lista: resultado, erro: null };
  }
}

export { AbrigoAnimais as AbrigoAnimais }; 