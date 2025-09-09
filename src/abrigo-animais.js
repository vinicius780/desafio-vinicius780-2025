

export class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {

  const animais = {
    Rex: { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
    Mimi: { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
    Fofo: { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
    Zero: { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
    Bola: { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
    Bebe: { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
    Loco: { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
  };

  const brinquedosValidos = ['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'];

  
  function temDuplicata(lista) {
    return new Set(lista).size !== lista.length;
  }


  const listaPessoa1 = brinquedosPessoa1.split(',').map(b => b.trim());
  const listaPessoa2 = brinquedosPessoa2.split(',').map(b => b.trim());
  const listaOrdemAnimais = ordemAnimais.split(',').map(a => a.trim());

  const pessoa1Invalida = temDuplicata(listaPessoa1) || listaPessoa1.some(b => !brinquedosValidos.includes(b));
  const pessoa2Invalida = temDuplicata(listaPessoa2) || listaPessoa2.some(b => !brinquedosValidos.includes(b));

  if (pessoa1Invalida || pessoa2Invalida) {
    return { erro: 'Brinquedo inválido' };
  }


  if (temDuplicata(listaOrdemAnimais) || listaOrdemAnimais.some(a => !animais[a])) {
    return { erro: 'Animal inválido' };
  }


  function contemSubsequencia(listaPessoa, brinquedosDesejados) {
  
    if (brinquedosDesejados === null) {
      return true;
    }

   
    let index = 0;
    for (let i = 0; i < listaPessoa.length; i++) {
      if (listaPessoa[i] === brinquedosDesejados[index]) {
        index++;
      }
      if (index === brinquedosDesejados.length) return true;
    }
    return false;
  }

  const resultado = [];
  
  const adotadosPorPessoa = { 1: 0, 2: 0 };

  
  for (const nomeAnimal of listaOrdemAnimais) {
    const brinquedos = animais[nomeAnimal].brinquedos;

    let brinquedosDesejados = brinquedos;

   
    if (nomeAnimal === 'Loco') {
      brinquedosDesejados = null;
    }

    
    const pessoa1Pode = contemSubsequencia(listaPessoa1, brinquedosDesejados);
    const pessoa2Pode = contemSubsequencia(listaPessoa2, brinquedosDesejados);

    let destino = 'abrigo';

    if (pessoa1Pode && pessoa2Pode) {
      destino = 'abrigo';
    } else if (pessoa1Pode && adotadosPorPessoa[1] < 3) {
      destino = 'pessoa 1';
      adotadosPorPessoa[1]++;
    } else if (pessoa2Pode && adotadosPorPessoa[2] < 3) {
      destino = 'pessoa 2';
      adotadosPorPessoa[2]++;
    }

    resultado.push(`${nomeAnimal} - ${destino}`);
  }

  
  return { lista: resultado.sort() };
}
}
